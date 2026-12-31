# Production community activation

Production launched at [velogroupsets.com](https://velogroupsets.com/) as a read-only catalogue on 13 November 2026. The protected website deployment and reviewed infrastructure apply completed successfully, and live desktop/mobile browser checks passed. Staging remains a separate environment.

## Deployment and verification record

- [Website deployment](https://github.com/drewfreyling/velogroupsets/actions/runs/43190107607) published application commit `811ad34c6ec4746a6390622e6223f17c45c2a1b9` to `velogroupsets-production`, with 2,033 static assets and community features disabled.
- [Infrastructure attempt 3](https://github.com/drewfreyling/velogroupsets/actions/runs/43419940563/attempts/3), at infrastructure commit `375d7e1c13125aefa8e7f3c14a87b358a05cb77c`, applied the exact encrypted saved plan: 12 creates, no updates/deletions. Both production plan and apply passed actual R2 lock contention/release checks. State stays under the separate production key; shared zone settings remain in staging state.
- The apex resolves publicly, HTTP redirects to HTTPS, and the live HSTS header is `max-age=31536000; includeSubDomains; preload`. Static catalogue/API responses are configured for eight-hour browser caching; the favicon uses one day. Public mail MX records were preserved, and `images.velogroupsets.com` had no public DNS record at launch.
- [Live browser verification](https://github.com/drewfreyling/velogroupsets/actions/runs/43422610038) passed all eight desktop/mobile checks against the deployed hostname with normal certificate validation. These cover browsing/search/themes without gallery requests, community page redirects, disabled account/upload/image APIs, static data access, canonicals, robots/sitemap, policies and 404s.
- Future verification uses the manual [Verify live production workflow](../.github/workflows/smoke-production.yml). It does not deploy code or require deployment credentials.

These checks establish deployment and application behaviour, not a Google Safe Browsing verdict. The operator still needs to check Search Console for the previously reported Chrome warning. The HSTS `preload` directive is enabled; this record does not claim enrolment in browsers' preload lists.

## Launch behaviour

After deployment, production enables Google sign-in, accounts, galleries, reporting, removal and moderation. The Worker uses production D1, three application buckets, Images and hourly cleanup at minute 17. The deployment forces `UPLOADS_ENABLED=false` and the Worker independently refuses production submissions and publication. GitHub variables alone cannot open uploads.

## Required setup

- Restrict both `production-plan` and `production` to `main` and configure required reviewers on both before dispatch. Confirm [infrastructure credentials](../infra/README.md#encryption-and-credentials), including read-only planning access. Complete any state migration separately and verify the production outputs before deployment.
- Check that the production approved-photo bucket is empty or contains only material cleared for publication. Applying the domain makes its contents public immediately. Keep uploads and evidence private and all `r2.dev` endpoints disabled.
- Confirm the current policies, Drew Freyling as operator and delivery to the monitored `contact@velogroupsets.com` mailbox. Check the Google consent screen, register `https://velogroupsets.com/api/auth/google/callback` and verify the production Turnstile hostname.
- In `production`, set variable `GOOGLE_CLIENT_ID` and secrets `GOOGLE_CLIENT_SECRET`, `TURNSTILE_SECRET`, `MODERATOR_GOOGLE_SUBS` (comma-separated verified Google subjects) and `PHOTO_CACHE_PURGE_TOKEN`. Match the widget secret to the site key in production state. See [photo operations](photo-uploads.md) for permissions and provider setup.

## Rollout

1. Require green CI on the reviewed main commit. Merging alone does not deploy.
2. Run **OpenTofu infrastructure → plan-and-apply → production**. Review the saved plan for `cloudflare_r2_custom_domain.photos[0]` on `images.velogroupsets.com` and the updated output. Stop on unexpected changes, replacements, deletions or changes to staging-owned zone settings. Verify DNS and TLS 1.3 after approval.
3. Run **Deploy website → production** for the same main commit. Confirm the SHA before approving. Preflight reads the production bindings. Deployment applies compatible migrations, configures credentials and publishes the Worker and assets.
4. Run **Verify live production** and check the release SHA at `/api/health`. Confirm `/api/community/config` reports community and sign-in available and uploads unavailable. Check catalogue navigation, galleries, Google sign-in and logout, member and moderator access, absence of upload controls and the scheduled cleanup logs. Local tests use synthetic settings and cannot verify live providers.
5. Keep submissions closed. A separate reviewed change must verify the [upload prerequisites](photo-uploads.md), including CSAM scanning, image processing, moderation and purge behaviour, then update both locks and the production tests.

If deployment fails, restore the last known good application through a reviewed revert on main and the manual website workflow. Preserve D1 data and encrypted state. Rolling back the Worker leaves the photo domain public. If necessary, disable that domain through a separate reviewed infrastructure plan.

## Remaining decisions and follow-up

- The canonical launch hostname is the apex. `www.velogroupsets.com` is not configured; add an OpenTofu-owned redirect if that alias is wanted, without replacing the mail or verification records.
- Submit the production sitemap in Search Console after the site is verified. Sitemap submission and Google's security review require the operator's Google access; DNS verification alone does not establish a security verdict.
- Catalogue coverage and weights remain incomplete where explicitly marked. All current records retain their citations and unknown values; launch is not a completeness claim.
- Confirm provider billing/usage alerts and operational monitoring in the Cloudflare dashboard. Direct static-asset requests are free within documented limits; health and denied API requests still execute the Worker and count against its request allowance. The launch adds no paid feature subscription.
