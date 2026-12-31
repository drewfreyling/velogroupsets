import { test, expect } from '@playwright/test';
import sharp from 'sharp';
import { POLICY_VERSION } from '../../packages/shared/community.ts';
const component = 'shimano-rd-r7000-gs';
const photoId = '00000000-0000-4000-8000-000000000001';
const publicConfig = {
  signInAvailable: true,
  uploadsAvailable: true,
  policyVersion: POLICY_VERSION,
  turnstileSiteKey: 'fictional-site-key',
  contactEmail: 'contact@example.test',
  operator: 'Example Operator',
  maxUploadBytes: 5 * 1024 * 1024,
};
const member = {
  id: '00000000-0000-4000-8000-000000000002',
  displayName: 'Test contributor',
  moderator: false,
};
const jpeg = await sharp({ create: { width: 64, height: 48, channels: 3, background: '#3dcfc2' } })
  .jpeg()
  .toBuffer();
async function mockCommunity(page, { user = member, config = {}, manualTurnstileLoad = false } = {}) {
  await page.route('**/api/session', (route) =>
    route.fulfill({ json: { ...publicConfig, ...config, user, csrfToken: user ? 'fictional-csrf' : null } }),
  );
  await page.route('**/api/community/config', (route) =>
    route.fulfill({ json: { ...publicConfig, ...config } }),
  );
  await page.route('**/api/account/photos', (route) => route.fulfill({ json: { photos: [] } }));
  await page.route('**/api/photos/*/file', (route) =>
    route.fulfill({ contentType: 'image/jpeg', body: jpeg }),
  );
  await page.route('**/api/photos/*/preview', (route) =>
    route.fulfill({ contentType: 'image/jpeg', body: jpeg }),
  );
  await page.route('https://challenges.cloudflare.com/turnstile/v0/api.js*', (route) =>
    route.fulfill({
      contentType: 'application/javascript',
      body: `
    window.turnstile={
      ready(){throw new Error('Remove async/defer before using turnstile.ready()')},
      render(node,options){if(!window.__testTurnstileReady)throw new Error('Rendered before Turnstile onload callback');this.options=options;node.textContent='Test anti-spam check passed';options.callback('proof-'+options.action);return 'test-widget'},
      reset(){this.options.callback('fresh-proof-'+this.options.action)}
    };
    const callback=new URL(document.currentScript.src).searchParams.get('onload');
    window.__releaseTestTurnstile=()=>{window.__testTurnstileReady=true;window[callback]();};
    ${manualTurnstileLoad ? '' : 'setTimeout(window.__releaseTestTurnstile,25);'}
  `,
    }),
  );
}

test('community photos align with the model on desktop and follow details on mobile', async ({ page }) => {
  await page.goto('/components/shimano/rd-r7000-gs/');
  const gallery = page.getByRole('region', { name: 'Community photos' });
  await expect(gallery).toBeVisible();
  const photos = await gallery.boundingBox();
  if (page.viewportSize().width >= 1024) {
    const title = await page.locator('h1').boundingBox();
    expect(photos.x).toBeGreaterThanOrEqual(title.x + title.width);
    expect(Math.abs(photos.y - title.y)).toBeLessThan(1);
  } else {
    const details = await page.locator('main dl').first().boundingBox();
    expect(photos.y).toBeGreaterThanOrEqual(details.y + details.height);
  }
});

test('gallery reads allow HTTP caching while account requests bypass it', async ({ page }) => {
  await page.addInitScript(() => {
    window.communityFetches = [];
    const original = window.fetch;
    window.fetch = (input, options) => {
      window.communityFetches.push({
        path: new URL(typeof input === 'string' ? input : input.url, location.href).pathname,
        cache: options?.cache,
      });
      return original(input, options);
    };
  });
  await mockCommunity(page);
  await page.route('**/api/components/*/photos*', (route) =>
    route.fulfill({ json: { photos: [], nextCursor: null } }),
  );
  await page.goto('/components/shimano/rd-r7000-gs/');
  for (const path of [`/api/components/${component}/photos`, '/api/community/config']) {
    await expect
      .poll(() =>
        page.evaluate((path) => window.communityFetches.find((entry) => entry.path === path)?.cache, path),
      )
      .toBe('default');
  }
  await page.goto('/account/');
  await expect
    .poll(() =>
      page.evaluate(() => window.communityFetches.find((entry) => entry.path === '/api/session')?.cache),
    )
    .toBe('no-store');
});

test('async Turnstile loading waits for its provider callback before enabling sign-in', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await mockCommunity(page, { user: null, manualTurnstileLoad: true });
  await page.goto('/account/');
  await expect.poll(() => page.evaluate(() => typeof window.__releaseTestTurnstile)).toBe('function');
  const button = page.getByRole('button', { name: 'Continue with Google', exact: true });
  await expect(button).toBeDisabled();
  await expect(page.locator('#sign-in-challenge')).toBeEmpty();
  await page.evaluate(() => window.__releaseTestTurnstile());
  await expect(button).toBeEnabled();
  await expect(page.locator('#sign-in-challenge')).toContainText('Test anti-spam check passed');
  await expect(page.locator('#sign-in-token')).toHaveValue('proof-sign-in');
  expect(errors).toEqual([]);
});

test('sign-in requires an unchecked agreement before starting Google authentication', async ({ page }) => {
  await mockCommunity(page, { user: null });
  let starts = 0,
    submitted;
  await page.route('**/api/auth/google/start', async (route) => {
    starts++;
    submitted = route.request().postDataJSON();
    await route.fulfill({ json: { redirectUrl: '/account/?completed=test' } });
  });
  await page.goto('/account/');
  const agreement = page.getByRole('checkbox');
  await expect(agreement).not.toBeChecked();
  const button = page.getByRole('button', { name: 'Continue with Google', exact: true });
  await expect(button).toBeEnabled();
  await button.click();
  expect(starts).toBe(0);
  await agreement.check();
  await page.getByLabel('Public display name', { exact: false }).fill('Test public alias');
  await button.click();
  await expect.poll(() => starts).toBe(1);
  expect(submitted.accepted_terms).toBe('on');
  expect(submitted.policy_version).toBe(POLICY_VERSION);
  expect(submitted.display_name).toBe('Test public alias');
});

test('each photo upload requires fresh licence acceptance and preserves the selected component after reset', async ({
  page,
}) => {
  await mockCommunity(page);
  const submissions = [];
  await page.route('**/api/uploads', async (route) => {
    expect(route.request().headers()['x-csrf-token']).toBe('fictional-csrf');
    const form = await new Response(route.request().postDataBuffer(), {
      headers: { 'Content-Type': route.request().headers()['content-type'] },
    }).formData();
    submissions.push({
      component: form.get('component_id'),
      licence: form.get('accepted_licence'),
      version: form.get('policy_version'),
      size: form.get('photo').size,
      alt: form.get('alt_text'),
      hasCaption: form.has('caption'),
    });
    await route.fulfill({
      status: 201,
      json: { id: photoId, status: 'pending', message: 'Your photo is awaiting moderator review.' },
    });
  });
  await page.goto(`/upload/?component=${component}`);
  const licence = page.getByRole('checkbox');
  await expect(licence).not.toBeChecked();
  for (let attempt = 0; attempt < 2; attempt++) {
    await page
      .getByLabel('Photo', { exact: true })
      .setInputFiles({ name: 'synthetic-component.jpg', mimeType: 'image/jpeg', buffer: jpeg });
    await expect(page.getByLabel('Caption', { exact: true })).toHaveCount(0);
    await expect(page.getByLabel('Image description', { exact: true })).toHaveAttribute('required', '');
    await page.getByLabel('Image description', { exact: true }).fill('A teal test rectangle.');
    await page.getByRole('button', { name: 'Submit photo for review', exact: true }).click();
    expect(submissions).toHaveLength(attempt);
    await licence.check();
    await page.getByRole('button', { name: 'Submit photo for review', exact: true }).click();
    await expect(page.getByRole('status')).toContainText('awaiting moderator review');
    await expect(licence).not.toBeChecked();
    await expect(page.locator('#component-id')).toHaveValue(component);
  }
  expect(submissions).toHaveLength(2);
  for (const submission of submissions) {
    expect(submission.component).toBe(component);
    expect(submission.licence).toBe('on');
    expect(submission.version).toBe(POLICY_VERSION);
    expect(submission.alt).toBe('A teal test rectangle.');
    expect(submission.hasCaption).toBe(false);
    expect(submission.size).toBe(jpeg.length);
  }
});

test('community photos open at screen fit and zoom to the approved image size', async ({ page }) => {
  await mockCommunity(page, { user: null });
  const imageUrl = `/api/photos/${photoId}/file`;
  const alt = 'Rear derailleur model markings';
  const large = await sharp(jpeg).resize(1800, 1350).jpeg().toBuffer();
  await page.route(`**${imageUrl}`, (route) => route.fulfill({ contentType: 'image/jpeg', body: large }));
  await page.route('**/api/components/*/photos*', (route) =>
    route.fulfill({
      json: {
        photos: [{ id: photoId, imageUrl, alt, contributor: 'Test contributor', width: 1800, height: 1350 }],
      },
    }),
  );
  await page.goto('/components/shimano/rd-r7000-gs/');
  const open = page.getByRole('button', { name: /Enlarge photo/ });
  await open.click();
  const viewer = page.getByRole('dialog', { name: 'Community photo' });
  const image = viewer.getByRole('img', { name: alt });
  await expect(image).toBeVisible();
  await expect(image).toHaveJSProperty('naturalWidth', 1800);
  const fit = await image.boundingBox();
  expect(fit.width).toBeLessThanOrEqual(page.viewportSize().width);
  expect(fit.height).toBeLessThanOrEqual(page.viewportSize().height);
  await viewer.getByRole('button', { name: 'Full size' }).click();
  await expect(image).toHaveCSS('width', '1800px');
  await expect(image).toHaveCSS('height', '1350px');
  await viewer.getByRole('button', { name: 'Fit to screen' }).click();
  await page.keyboard.press('Escape');
  await expect(open).toBeFocused();
  await open.press('Enter');
  await viewer.getByRole('button', { name: 'Close' }).click();
  await expect(viewer).toBeHidden();
});

test('approved photos use descriptions only as alt text and anonymous visitors can send a private report', async ({
  page,
}) => {
  await mockCommunity(page, { user: null });
  let report;
  await page.route('**/api/components/*/photos*', (route) =>
    route.fulfill({
      json: {
        photos: [
          {
            id: photoId,
            caption: '<img src=x onerror="window.photoXss=true">',
            alt: 'A synthetic component image',
            contributor: 'Test contributor',
            imageUrl: `/api/photos/${photoId}/file`,
            width: 64,
            height: 48,
          },
        ],
        nextCursor: null,
      },
    }),
  );
  await page.route(`**/api/photos/${photoId}/reports`, async (route) => {
    report = route.request().postDataJSON();
    await route.fulfill({
      status: 201,
      json: { message: 'Your report is in the private moderation queue.' },
    });
  });
  await page.goto('/components/shimano/rd-r7000-gs/');
  await expect(page.getByRole('img', { name: 'A synthetic component image' })).toBeVisible();
  await expect(page.locator('[data-photo-gallery]')).not.toContainText('A synthetic component image');
  await expect(page.locator('[data-photo-gallery]')).not.toContainText('window.photoXss');
  await expect(page.getByText('Photo by Test contributor')).toBeVisible();
  expect(await page.evaluate(() => window.photoXss)).toBeUndefined();
  await page.getByRole('link', { name: 'Report this photo', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Report a photo', level: 1 })).toBeVisible();
  await page.getByLabel('Reason', { exact: true }).selectOption('privacy');
  await page
    .getByLabel('Details', { exact: true })
    .fill('Synthetic report: identifying information is visible.');
  await page.getByRole('button', { name: 'Send photo report', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('private moderation queue');
  expect(report.reason).toBe('privacy');
  expect(report.contact_email).toBe('');
});

test('moderators review a private pending preview and submit a reason before approval', async ({ page }) => {
  await mockCommunity(page, { user: { ...member, moderator: true } });
  let approved = false,
    decision;
  await page.route('**/api/moderation', (route) =>
    route.fulfill({
      json: {
        photos: approved
          ? []
          : [
              {
                id: photoId,
                user_id: '00000000-0000-4000-8000-000000000003',
                component_id: component,
                componentModel: 'RD-R7000-GS',
                alt_text: 'A teal test rectangle.',
                display_name: 'Test uploader',
                status: 'pending',
                previewUrl: `/api/photos/${photoId}/preview`,
              },
            ],
        reports: [],
      },
    }),
  );
  await page.route(`**/api/moderation/photos/${photoId}/approve`, async (route) => {
    decision = route.request().postDataJSON();
    expect(route.request().headers()['x-csrf-token']).toBe('fictional-csrf');
    approved = true;
    await route.fulfill({ json: { ok: true, status: 'approved' } });
  });
  await page.goto('/moderation/');
  await expect(page.getByRole('img', { name: 'A teal test rectangle.' })).toBeVisible();
  await expect(page.locator('#pending-photos')).toContainText('Image description: A teal test rectangle.');
  await page.getByRole('button', { name: /Enlarge photo/ }).click();
  const viewer = page.getByRole('dialog');
  await expect(viewer.getByRole('img')).toHaveAttribute('src', new RegExp(`/api/photos/${photoId}/preview$`));
  await viewer.getByRole('button', { name: 'Full size' }).click();
  await expect(viewer.getByRole('button', { name: 'Fit to screen' })).toBeVisible();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Approve photo', exact: true }).click();
  expect(approved).toBe(false);
  await expect(page.getByRole('alert')).toContainText('Enter a review reason');
  await page
    .getByLabel('Review reason', { exact: true })
    .fill('Correct component; useful markings and permission confirmed.');
  await page.getByRole('button', { name: 'Approve photo', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Photo approved.');
  expect(decision.reason).toContain('permission confirmed');
});

test('disabled setup never presents a working sign-in or upload invitation, and policies are discoverable', async ({
  page,
  request,
}) => {
  await mockCommunity(page, {
    user: null,
    config: { signInAvailable: false, uploadsAvailable: false, contactEmail: null },
  });
  await page.goto('/account/');
  await expect(page.locator('#sign-in-form')).toBeHidden();
  await expect(page.getByRole('status')).toContainText('not');
  for (const [path, title] of [
    ['terms', 'Terms of Service'],
    ['privacy', 'Privacy Policy'],
    ['community', 'Community Guidelines'],
    ['copyright', 'Copyright and Takedown Policy'],
  ]) {
    await page.goto(`/policies/${path}/`);
    await expect(page.getByRole('heading', { name: title, level: 1, exact: true })).toBeVisible();
    await expect(page.getByText('Policy version ' + POLICY_VERSION, { exact: false })).toBeVisible();
  }
  const config = await (await request.get('/api/community/config')).json();
  expect(config.policyVersion).toBe(POLICY_VERSION);
  expect(config.uploadsAvailable).toBe(false);
});

test('moderators page each queue independently and inspect reported photos on demand', async ({ page }) => {
  await mockCommunity(page, { user: { ...member, moderator: true } });
  const image = `/api/photos/${photoId}/file`;
  let fetched = false;
  await page.route('**' + image, (route) => {
    fetched = true;
    return route.fulfill({ contentType: 'image/jpeg', body: jpeg });
  });
  await page.route('**/api/moderation*', (route) => {
    const params = new URL(route.request().url()).searchParams;
    const laterPhoto = params.get('photoCursor') === '100:a';
    const laterReport = params.get('reportCursor') === '200:b';
    const common = {
      componentModel: 'RD-R7000-GS',
      display_name: 'Test contributor',
      alt_text: 'Visible model stamp',
    };
    return route.fulfill({
      json: {
        photos: [
          {
            ...common,
            id: photoId,
            status: 'blocked',
            alt_text: laterPhoto ? 'Second submission' : 'First submission',
          },
        ],
        reports: [
          {
            ...common,
            id: 'report',
            photo_id: photoId,
            reason: 'privacy',
            details: 'Test concern',
            status: laterReport ? 'removed' : 'approved',
            previewUrl: laterReport ? null : image,
          },
        ],
        nextPhotoCursor: laterPhoto ? null : '100:a',
        nextReportCursor: laterReport ? null : '200:b',
      },
    });
  });
  await page.goto('/moderation/');
  const reports = page.locator('#photo-reports');
  for (const text of [photoId, 'RD-R7000-GS', 'Test contributor', 'approved', 'Visible model stamp'])
    await expect(reports).toContainText(text);
  expect(fetched).toBe(false);
  await page.getByRole('button', { name: 'View reported photo' }).click();
  await expect(page.getByRole('dialog').getByRole('img')).toHaveJSProperty('naturalWidth', 64);
  await page.keyboard.press('Escape');
  await page.getByLabel('Resolution or action reason').fill('Draft reason');
  await page.getByRole('button', { name: 'Next photos' }).click();
  const photos = page.locator('#pending-photos');
  await expect(photos).toContainText('Second submission');
  await expect(photos.locator('img')).toHaveCount(0);
  await expect(page.getByLabel('Resolution or action reason')).toHaveValue('Draft reason');
  await page.getByRole('button', { name: 'Next reports' }).click();
  await expect(reports).toContainText('removed');
  await expect(reports.getByRole('button', { name: 'View reported photo' })).toHaveCount(0);
  await expect(photos).toContainText('Second submission');
  await page.getByRole('button', { name: 'Previous photos' }).click();
  await expect(photos).toContainText('First submission');
  await expect(reports).toContainText('removed');
  await page.getByRole('button', { name: 'Previous reports' }).click();
  await expect(reports).toContainText('approved');
});

test('appeals and retention are accessible without signing in and explain cached copies', async ({
  page,
}) => {
  await page.goto('/policies/terms/');
  await page.getByRole('link', { name: 'appeal a moderation decision' }).click();
  await expect(page).toHaveURL(/community\/#appeals$/);
  await expect(page.locator('#appeals')).toContainText('You do not need to sign in');
  await expect(page.locator('#appeals')).toContainText('within 30 days');
  await page.goto('/policies/copyright/');
  await expect(page.locator('article')).toContainText('up to five minutes');
  await page.getByRole('link', { name: 'retention schedule' }).click();
  const retention = page.locator('#retention');
  for (const period of ['one minute', 'five minutes', 'seven days', '30 days', '90 days', '12 months'])
    await expect(retention).toContainText(period);
});
