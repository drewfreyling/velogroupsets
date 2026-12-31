import { defineConfig } from '@playwright/test';
import base from './playwright.config.mjs';

export default defineConfig({
  ...base,
  testIgnore: [],
  testMatch: '**/production-launch.spec.mjs',
  webServer: {
    ...base.webServer,
    // Local D1 and synthetic values only. Never send a real OAuth or Turnstile request.
    command: [
      'npm run db:migrate:local && npx --no-install wrangler dev --config wrangler.jsonc',
      '--var ENVIRONMENT:production --var COMMUNITY_ENABLED:true --var UPLOADS_ENABLED:false',
      '--var CONTACT_READY:true --var PUBLIC_SITE_OPERATOR:Operator --var PUBLIC_CONTACT_EMAIL:contact@example.test',
      '--var GOOGLE_CLIENT_ID:fixture --var GOOGLE_CLIENT_SECRET:fixture',
      '--var TURNSTILE_SITE_KEY:fixture --var TURNSTILE_SECRET:fixture',
      '--port 8787 --ip 127.0.0.1',
    ].join(' '),
    reuseExistingServer: false,
  },
});
