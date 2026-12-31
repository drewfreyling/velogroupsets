# Architecture

**Status:** initial OpenTofu, CI and catalogue schemas/validation are implemented; The staging D1/R2/Turnstile foundation was [provisioned on 7 November 2026](https://github.com/drewfreyling/velogroupsets/actions/runs/42334477273); the production catalogue and isolated foundation are live at [velogroupsets.com](https://velogroupsets.com/), with community features disabled. Astro/Tailwind catalogue pages, browser search, a TypeScript Worker health endpoint and a manual Wrangler deployment workflow are implemented. The staging Worker/static assets were [deployed successfully](https://github.com/drewfreyling/velogroupsets/actions/runs/42338589328); [staging.velogroupsets.com](https://staging.velogroupsets.com/) is live with TLS 1.3-only and one-year HSTS including subdomains/preload after its [reviewed infrastructure apply](https://github.com/drewfreyling/velogroupsets/actions/runs/42339179675); Google sign-in, moderated uploads, reports, owner removal and policy pages are implemented behind readiness gates; external provider/mailbox/CSAM setup remains required. Comments remain planned. See [the infrastructure guide](../infra/README.md) for the implemented scope and bootstrap steps.

## Goals and starting decisions

The first production release is catalogue-only: its build omits community navigation and galleries, and its Worker denies community APIs without storage bindings, secrets or scheduled jobs. Staging retains the community implementation. See the [launch guide](production-launch.md) for bootstrap order and the checks required before marking production live.

Serve a mostly read-only bicycle groupset catalogue quickly, keep operating costs low, and allow authenticated users to upload component photos and comment on photos.

Use one GitHub repository for code, curated catalogue data, database migrations, and infrastructure configuration. Use a TypeScript Worker and D1, with OpenTofu in `infra/opentofu/` provisioning Cloudflare resources and Wrangler deploying the application. Catalogue browsing should continue to work if community services reach a quota or become unavailable.

The catalogue models shifter sets as left/right pairs and genuine single right-hand 1× controls as an explicit single-control configuration. Required hand and speed fields are validated in the canonical schema and generated OpenAPI contract. Both variants are generated as static assets; the exception introduces no runtime API or storage requests. See the [catalogue contract](catalogue.md#shifter-configurations-and-aliases).

The static build derives public catalogue `last_modified` dates from full Git history and uses them in the sitemap. Parent records include changes to their contained records, including removals. Dates and the OpenAPI contract are emitted with the assets; Cloudflare serves them without request-time Git, Worker or database lookups. See [date provenance](catalogue.md#required-component-and-groupset-details).

The [component comparison tool](comparison.md) runs in the browser and reads the existing static search index and selected canonical JSON records. Up to four component IDs persist locally or travel in a shared URL. Comparisons preserve source references, measurement configurations and unknowns; they add no Worker API, storage binding or infrastructure resource.

## System diagram

```mermaid
flowchart TD
    Browser["Browser"]
    Google["Google OpenID Connect"]
    Operator["Operator: moderation and monitored inbox"]

    subgraph GitHub["GitHub"]
        Repo["Source code and curated catalogue"]
        CI["GitHub Actions: validate, build, deploy via Wrangler"]
        TF["OpenTofu: plan, approval and saved-plan apply"]
        Repo --> CI
        CI -.-> TF
    end

    subgraph Cloudflare["Cloudflare"]
        State[("Private R2: encrypted state, plans and snapshots")]
        Edge["Custom domain: TLS 1.3, HSTS, CDN and available WAF rules"]
        Static["Workers Static Assets: catalogue JSON API, site and policy pages"]
        API["TypeScript Worker: accounts, uploads, reports and image proxy"]
        DB[("D1: users, consent, photos and moderation")]
        Pending[("Private R2: sanitised pending photos")]
        Images["Images binding: decode, resize and JPEG encoding"]
        Photos[("R2: approved sanitised photos")]
        Evidence[("Private R2: justified incident holds")]
        ImageCDN["Approved-photo custom domain and cache"]
        Scanner["CSAM Scanning Tool: known-hash matching"]
        Turnstile["Turnstile verification"]
        Edge -->|"Catalogue JSON, pages and assets; no Worker execution"| Static
        Edge -->|"Community APIs and approved image delivery"| API
        API --> DB
        API -->|"Verify action and hostname"| Turnstile
        API -->|"Bounded input bytes"| Images
        Images -->|"JPEG, then metadata stripping"| API
        API --> Pending
        API -->|"Moderator-approved copy"| Photos
        API -->|"Private preservation when justified"| Evidence
        API -->|"State-checked image fetch"| ImageCDN
        ImageCDN --> Photos
        ImageCDN --> Scanner
    end

    TF ---|"Native state locking"| State
    Browser --> Edge
    Browser <-->|"Sign in"| Google
    API <-->|"Code exchange and token verification"| Google
    Operator -->|"Review photos and reports"| API
    Scanner -.->|"Detection notices"| Operator
    CI -.->|"Deploy"| Static
    CI -.->|"Deploy"| API
    CI -.->|"Apply reviewed migrations"| DB
    TF -.->|"Provision"| DB
    TF -.->|"Provision private storage and policies"| Pending
    TF -.->|"Provision private storage"| Evidence
    TF -.->|"Provision approved storage and domain"| Photos
    TF -.->|"Configure DNS and security settings"| Edge
    TF -.->|"Configure widget"| Turnstile
```

The diagram is logical, not a deployment manifest. WAF capabilities depend on the Cloudflare plan. Turnstile is a browser widget with backend verification, not a universal network filter. Direct signed uploads go to the R2 S3 endpoint and must not rely on the site's WAF rules for protection.

The Images optimization binding performs server-side decoding and JPEG encoding without running a decoder in the free Worker’s CPU budget. The Worker validates limits, strips metadata, controls publication and reconciles cleanup. Uploads remain disabled until the configured identity, legal contact, scanning and storage readiness checks pass. See [photo uploads](photo-uploads.md) for implementation and activation details.

## UI and catalogue model

Astro generates static HTML and compiles Tailwind CSS into the frontend bundle. The UI browses manufacturer → groupset → component, with breadcrumbs and component-type filtering. Manufacturers, groupsets and canonical component pages are generated at build time. Search and type/groupset filters run in the browser; no database is used for catalogue reads.

Curated records are JSON files in `data/manufacturers/`, `data/groupsets/`, and `data/components/`. Groupsets reference a manufacturer ID; components reference a manufacturer ID and one or more groupset IDs. References preserve one component identity and photo/comment history when shared across groupsets. Catalogue IDs are stable and separate from slugs/display names. Components require model numbers, positive or explicitly unknown weights in grams with identifying descriptions, and manufacturer-hosted technical documents (with a narrowly approved exception for archived Campagnolo manuals); hub weights exclude skewers. Rim-brake calipers identify a complete pair or an individual front/rear assembly; known weights include pads and mounting bolts. Disc-brake calipers, rotors and complete hydraulic systems have distinct additive types and configuration rules; see [the disc-brake contract](disc-brakes.md). Groupsets require model numbers and a documented start year; end years are not collected. Manufacturer pages list groupsets by start year ascending, with name order for ties. Manufacturer here means the catalogue brand, not necessarily the physical factory.

Groupsets carry a required primary riding category (`road`, `mtb`, `gravel` or `track`); components inherit categories from group memberships. Browsing filters run in the browser over generated assets.

The taxonomy is Crankset, Bottom Bracket, Front Derailleur, Rear Derailleur, Shifters, Brake Levers, Brake Calipers, Disc Brake Calipers, Disc Brake Rotors, Disc Brake Systems, Cassettes, Chains, Headset, Seatpost, Pedals, Front Hub, and Rear Hub. A groupset need not contain every category; absence of a record means not yet catalogued. Membership and specifications need sources. [Chain weights](chains.md) identify the reference link count rather than assuming the supplied chain length was weighed.

See [the catalogue and UI guide](catalogue.md) for schemas, stable type IDs, examples, and validation rules. CI now validates record structure, source formatting, IDs, slugs, filenames, and references offline; the starter Shimano 105 R7000 records and static build now exercise the hierarchy end to end.

## Response headers

Workers Static Assets serves the CSP from `apps/web/public/_headers`. It permits same-origin application scripts plus `https://challenges.cloudflare.com` for Turnstile and `https://static.cloudflareinsights.com` for Cloudflare's injected analytics beacon; `connect-src` permits same-origin requests and `https://cloudflareinsights.com` for analytics reporting. Turnstile frames are restricted to `https://challenges.cloudflare.com`; no inline-script or eval exceptions are added. Other script origins remain blocked. These are the [Cloudflare-documented Web Analytics CSP requirements](https://developers.cloudflare.com/fundamentals/reference/policies-compliances/content-security-policies/); enabling analytics remains a Cloudflare account setting, rather than adding another beacon in the application.

## Catalogue reads

1. A contributor changes JSON catalogue records through a pull request.
2. CI validates record schemas, stable IDs, relationships, and source citation structure. Evidence accuracy and source availability remain review responsibilities.
3. The build generates HTML, static JSON API files, a client-side search index, a minimal Worker component-ID allowlist and the OpenAPI download.
4. Cloudflare serves the generated site without querying D1 for normal catalogue navigation.
5. External clients read `/api/v1/*.json` directly from Workers Static Assets. The namespace is excluded from Worker-first routing: successful reads do not execute application code or use D1/R2/KV. Collections contain all records; clients filter/search locally and compare body-level `catalogue_version` revisions when combining files. Browser max-age remains one day, with platform ETags and public CORS. A cold cache may need an internal asset fetch, still without application Worker execution. Breaking changes are allowed under v1 during staging. See [the API guide](api.md) and [OpenAPI 3.1 contract](../apps/api/openapi.json).

Use a stable ID for each component and groupset, separate from its URL slug and display name. Removing or renaming a catalogue record needs a policy for redirects and existing community references. The API must validate submitted component IDs against a catalogue ID set shipped with its deployment.

## Community reads and writes

The Worker implements Google sign-in, server-side sessions, policy acceptance, moderated uploads, owner removal, approved-photo reads, anonymous reports and moderator-only actions. The [photo guide](photo-uploads.md#routes-and-data) defines the implemented routes. Comment endpoints remain planned and return API 404s.

D1 stores Google account references, hashed sessions, versioned consent records, photo metadata, quota reservations, reports and moderation state. Google passwords/tokens and image originals are not stored. SQL is parameterised, lists are indexed/bounded and hidden content is excluded from public responses. The API validates component IDs and historical aliases against an allowlist built from the curated catalogue.

## Upload and publication flow

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant API as Worker API
    participant DB as D1
    participant Images as Images binding
    participant Pending as Private pending R2
    actor Moderator
    participant Public as Approved R2 and scanned CDN
    User->>Browser: Select photo and actively agree to upload licence
    Browser->>API: Bounded multipart POST, session, CSRF and Turnstile
    API->>API: Verify identity, origin, consent version and component
    API->>DB: Atomically reserve quota and storage allowance
    API->>Images: Inspect, resize and re-encode
    Images-->>API: Still JPEG
    API->>API: Strip metadata and enforce output limits
    API->>Pending: Store sanitised pending JPEG only
    API->>DB: Record consent and pending photo
    API-->>Browser: Awaiting review
    Moderator->>API: Private preview, reason and approval
    API->>Public: Copy under new key and prime zone cache
    API->>DB: Mark approved
    Browser->>API: Read approved metadata and image
    API->>DB: Check current approval before image delivery
    API->>Public: Fetch through cache with CSAM matching enabled
    API-->>Browser: Approved JPEG, max-age=300
```

CSAM enrolment and its verified notification email are operator setup steps. Hash matching is not a prepublication clean verdict or a complete safety classifier. Human review, a monitored takedown address and private report handling remain required. Public delivery never falls back to private/original R2 data when the CDN blocks an image.

Uploads are private until review; originals are processed in memory and are never stored. The prior signed-URL proposal is superseded by bounded Worker uploads, avoiding reusable client PUT capabilities and strict-ingress-size gaps. Evidence holds use a separate private bucket without the temporary bucket’s expiry. Owner/moderator removal blocks new network image delivery first, then deletes public storage and purges the CDN cache, with a persistent retry/reconciliation queue. Already cached browser images expire within five minutes. See [the photo guide](photo-uploads.md) for format limits, retention, evidence handling and incident procedures.

## Caching and routing

| Content                                               | Policy                                                                                                                |
| ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Catalogue HTML, unversioned assets and search index   | `Cache-Control: public, max-age=86400, must-revalidate`; browsers may reuse responses for one day, then revalidate    |
| Catalogue JSON API (`/api/v1/*.json`)                 | Direct static assets, no Worker execution; same one-day browser policy, ETags and public CORS                         |
| Favicon (`/favicon.svg`)                              | `Cache-Control: public, max-age=86400, must-revalidate`; one day                                                      |
| Hashed JS/CSS and versioned catalogue/search files    | Long-lived immutable caching                                                                                          |
| Approved photo derivatives                            | `Cache-Control: public, max-age=300, must-revalidate`; each network request checks D1 approval and the scanned R2 CDN |
| Public photo lists and community configuration        | `Cache-Control: public, max-age=60, must-revalidate`; comment lists remain planned                                    |
| Sessions, private/moderator responses, writes, errors | `Cache-Control: no-store`; no shared caching                                                                          |

The static-asset `_headers` file owns browser cache headers, including the catalogue JSON API. The favicon and hashed-asset rules detach the inherited `Cache-Control` header before setting their own value, so each response has one cache lifetime. The community Worker sets its own headers: short public freshness for approved photos, lists and configuration, and `no-store` for other responses. The gallery uses normal HTTP caching for its public requests; the shared API client bypasses caching by default for private requests.

Keep catalogue JSON on the direct Static Assets delivery path. A runtime Cache API lookup still invokes the Worker. Cloudflare's separate Workers Cache feature can avoid execution on a hit but still bills requests; do not enable it globally to replace the free static-asset path. A general zone-wide Cache Everything rule is unnecessary and must not cache community data. A 100% cache-hit ratio is not guaranteed; cache misses and asset eviction do not change the no-application-Worker delivery path for valid files.

Keep personalized information out of public cached responses. Public gallery/image/configuration responses ignore session cookies and never include private account data or `Set-Cookie`; gallery attribution uses the public contributor name. Never cache a personalized response or private upload data. No shared Worker cache is added; browser hits avoid Worker execution, while network image requests still check approval and the scanned CDN. Removal can leave browser images reusable for five minutes and gallery metadata for one minute. See the [community database audit](community-database.md).

The approved image bucket uses an environment-specific custom domain, `images.staging.velogroupsets.com` or `images.velogroupsets.com`, for zone caching and CSAM matching. `r2.dev` is disabled. Uploads go through the Worker, without presigned client upload URLs.

On photo moderation or deletion, hide the D1 record before deleting storage and purging public image URLs. Long cache lifetimes require an explicit removal procedure; deleting an origin object alone does not immediately remove cached copies.

References: [default CDN cache behaviour](https://developers.cloudflare.com/cache/concepts/default-cache-behavior/) and [R2 caching](https://developers.cloudflare.com/cache/interaction-cloudflare-products/r2/).

## Security and operations

- Keep secrets in deployment/runtime secret stores. Grant CI and R2 credentials only the permissions needed.
- Separate preview and production D1 databases, R2 buckets, identity settings, and credentials. Fork PR checks run without production secrets.
- Validate comment length and render comments as escaped text or safely sanitized markup.
- Protect cookie-authenticated writes against CSRF and enforce restrictive session-cookie settings.
- Apply per-user upload/storage/comment quotas and appropriate IP rate limits. Use application checks alongside the available WAF features.
- Record moderation actions, provide reporting, and define account/content deletion procedures.
- Back up D1 with a documented retention and restore process; test restoration. Define retention and recovery needs for private submissions, published derivatives and evidence separately; originals are never stored.
- Track usage, failed requests, pending-upload age, processor failures, and storage growth. Avoid logging secrets, session tokens, or private storage keys.
- Degrade community widgets gracefully when the API is unavailable, preserving static catalogue browsing.

## Infrastructure and deployment

OpenTofu configuration lives in `infra/opentofu/`, with separate environment inputs and R2 backend keys. GitHub Actions runs the pinned CLI; no external infrastructure-execution service is required. See [the infrastructure guide](../infra/README.md) for setup, credentials, commands, recovery, and the implemented scope.

| Owner                     | Scope                                                                                                                                                                                                                                                     |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| OpenTofu                  | D1, application R2 buckets/CORS/lifecycle/public-domain settings, Turnstile, website custom domains, shared zone HTTPS/TLS/HSTS, CAA, imported Google Search Console verification TXT and imported Email Routing DNS/contact rule; future cache/WAF rules |
| Wrangler + GitHub Actions | Worker definition/code, static assets, bindings, runtime configuration and secret injection                                                                                                                                                               |
| Database migrations       | D1 tables, indexes and schema changes                                                                                                                                                                                                                     |
| Independent bootstrap     | Dedicated private R2 state bucket and its retention/access settings                                                                                                                                                                                       |

The state bucket cannot depend on its own state. Create it first, keep it private, and never apply temporary-upload lifecycle rules to it. State uses `state/staging/terraform.tfstate` and `state/production/terraform.tfstate`, with native S3 lockfiles enabled. Both prefixes share a bucket; separate buckets and scoped credentials are needed if stronger environment isolation is required.

### State, encryption and locking

OpenTofu enforces encryption of state and saved plans. The runner receives a separate securely backed-up encryption key for each environment. Neither keys nor plaintext plans/state go into Git or GitHub artifacts. Immutable encrypted recovery snapshots are stored before plans/applies and after applies. Maintain independent recovery copies: snapshots in the same bucket cannot survive deletion of that bucket, and losing the encryption key makes them unreadable.

Every live plan/apply first probes actual lock contention and release using an isolated R2 state key and the pinned OpenTofu CLI. It must pass before touching application state. Local CI exercises the same mechanism with a local backend and checks encrypted state/plan output; it does not prove live R2 compatibility. Conditional-write retries/network failures can still leave orphaned locks. Investigate stale locks and confirm all writers have stopped before any targeted force-unlock; never automatically remove real locks or run with locking disabled.

### Review and releases

1. Credential-free CI validates ESLint, docs, workflows, automation, OpenTofu configuration, mocked resource policies, and a real local locking/encryption probe.
2. A manual infrastructure workflow runs from `main`. Its plan job uses `<environment>-plan` credentials to verify R2 locking, snapshot existing state, generate an encrypted plan and save it privately in R2.
3. The public job summary exposes only source commit, checksum and resource addresses/actions. Review detailed values privately using the encrypted plan and the secured decryption key.
4. A plan-and-apply run waits for the `staging` or `production` environment approval. The apply script fails closed if required reviewers are absent or the policy cannot be read.
5. Apply verifies the commit/run/environment binding and saved plan checksum, checks locking, snapshots state, and applies the exact plan. It never silently replans. A state change makes the plan stale and requires a new run.
6. Workflow concurrency spans plan, approval and apply; backend locking protects against other writers. Future application deployments must use compatible release coordination. Back up application data before schema changes and keep schemas compatible across application versions.

Inventory/import existing resources before adopting them. Persistent D1/R2 resources use destruction protection, which does not survive removing their resource blocks. Several R2 settings resources in the pinned provider cannot be imported; inspect and reconcile them explicitly. State recovery is not database/object-data recovery.

The implemented foundation defines D1, private-by-default R2 buckets/policies, Turnstile, and opt-in image-domain access. It also defines an opt-in website custom domain targeting an existing Wrangler-created Worker; Cloudflare creates its DNS record and TLS certificate. Activate it only after the first Worker deploy. The manual website workflow reads existing bindings from encrypted state and shares the infrastructure release lock and required-reviewer policy. The application schema uses additive D1 migrations. Additional cache/WAF rules remain planned. Assign each setting one owner. Avoid independent rulesets for the same phase/zone across environments; avoid declaring Wrangler-owned Worker deployments in OpenTofu.

## Cost and portability

The initial design aims to use Cloudflare free allowances; see the [README cost table](../README.md#cost-approach) and linked official pricing. Those allowances do not cover unlimited storage, processing, or enhanced security features. Quota exhaustion can interrupt community features, and budget alerts do not enforce a spending cap.

D1 uses SQLite semantics. Versioned JSON catalogue records, SQL migrations, and an explicit storage interface help portability; changing database providers would still require reviewing schema and query behaviour.

## Decisions required before community launch

- Frontend/static generator, package manager, runtime versions, and local development commands.
- Authentication provider, sessions, account recovery, and moderator provisioning.
- Image-processing runtime, triggering/retry mechanism, and resource/cost limits.
- Supported image formats, byte/pixel limits, quota values, and retention periods.
- Confirm the actual operator and monitored mailbox, finalise policy identity details, enrol the CSAM tool and complete the photo guide’s live activation checks.
- Populate sourced catalogue records, refine type-specific specifications, and finalize dedicated data licensing.
- Configure production GitHub environments and complete the reviewed production apply. Staging state storage, live locking and the reviewed foundation apply are complete.
- Website DNS/Worker route ownership and targets, image-domain activation, and application deployment coordination.
