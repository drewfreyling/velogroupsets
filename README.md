# VeloGroupsets

An open-source reference for bicycle groupsets and components, with community photos and comments.

VeloGroupsets aims to make component specifications and identification information easy to browse, search, and improve. Most traffic should be served as static content at Cloudflare's edge; a small API handles community contributions.

> **Status: static application and infrastructure foundation.** Astro, Tailwind CSS, a TypeScript Worker, catalogue generation/search, CI and deployment workflows are implemented. The staging D1/R2/Turnstile foundation was [provisioned on 7 November 2026](https://github.com/drewfreyling/velogroupsets/actions/runs/42334477273). [velogroupsets.com](https://velogroupsets.com/) is live as a read-only catalogue; accounts, community photos and uploads are disabled. The catalogue includes [Shimano Dura-Ace road generations and documented track families](docs/dura-ace.md), all nine [Shimano 105 generations](docs/shimano-105.md), including separate R7100 mechanical and Di2 offerings, plus [Exage Sport, Motion, 300EX, 400EX and 500EX](docs/exage.md), RX100 A550, [RSX and Light Action](docs/rsx-light-action.md), [Campagnolo road groupsets from the 1980s and 1990s](docs/campagnolo-groupsets.md), including Record 8- and 9-speed, [SRAM road and gravel generations](docs/sram.md), and all five [Ultegra series offered in 1990–2009](docs/ultegra.md), including Ultegra SL, plus mechanical 6800 and R8000; the [additional road review](docs/road-groupsets.md) adds Tiagra, Sora, Claris, electronic Ultegra, early 600/Santé, drop-bar CUES/ESSA and further Campagnolo road systems; see the [catalogue notes](docs/catalogue.md#validation-and-current-status) for sources and coverage. The staging Worker and static assets were [deployed successfully](https://github.com/drewfreyling/velogroupsets/actions/runs/42338589328); [staging.velogroupsets.com](https://staging.velogroupsets.com/) is live after the [domain and TLS/HSTS apply](https://github.com/drewfreyling/velogroupsets/actions/runs/42339179675), using TLS 1.3 only and one-year HSTS with subdomains/preload; Google sign-in, moderated photo uploads, reports, owner removal and policy pages are implemented behind readiness gates; comments remain planned. Operator/mailbox verification, provider credentials and CSAM enrolment must be completed before community launch; see [photo setup and operations](docs/photo-uploads.md).

## Planned features

The [production launch guide](docs/production-launch.md) describes the catalogue-only release, its disabled photo/account features, rollout checks and remaining setup. The protected production deployments completed on 13 November 2026, followed by successful live desktop/mobile checks.

- Browse groupsets and individual components by manufacturer, model, generation, and component type.
- Search a static catalogue without making a database request for each search.
- View component specifications, source references, and community photos.
- Sign in to upload component photos and comment on photos.
- Report inappropriate content and support moderator approval, hiding, and removal.
- Improve curated catalogue data through GitHub pull requests.

Compatibility claims should identify their source and any limitations. Unknown information should stay explicitly unknown.

## Catalogue and UI

Use **Tailwind CSS** for the UI, compiled into static CSS during the frontend build. Browse data as **manufacturer → groupset → component**. Components use stable IDs and can be referenced by multiple groupsets, keeping shared photo/comment history together.

Published catalogue records include a Git-derived `last_modified` date, also used by the sitemap. Parent dates include changes to their contained records. Dates are generated during the static build from full history and stay unchanged on an unchanged rebuild; see [date provenance](docs/catalogue.md#required-component-and-groupset-details).

Each component requires a model number, a weight field with an identifying description, and source citations. A matching technical-document link is optional: use `technical_document: null` when unavailable. Linked documents use manufacturer hosts or [explicitly approved archived manufacturer documents](docs/campagnolo-record.md#approved-archived-manufacturer-documents); reviewed original catalogue scans can support records without those links. Known weights are positive grams for a configuration that meets the [weight guidelines](docs/weights-guidelines.md); any component awaiting a compliant sourced weight uses explicit null, displayed as “Not yet sourced”. Hub weights exclude skewers. Groupsets require a model number and a documented start year. Manufacturer pages list groupsets oldest first.

The component types are Crankset, Bottom Bracket, Front Derailleur, Rear Derailleur, Shifters, Brake Levers, Brake Calipers, Disc Brake Calipers, Disc Brake Rotors, Disc Brake Systems, Cassettes, Chains, Headset, Seatpost, Pedals, Front Hub, and Rear Hub.

[Chains](docs/chains.md) have sourced groupset memberships, speed ratings and weights qualified by their reference link count. Shared chains have one canonical record across groupsets.

The [Metrea U5000 review](docs/shimano-metrea.md) adds Shimano's missing Urban Sport range with H-type and flat-bar controls, single/double cranks, complete derailleur limits, eight qualified weights and documented shared equipment, using the existing schema.

The [Dura-Ace Track 7500 audit](docs/dura-ace-7500-audit.md) fills missing crank, bottom-bracket and hub specifications and documents the remaining fixed-sprocket and weight gaps, using the existing schema.

The [XTR / XT control and caliper review](docs/shimano-xtr-xt-control-caliper-weights.md) documents six missing weighted models with explicit manufacturer pair references, preserving distinct revisions and the existing schema. Its [XT follow-up](docs/shimano-xtr-xt-control-caliper-weights.md#xt-follow-up) adds the BL-M775 lever pair and BR-M776 banjo-hose caliper pair.

[Brake calipers](docs/brake-calipers.md) support sourced front/rear pair weights or separate front and rear weights in one model record, including pads and mounting bolts. Unknown weights remain explicit.

[Disc brakes](docs/disc-brakes.md) distinguish calipers, diameter-specific rotors and complete hydraulic systems. Their weights identify the actual included hardware; a complete system weight is never presented as a caliper weight. The [MTB inventory review](docs/mtb-inventory-review.md) documents the expanded Shimano inventories, Eagle AXS controls and newly sourced crank references.

See [the catalogue and UI guide](docs/catalogue.md) for the JSON schemas, relationships, component taxonomy, examples, and validation commands. Astro generates the frontend with Tailwind compiled at build time; browser search and riding-category/type/groupset filters work without API requests.

The [component comparison tool](docs/comparison.md) selects up to four parts from catalogue, groupset or component pages and compares their specifications, weight configurations and sources. Comparisons have shareable links and a differences-only view, using the existing static JSON assets without database requests.

The [design guide](docs/design.md) documents the teal palette, self-hosted Source Sans 3 typography, contrast rules and dark-mode behaviour.

The [Shimano component coverage audit](docs/shimano-component-coverage.md) fills 57 previously empty ranges with 141 sourced components. The [Campagnolo coverage audit](docs/campagnolo-component-coverage.md) adds 61 identities and fills the remaining 30 empty Campagnolo groupsets. The [inventory and specification review](docs/catalogue-gaps.md) adds another 68 identities and 201 derailleur limit fields, including Campagnolo/SRAM calipers and SRAM bottom brackets. Every catalogued groupset has at least two sourced components; individual inventories and weights remain incomplete.

The [flat-bar and gravel range review](docs/flatbar-cues-essa-and-ekar-ranges.md) adds Shimano CUES U8000/U6000/U4000, original ESSA U2000, and Campagnolo Ekar/Ekar GT. Their sourced starter inventories use shared component records, retain exact weight configurations and preserve the distinct drop-bar ranges.

The [SRAM pre-Eagle MTB review](docs/sram-pre-eagle-mtb.md) adds the original XX1, X01, X1, GX and NX eleven-speed ranges and EX1 eight-speed, with 32 new component records and 19 weights. These remain separate from Eagle and Transmission.

The [NX/EX1 weight follow-up](docs/sram-nx-ex1-service-weights.md) fills the original NX eleven-speed rear derailleur at 322 g, PC-1110 at 259 g for 114 links and XG-899 at 320 g for eight-speed 11–48T, directly from SRAM's service specifications. Existing identities and schemas are preserved.

The [XX, X0 and X01 DH follow-up](docs/sram-xx-x0-and-x01-dh.md) adds three more SRAM MTB generations, 19 components and 13 weights, including sourced crank BCDs and shared chain memberships.

The [X9/X7/X5 follow-up](docs/sram-x9-x7-x5.md) adds their ten-speed MTB generations, 17 components and five manufacturer-listed weights, preserving shared parts and documenting the smaller verified X7 inventory.

The [original X7 weight follow-up](docs/sram-original-x7-ten-speed-weights.md) adds a 239 g carbon long-cage rear-derailleur reference and a 232 g 2×10 trigger-pair reference. Manufacturer 36T limits and unresolved X9 weight figures are documented without transferring nine-speed or Type 2 weights.

The [X9/X7 Type 2 follow-up](docs/sram-x9-x7-type2-weight-followup.md) fills four further weights from the original 2013/2014 books: X9's original 204 g medium rear derailleur and 230 g trigger pair, the 250 g X9 Type 2 medium cage and the 239 g X7 Type 2 model reference with unspecified cage length. Older figures, redesign boundaries and two new 36T limits are documented using existing fields.

The [earlier nine-speed MTB review](docs/sram-nine-speed-mtb.md) adds X0, X9, X7 and X5 with nine cage-specific rear derailleurs and seven complete control pairs from SRAM’s 2010 Technical Manual. All four derailleur limits are sourced; unpublished weights remain unknown, and the original family/control configurations stay separate from the ten-speed generations.

The [X4/X3 MTB review](docs/sram-x4-x3-mtb.md) adds the missing eight-speed X4 and seven-speed X3 ranges with five listed components each. Nine new component records include seven manufacturer-listed weights and one shared 3.0 front derailleur; uncertain first-introduction dates and unpublished limits are documented without changing the schemas.

The [SX 5 / SX 4 review](docs/sram-sx4-sx5-mtb-ranges.md) adds two historical SRAM MTB ranges with seven component configurations and four sourced weights. Dates follow the manufacturer's February 2005 publication; the control-pair sums retain both published side weights and their arithmetic.

The [Saint / SLX hub review](docs/shimano-saint-slx-hub-weights.md) adds four weighted hub models with explicit axle, quick-release and lockring references. The Saint rear figures retain the manufacturer's axle exclusions under the existing weight guidelines.

The [Saint control / XT-XTR hub review](docs/shimano-saint-control-xt-xtr-hub-weights.md) adds three skewer-free 15 mm front-hub weights and the BL-M810 lever pair. Lockring exclusions and complete internal hub assemblies remain explicit, using existing fields.

The [Deore / SLX brake review](docs/shimano-deore-slx-brake-pair-weights.md) adds three missing caliper models and the BL-M665 lever pair with explicit manufacturer pair weights. Pad, fixing-hardware and adapter references use existing fields and retain source limitations.

The [XTR / XT / SLX caliper review](docs/shimano-xtr-xt-slx-caliper-pair-weights.md) adds four missing model records with explicit manufacturer pair weights and identified finned/unfinned resin-pad references, using existing fields.

The [XT V-brake / Deore rotor review](docs/shimano-xt-vbrake-rotor-weights.md) adds BR-M770 at 350 g per pair with an explicitly inferred pair basis, BR-M535 at 180 g for the front IS-adapter assembly, and SM-RT61 at 160 g including rotor-fixing bolts. It uses existing fields and preserves earlier catalogue data.

The [2005–2006 Shimano brake review](docs/shimano-2005-2006-brake-weights.md) fills one existing caliper weight and adds two missing weighted models. Front references and complete pairs identify their actual pad, bolt and adapter configurations while preserving one record per added model.

The [Shimano cantilever review](docs/shimano-cantilever-pair-weights.md) fills two existing weights and adds the missing BR-M737. All three references are complete front/rear sets with documented factory shoes and mounting hardware; ambiguous single-wheel figures stay unknown.

The [NX controls / RED Yaw weight review](docs/sram-nx-controls-red-yaw-weights.md) fills two existing weights and adds the missing original NX eleven-speed Grip Shift control. It records the actual single-control and braze-on configurations without changing the schema.

The [GX double-chainring review](docs/sram-gx-double-ranges.md) adds the missing 2015 GX 2×11 and 2×10 ranges with eight listed components each. Nine new component identities, seven shared parts and five qualified weights preserve the distinct actuation systems and the original GX 1×11 range; unresolved source contradictions remain documented.

The [3.0/X01 DH ten-speed review](docs/sram-30-x01-dh-ten-speed.md) adds two further MTB ranges with five listed components each, seven new component identities and three shared existing parts. Indexed 3.0 control versions and ten-speed DH Exact Actuation remain distinct from neighboring systems; uncertain weights and cassette details stay documented.

The [X0 chain/cassette follow-up](docs/sram-x0-nine-speed-chain-cassette-weights.md) adds the explicitly recommended PC-991 HP and CS chains at 279 g and 294 g for 114 links, plus PG-990 at 272 g for 11–32T. X0's nine-speed inventory now has eight models; all existing data and schemas remain unchanged.

The [nine-speed weight follow-up](docs/sram-nine-speed-weight-references.md) fills five missing weights from the original MY2008 specification book: X9 Long/Medium, X7 Long, X5 Long and the X5 trigger pair. Dated source references, exact cage/control configurations and remaining model differences are documented.

The [2010–2011 product-catalogue follow-up](docs/sram-2010-2011-weight-review.md) supersedes some earlier weight references: it fills seven missing weights, corrects two older-design figures and leaves two newly disputed cage weights unknown. Ten of the sixteen nine-speed references now have qualified weights, with explicit pair totals and the remaining source conflicts documented.

The [1991 Campagnolo MTB review](docs/campagnolo-mtb-1991.md) adds Olympus, Centaur MTB and Euclid with sourced derailleur/crank configurations and one shared Bullet control-pair reference. The original manufacturer's dated edition establishes their reference year; weights and unverified numerical part codes remain unknown.

The [Record OR/Icarus follow-up](docs/campagnolo-record-or-icarus.md) adds their eight-speed MTB ranges with 35 complete-model references, eight shared records and sourced rear-derailleur limits. The manufacturer's November 1991 brochure establishes the recorded year despite its 1992 model-range title; unresolved weights remain unknown.

The [1991 tandem review](docs/campagnolo-tandem-1991.md) adds the Croce d’Aune road and Centaur MTB tandem ranges with shared timing/drive cranks and hubs, their standard control pairs and six new component references. The earlier seven-speed threaded rear hub remains distinct from later eight-speed cassette equipment; unsourced weights stay unknown.

**TRP** coverage includes DH7, TR12, EVO7, EVO12, E.A.S.I. A12 and VISTAR road/gravel systems, with 23 component references and 13 manufacturer-listed weights. See the [source review](docs/trp.md) for exact models, single/pair control references, Classified hub integration, chronology and remaining gaps.

**SENSAH** coverage starts with six road/gravel ranges, seventeen component references and seven qualified rear-derailleur weights from archived original manufacturer pages. See the [source review](docs/sensah.md) for material variants, separate SRX PRO configurations, further MTB/control findings, unresolved control-pair weights and date provenance.

**WHEELTOP** and **L-TWOO** coverage includes 28 road, gravel and MTB groupsets, 82 component records and 79 qualified weights from their official 2025 and 2024–2025 catalogues. See the [source and coverage notes](docs/wheeltop-ltwoo.md) for exact ranges, revisions and remaining gaps.

The [microSHIFT catalogue review](docs/microshift.md) adds 11 road/MTB offerings and 87 components from the manufacturer’s 2016–2017 catalogue, with mount-specific weights, complete shifter pairs and configuration-specific cassettes.

The [modern MTB and gravel review](docs/modern-mtb-gravel.md) adds SRAM Eagle/AXS and Transmission, microSHIFT ADVENT X, Acolyte and Sword, and Shimano GRX RX820/RX825. Shifter records support complete pairs and explicitly configured single right-hand 1× controls; weights retain their actual basis.

The [Eagle revision weight review](docs/sram-eagle-control-revision-weights.md) adds six earlier XX1, X01 and GX mechanical derailleur/trigger-shifter revisions with manufacturer-listed weights, keeping their identities and reference limits separate from later revisions.

The [Shimano MTB and GRX review](docs/shimano-mtb.md) adds 65 MTB series, four GRX offerings and sourced starter components. Groupsets carry Road, MTB, Gravel or Track categories, with category filters on manufacturer and component catalogue pages. Component coverage remains incomplete.

The [catalogue source review](docs/dealer-catalogues.md) indexes manufacturer scans and specification handbooks used to fill weights and derailleur limits, including exact pages, reference configurations and unresolved conflicts.

The [catalogue weight review](docs/catalogue-weight-review.md) fills 78 further weight gaps from Shimano and Campagnolo publications and records the remaining configuration and source gaps.

## Catalogue API

The read-only API is generated JSON served directly by Cloudflare Workers Static Assets. Start at `/api/v1/index.json` or download `/api/v1/catalogue.json`. Collections and canonical detail files preserve curated records, source references and null weights. Successful GET/HEAD asset requests bypass Worker execution; Cloudflare documents direct static-asset requests as free and unlimited within platform limits. Files have eight-hour browser caching, platform ETags and public CORS.

Search, filtering and pagination run in the consuming application after downloading records; static files ignore query strings. Production v1 preserves its contract; incompatible changes require a new major API namespace. The former extensionless Worker query endpoints have been removed. Community APIs keep their own Worker execution and access controls.

See [the API guide](docs/api.md) and [OpenAPI 3.1 specification](apps/api/openapi.json). Each application build includes `/api-docs/` and `/openapi.json`; these become available on an environment after manual deployment. API contract and response validation run in the existing CI gate.

## Architecture

The starting design uses **Cloudflare Workers Static Assets + a TypeScript Worker + D1 + R2 + an Images optimization binding**, with OpenTofu managing Cloudflare infrastructure in this repository and GitHub Actions deploying the application through Wrangler. This keeps the initial stack small and aims to fit a modest community within free allowances.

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

Cloudflare Images performs decoding and re-encoding through a binding; the Worker bounds requests, removes remaining metadata and stores sanitised derivatives. Private submissions require moderator approval. CSAM matching runs on the approved-photo domain’s cache, not on private uploads. External setup and live activation remain gated; see [the photo guide](docs/photo-uploads.md).

See [the architecture document](docs/architecture.md) for request flows, upload safeguards, caching, data ownership, and outstanding decisions.

### Responsibilities

| Area                                | Proposed implementation                                                                   |
| ----------------------------------- | ----------------------------------------------------------------------------------------- |
| Curated groupset and component data | Versioned JSON in GitHub: manufacturers, groupsets and components, validated in CI        |
| Catalogue pages and search          | Generated HTML, Tailwind CSS and a static search index                                    |
| Community API                       | TypeScript Worker for reads, comments, upload authorization, and moderation               |
| Community records                   | D1 for user references, comments, photo metadata, and moderation state                    |
| Incoming originals                  | Bounded processing in memory; not retained in R2                                          |
| Pending photos                      | Sanitised JPEGs in private temporary R2 storage                                           |
| Incident holds                      | Separate private R2 evidence bucket, only for justified cases                             |
| Published photos                    | Approved image derivatives in a separate public R2 bucket, served through a custom domain |
| Abuse prevention                    | Server-validated Turnstile, authentication, per-user quotas, and rate limits              |
| Infrastructure                      | OpenTofu in `infra/opentofu/` for Cloudflare resources and settings                       |
| Delivery                            | GitHub Actions deploying trusted changes from `main` through Wrangler                     |

## Repository layout

The web/API apps, shared community constants, catalogue, D1 migrations, infrastructure and CI are implemented. Community activation requires the external setup in the photo guide.

```text
velogroupsets/
├── apps/
│   ├── web/                 # Static site and frontend
│   └── api/                 # TypeScript Worker API
├── data/
│   ├── manufacturers/      # Curated brand records
│   ├── groupsets/           # Refer to manufacturer IDs
│   ├── components/         # Refer to manufacturers and groupset IDs
│   └── schemas/            # Catalogue contract and component taxonomy
├── packages/
│   └── shared/              # Shared types and validation
├── db/
│   └── migrations/          # D1 schema migrations
├── infra/
│   └── opentofu/           # Cloudflare resources, settings, and environment inputs
├── scripts/                 # Data checks and build helpers
├── docs/
│   └── architecture.md
├── .github/
│   └── workflows/           # Validation and deployment
├── AGENTS.md
├── LICENSE
└── README.md
```

Keep one repository initially so catalogue, frontend, and API changes can be reviewed together. User accounts, comments, uploads, database exports, and credentials belong outside Git.

## Local development

Use Node 24.22.1 (see `.node-version`). Run commands from the repository root:

```sh
git clone https://github.com/drewfreyling/velogroupsets.git
cd velogroupsets
npm ci
npm run dev
```

The Astro development server runs at `http://localhost:4321`. To exercise the production-style Worker routing and asset headers locally:

```sh
npm run lint
npm run build
npm test
npm run worker:check
npm run worker:dev
```

Wrangler serves the built site at `http://localhost:8787`; `GET /api/health` reports the environment/release. Unknown community API paths return JSON 404s; missing files under the static `/api/v1/*` namespace use the platform's HTML 404 page. Community endpoints use local D1/R2 bindings and the offline Images implementation; `worker:dev` applies local migrations. Sign-in/uploads stay disabled by default. Local tests use fictional accounts, synthetic images and provider fixtures, with no deployment credentials. Run `npx playwright install chromium` once, then `npm run test:browser` for browser checks.

Set `SITE_URL` during builds to generate environment-specific canonical URLs and `/sitemap.xml`. The sitemap includes the home page, manufacturer index, catalogue and every canonical manufacturer/groupset/component page, with shared components listed once. Production `robots.txt` advertises the sitemap; other builds disallow crawling, and staging/localhost pages retain `noindex`. Normal assets bypass Worker execution. `/api` and `/api/*` run the Worker, with `/api/v1/*` explicitly excluded for the static JSON catalogue. See the [CAA policy](infra/README.md#dns-caa-policy) for certificate-authority DNS records owned by the shared-zone state.

Infrastructure uses OpenTofu 1.13.9 and Cloudflare provider 5.28.1. CI checks ESLint, documentation, catalogue schemas/relationships, automation tests, OpenTofu formatting/validation/mocked tests, and workflow syntax. See [the infrastructure guide](infra/README.md) for local check commands, private R2 backend setup, environment configuration, and the manual plan/approval/apply workflow. CI also builds the static site, tests generated links and Worker routing, checks the Wrangler bundle, and runs Playwright in desktop and mobile Chromium configurations.

The [local AI checks guide](docs/local-ai-checks.md) describes the Codex post-edit hook: Prettier formats changed code, JSON and Markdown using the same configuration and ignores as `npm run format` before ESLint runs on code. Terraform edits receive isolated, backend-free OpenTofu validation. Run `npm run check:changed` manually in other AI clients. Conventional Commits remain required for contributors and AI agents; commit subjects and PR titles are not checked in CI.

### Browser functionality checks

The manual [Verify live production workflow](.github/workflows/smoke-production.yml) runs the production browser checks against `https://velogroupsets.com` using normal certificate validation. It does not deploy code, apply infrastructure or use deployment credentials. Local production-build checks continue to run in CI before releases.

Run `npm run build` followed by `npm run test:browser`. Playwright starts a local Wrangler server against the built site. Both projects use Chromium: a desktop profile and an emulated Pixel 5 with touch input. This does not claim Firefox, WebKit or physical-device coverage.

Catalogue schemas, relationships, API data and generated-page consistency are checked by Python and Node tests. Playwright covers user interactions and delivery behaviour on desktop/mobile: navigation, search/filtering, comparison controls, keyboard/focus, hover, touch, no-JavaScript fallbacks, themes and cache/security headers. It does not verify per-model manufacturer facts or range inventories. Comparison tests use explicit synthetic API values when they need known weights, unknowns or equal/different cells. Catalogue additions should not add browser tests unless they introduce new functionality.

The CI application jobs use the official Playwright Ubuntu Noble image, pinned by version and digest, with browsers and system dependencies already installed. Update the image version and verified digest together with `@playwright/test`; local development still uses the browser installation command above. CI runs staging and production checks in parallel on separate runners and build directories. It uses four Playwright workers and runs Node tests and the Worker bundle check alongside the main browser suite after the staging build. A final **Application build and tests** status requires both targets to succeed. The separate production build/browser checks, critical npm audit gate and manual deployment CI gate remain required.

The suite exercises catalogue browsing, combined search/type/groupset filters, reload and browser Back navigation, model-number links, shared component navigation, difference filtering and accessible cage-code help, 404 recovery, navigation without JavaScript, cache/security headers, external links and theme behaviour including cross-tab changes. Photo/sign-in/report/moderation form tests use explicit local provider/API fixtures; separate integration tests exercise D1/R2 and real local image processing. They do not prove live Google credentials, CSAM enrolment or external inbox monitoring. Comments remain unimplemented.

| Stage                              | Browser checks                                                                                                                              |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Pull requests and pushes to `main` | Full Playwright suite in the staging matrix job, required by **Application build and tests**                                                |
| Manual website deployment          | Reuses the same CI suite for the selected commit; a browser-test failure blocks environment approval and deployment                         |
| Live staging verification          | Separate manual **Verify staging HTTPS** smoke workflow checks public HTTP/TLS behaviour; it does not replace the local functionality suite |

Browser failures fail CI. On failure, GitHub retains the HTML report, screenshots and Playwright traces for seven days under the `playwright-failures-…` artifact. Locally, use `npx --no-install playwright show-report` to inspect the report. These generated files are ignored by Git; CI tests use local public catalogue fixtures and no deployment credentials.

## Infrastructure ownership

Keep OpenTofu alongside the application in `infra/opentofu/` so infrastructure and code changes can be reviewed together.

| Owner                      | Scope                                                                                                                                                                                                 |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| OpenTofu                   | D1 databases, R2 buckets and their CORS/lifecycle/public-domain settings, DNS, zone cache/WAF rules supported by the plan/provider, Turnstile widgets, and explicitly assigned route/domain resources |
| Wrangler + GitHub Actions  | Worker definition and code, static assets, runtime bindings/configuration, and application deployment                                                                                                 |
| Database migration tooling | D1 tables, indexes, and schema changes in `db/migrations/`                                                                                                                                            |

Each resource or setting must have one owner. OpenTofu provisions databases/buckets; Wrangler references their IDs/names as bindings. Keep OpenTofu state in a secured remote backend with locking, separate staging and production state, and no state or credentials in Git. Commit the OpenTofu dependency lock file and only non-secret environment inputs. Private R2 stores encrypted state, plans, and snapshots with separate staging/production keys. GitHub Actions runs OpenTofu, verifies backend locking, and requires environment approval before applying the saved plan. See [the bootstrap guide](infra/README.md#bootstrap-the-state-bucket).

See [infrastructure and deployment](docs/architecture.md#infrastructure-and-deployment) for the proposed OpenTofu layout, ownership boundaries, imports, and plan/apply workflow.

## Deployment plan

1. Validate catalogue records and application changes; format and validate OpenTofu changes. Run plans only in trusted workflows with appropriately scoped credentials.
2. Review an environment-specific OpenTofu plan and apply that exact plan through the protected production workflow when infrastructure changes are required. Import existing resources before managing them.
3. Build static pages, assets, and a search index; deploy previews using isolated development resources and no production secrets.
4. Pass provisioned resource IDs/names into Wrangler bindings. Apply reviewed, backward-compatible migrations in the required order and deploy trusted application changes from `main` through Wrangler.
5. Verify the deployment, community API, and static routing.

Use explicit Worker-first routing for community APIs and keep `/api/v1/*` excluded so generated catalogue JSON bypasses the Worker. Untrusted fork pull requests must not receive deployment credentials or access to production data. Prefer migrations compatible with both old and new application versions; an application rollback does not reverse database changes.

## Website releases

The manual [Deploy website workflow](.github/workflows/deploy-web.yml) builds a pinned commit from `main`, reruns CI, then waits for the target GitHub environment approval. It reads only allowlisted non-secret D1/R2 bindings from encrypted infrastructure state and deploys with Wrangler. It shares `deploy-<environment>` concurrency with OpenTofu. There is no automatic production deployment or PR access to live resources.

For the first release, deploy the Worker before enabling the OpenTofu `enable_site_domain` resource. OpenTofu owns the custom domain and its automatically provisioned DNS/TLS; Wrangler has no routes configured and keeps `workers.dev` and preview URLs disabled. A successful bootstrap Worker deploy alone does not make the staging hostname browsable. See [website deployment](infra/README.md#website-deployment) for token permissions, domain activation and verification.

## Cost approach

The goal is low ongoing cost, not an unconditional promise of free hosting. Domain registration and renewal remain separate costs.

Indicative Cloudflare allowances checked on **7 November 2026**:

| Service                  | Included free usage                                                                                                    |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| Workers Static Assets    | Free, unlimited requests served directly as static assets; platform file limits apply                                  |
| Workers API              | 100,000 requests per day and 10 ms CPU time per invocation                                                             |
| Images Free optimization | 5,000 unique transformations/month; raw-byte Images binding with R2 storage                                            |
| D1                       | 5 million rows read/day, 100,000 rows written/day, 5 GB total storage; 500 MB maximum per database on Free             |
| R2 Standard              | 10 GB-month storage, 1 million Class A operations/month, 10 million Class B operations/month; no egress bandwidth fees |

D1 usage counts rows scanned/written, not just API calls. Add indexes and pagination. Pending/approved derivatives and justified evidence holds consume storage; original uploads are not retained. The app caps attempts and active/preserved photo records before transformation. See the [photo limits and pricing](docs/photo-uploads.md#limits-and-cost-controls).

Free-plan limits can cause requests or queries to fail. R2 and paid services can accrue usage charges. Budget alerts are notifications, not a hard spending cap: enforce upload quotas, size limits, cleanup policies, and usage monitoring in the application. Image processing, identity-provider features, and enhanced security features need their own pricing checks.

Official references: [static assets](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/), [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/), [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/), [D1 limits](https://developers.cloudflare.com/d1/platform/limits/), and [R2 pricing](https://developers.cloudflare.com/r2/pricing/).

## Contributing

Issues and pull requests are welcome for catalogue corrections, source references, documentation, and implementation work.

Use the [contribution form](https://github.com/drewfreyling/velogroupsets/issues/new?template=contribution.yml) to propose additions, corrections, sources, weights, documentation or website improvements for review.

- Use stable component and groupset IDs; a display-name or URL change must not detach existing community content.
- Include sources for specifications and distinguish documented facts from estimates.
- Follow the [component weight guidelines](docs/weights-guidelines.md), including required configurations, inclusions and exclusions. The [Shimano MTB crank review](docs/shimano-mtb-crank-weights.md) lists priority measurement gaps.
- Submit only material you have permission to contribute. Do not copy manufacturer images or manuals without checking their terms.
- Keep real user data and secrets out of examples and fixtures.
- Update documentation when behaviour or architecture changes.

**All non-merge commits must follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/).** Merge commits with two or more parents are exempt. Use Conventional Commits for all PR titles and squash-merge commits.

Examples:

```text
feat(catalogue): add groupset browsing
fix(api): reject comments on removed photos
docs(architecture): document direct R2 uploads
data(components): add sourced derailleur specifications
chore(ci): validate catalogue references
```

Use `!` and/or a `BREAKING CHANGE:` footer for breaking changes. See [AGENTS.md](AGENTS.md) for repository instructions for coding agents.

## Initial milestones

- [x] Define catalogue schemas, stable IDs, manufacturer/groupset/component relationships, component types, and source requirements.
- [x] Scaffold the Astro/Tailwind static frontend and TypeScript Worker; retain catalogue schema validation in CI.
- [x] Add catalogue generation, canonical component pages and client-side search/type/groupset filters.
- [ ] Select authentication and implement sessions and authorization.
- [ ] Add D1 migrations and paginated public community reads.
- [ ] Implement private uploads, image processing, and moderation.
- [ ] Add photo comments, reporting, and contributor quotas.
- [x] Implement credential-free CI and a manual OpenTofu plan/approval/apply workflow.
- [x] Define initial D1, R2, upload policies, and Turnstile OpenTofu resources.
- [x] Bootstrap the private R2 state backend and staging GitHub environments; complete the reviewed staging foundation apply.
- [ ] Configure production environments and complete a reviewed production foundation apply.
- [ ] Add isolated app previews, website DNS/routes, cache/WAF rules, and Wrangler production deployment.
- [ ] Establish backup, restore, deletion, and usage-monitoring procedures.
- [ ] Finalize catalogue licensing and user contribution/photo terms before accepting uploads.

## License

Project code is licensed under [GNU GPL v3.0](LICENSE). A dedicated catalogue-data policy and user-photo contribution terms remain to be defined; do not assume the code licence grants rights to third-party content.
