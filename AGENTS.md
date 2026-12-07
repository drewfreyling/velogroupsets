# Repository instructions

## Commit messages and pull requests

All non-merge commits in this repository must follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/), including documentation, catalogue data, maintenance, and automated commits.

Use:

```text
<type>[optional scope][!]: <description>

[optional body]

[optional footer(s)]
```

- Use a meaningful type such as `feat`, `fix`, `docs`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`, or `data`.
- Use an optional scope to identify the affected area, for example `web`, `api`, `catalogue`, `components`, or `architecture`.
- Write a concise description of the change.
- Mark breaking changes with `!` before the colon and/or a `BREAKING CHANGE:` footer describing the impact.
- Use Conventional Commits format for pull request titles so squash-merge commit messages remain compliant. Check the final squash message as well.

Examples:

```text
docs(architecture): document Cloudflare hosting and upload flows
feat(web): add groupset search
fix(api): prevent comments on removed photos
data(components): add sourced component specifications
ci: validate catalogue records on pull requests
feat(api)!: change photo comment response format
```

Merge commits with two or more parents are exempt from the Conventional Commits requirement. Ordinary commits, including squash merges, and all PR titles still follow the convention. A subject beginning with “Merge” does not exempt a single-parent commit. This is a contributor and AI instruction; CI does not validate commit subjects or PR titles.

## Local checks after AI edits

After each code or infrastructure edit, run `npm run check:changed` from the repository root and fix reported errors before continuing. The trusted-project Codex `PostToolUse` hook in [`.codex/hooks.json`](.codex/hooks.json) runs the same check after patches and shell commands, including shell-based edits. If the AI client does not support or load project hooks, run the command explicitly; do not wait for CI feedback.

The check lints changed Astro/JavaScript/TypeScript files with the shared ESLint configuration and a content cache. Dependency or ESLint configuration edits trigger a full lint. Changes to `.tf`/`.tf.json` files, the OpenTofu version or provider lock trigger backend-free `tofu fmt -check`, initialization with the committed lock and `tofu validate` in a disposable copy. No plans or applies run. Install the locked npm dependencies and the pinned OpenTofu CLI/provider first. Do not weaken rules or suppress a failed hook to finish a task. Run `npm run lint` before committing code/tooling changes, plus the existing checks relevant to the change. See [local AI checks](docs/local-ai-checks.md) for setup and limitations.

## Project context

Read [README.md](README.md) and [docs/architecture.md](docs/architecture.md) before changing the design. OpenTofu configuration, CI and catalogue schemas/validation are implemented; The staging Cloudflare D1/R2/Turnstile foundation is provisioned; the Astro/Tailwind frontend, Worker health endpoint and manual deployment workflow are implemented; the staging Worker/static assets are deployed; the staging custom domain and shared TLS 1.3/HSTS policy are live; production catalogue/domain and isolated foundation are deployed, with community features disabled. Existing staging state is live: inspect it and review plans before infrastructure changes. Read [infra/README.md](infra/README.md) before infrastructure or workflow changes. Describe implemented and planned capabilities accurately.

Keep curated catalogue data in Git; keep real user accounts, comments, photos, database exports, and secrets out of the repository. Preserve stable catalogue IDs and cite sources for component facts.

For implementation changes, run the relevant checks that actually exist and document any checks that could not be run. For documentation changes, verify relative links, code fences, and diagram consistency. Update the documentation when behaviour or architecture changes.

## Infrastructure and CI

Keep infrastructure under `infra/opentofu/`. OpenTofu owns provisioned Cloudflare resources; Wrangler owns Worker code, static assets, and bindings. Never give both tools ownership of the same setting. Shared apex CAA, Google Search Console verification TXT and zone TLS/HSTS have a single owner in staging state; do not duplicate them in production state. Private R2 stores encrypted state and plans. GitHub Actions runs OpenTofu with verified backend locking; require GitHub environment approval and apply the exact checksum-verified saved plan. Never regenerate the plan in the apply job. Do not add state, saved plans, credentials, or secret outputs to Git or public CI artifacts.

Import the existing Google verification TXT without changes. Preserve its content, TTL, comment and tags; its adoption plan guard must reject DNS changes or a duplicate record. The TXT proof is publicly readable DNS data, not an API secret. Shared Email Routing DNS and the contact forwarding rule also belong only to staging state. Import existing mail without changes; the plan guard must reject changes until deliberately revised. Never commit or log the personal forwarding destination: use `EMAIL_FORWARDING_DESTINATION` in GitHub secrets, sensitive OpenTofu inputs and encrypted state/plans. Cloudflare owns generated mail DNS records; do not independently declare duplicate MX/SPF records. CSAM inspection logs only enabled/verification status, never its notification email or raw provider responses.

Keep website deployment manual through `workflow_dispatch`. The deploy job must depend on successful reusable CI for the same commit, with an explicit success condition before GitHub environment approval.

Production currently launches as a read-only catalogue. Preserve the build-time community UI gate and forced `COMMUNITY_ENABLED=false` / `UPLOADS_ENABLED=false` in production deployment configuration, with no D1/R2/Images bindings, community secrets, migrations or scheduled jobs. Deny community requests before accessing any binding. Run the separate production-origin build/browser suite as well as normal desktop/mobile CI. Do not enable community features through a GitHub variable alone; follow the reviewed activation procedure in [the production launch guide](docs/production-launch.md).

Run Playwright functionality tests in credential-free CI for both desktop and mobile Chromium; manual website deployment reuses that CI result. Browser failures must fail CI and block deployment. Keep failure artifacts limited to generated Playwright reports/screenshots/traces from the local test server, never infrastructure state, plans or credentials.

Run the credential-free checks listed in [infra/README.md](infra/README.md#toolchain-and-checks). Mocked OpenTofu tests do not prove live API access or provisioning. Keep production credentials out of PR checks and use Conventional Commits for all changes.

## Catalogue and UI

Use Astro for generated catalogue pages and Tailwind CSS for the frontend, compiled at build time. Browse manufacturer → groupset → component. Keep canonical JSON records in `data/manufacturers/`, `data/groupsets/`, and `data/components/`; shared components use multiple groupset references rather than duplicated identities. Read [docs/catalogue.md](docs/catalogue.md) before changing catalogue contracts.

Use the ordered component-type schema as the single source of type IDs/UI labels. Preserve stable IDs separately from slugs and display names. Add only sourced facts; unknown values stay omitted/null. Do not infer that every groupset includes all categories or that compatibility implies membership. Install `scripts/requirements-catalogue.txt`, then run `python3 scripts/check_catalogue.py` and relevant catalogue tests after data/schema changes. Run `npm run build`, `npm test`, `npm run worker:check` and `npm run test:browser` for application changes; install Chromium with Playwright first. Run npm commands from the repository root.

Follow [docs/weights-guidelines.md](docs/weights-guidelines.md) for weight contributions: cranksets exclude bottom brackets and identify the weighed crank length and every chainring tooth count; prefer 170 mm reference cranks without rejecting other explicitly sourced lengths; square-taper bottom brackets identify the weighed spindle length; shifter records normally represent left/right pairs even when weights are unknown, with `weight_basis: "Pair"`; genuine single right-hand 1× controls instead require `weight_basis: "Single"`, `control_side: "Right"`, `front_speeds: 1` and an integer `rear_speeds` (at least 2); source the actual control/configuration and never invent a left counterpart; shifter pair weights may add separately manufacturer-published left and right figures for the exact matching configuration, labelled as calculated with `weight_method: "Sum of manufacturer side weights"`, both side models and their `left_weight_g` / `right_weight_g`; accept a catalogue per-model figure as a pair weight when the model is catalogued as a left/right set; explicit manufacturer “each” or “per lever” shifter figures may be doubled with weight_method: "Twice manufacturer per-lever weight", positive per_lever_weight_g and the multiplication retained in weight_description; do not double an unlabelled individual-side figure or a genuine single right-hand 1× control; standalone brake levers use pair weights; cassettes identify the weighed tooth range and sprocket count, with lockring inclusion assumed unless explicitly excluded by the source (no verification required); brake calipers use one model record with a complete front/rear pair weight or nested `position_weights.front` / `.rear` references, with `weight_basis: "Pair"`, `"Front"` or `"Rear"` even when unknown; known caliper weights require `includes_brake_pads: true` and `includes_mounting_bolts: true`; front derailleurs identify `mount: "Braze-on"`, `"Clamp"` or `"Direct mount"`; clamp references identify their actual clamp diameter or documented band range. Use Direct mount only for manufacturer-identified direct-mount assemblies. Do not treat noncompliant existing records as exceptions or guess replacement weights. Standalone brake levers use the `brake-levers` category; brake calipers use `brake-calipers`; never divide a pair weight or invent manufacturer model suffixes for position variants.

Identical front/rear brake-caliper model numbers share one canonical record, URL and comparison slot. Nested `position_weights` requires both positions, each with its own `weight_g` (positive or null), `weight_description` and `sources`; known position weights also require `includes_brake_pads: true` and `includes_mounting_bolts: true`. Its parent uses `weight_basis: "Pair"`; parent `weight_g` is a sourced complete pair total or null, never an inferred sum. Keep distinct manufacturer model codes and reach configurations separate. On 29 November 2026 the owner explicitly approved merging the eight existing position-record pairs and retiring their old page/API URLs without redirects; this is a narrow exception to general API identity preservation. Previous IDs/slugs remain reserved aliases for community identity resolution, not public endpoints.

Record crankset BCD whenever sourced, including distinct outer/inner diameters. Use the existing `bolt_circle_diameter_mm` / `bolt_circle_diameters_mm` fields; direct-mount and riveted designs use `chainring_mount`, never a fabricated zero diameter. Unknown BCD does not block a qualified weight.

Do not publish lists of available clamp diameters, including equivalent clamp-option fields or availability-only adapter notes. On 3 December 2026 the owner requested their removal from all catalogue records, including the v1 API; this is an explicit, narrow exception to preserving existing specification fields. Keep actual weighed `clamp_diameter_mm` / `clamp_diameter_range_mm` references and actual adjustable handlebar clamp ranges. Do not infer a weighed clamp size from available options or remove the configuration needed to qualify a weight.

Do not add `top_chainring_range_teeth`. On 4 December 2026 the owner explicitly retired that duplicate field from all catalogue records and the static v1 API; use `maximum_chainring_teeth` for the largest supported front chainring. This is a narrow owner-authorized contract exception. Preserve source citations, documented conditions, existing maximum values and separate maximum front chainring difference/capacity fields. The schema rejects the retired field.

Crankset-only weights may subtract an explicitly manufacturer-published bottom-bracket weight from the matching complete-assembly weight, as approved for FC-7300 on 29 November 2026. Follow the [calculated crankset reference rules](docs/weights-guidelines.md#cranksets): retain the two inputs, arithmetic, actual crank length/rings and calculated method; never substitute an assumed or differently configured BB weight. Pedal weights may identify a confirmed single pedal with `weight_basis: "Single"`; retain the source and any contributor clarification, and do not silently convert it to a pair weight.

When identical model/configuration weights conflict across dated manufacturer publications, select the newest dated publication and name older figures and dates/editions in `weight_description`, retaining citations. Undated manufacturer pages, retailer pages and reviews never override dated manufacturer publications. Retrieval/crawl dates are not publication dates. Keep same-publication contradictions and unidentified configurations unresolved; never transfer across revisions or configurations.

Every component requires `model_number`, `weight_g`, identifying `weight_description`, and a `technical_document` field. Use explicit `technical_document: null` when a matching technical document is unavailable; missing links do not block a sourced component or compliant sourced weight. Component identities, groupset memberships and facts still require reviewed source citations, including original manufacturer catalogue scans preserved by archives. Never invent a technical-document URL or an equivalence between early and later model codes. When a technical document is linked, it must be HTTPS and hosted by the manufacturer or covered by the narrowly approved archive exception in [docs/campagnolo-record.md](docs/campagnolo-record.md#approved-archived-manufacturer-documents). The project owner approved original Campagnolo 1994/1997 spare-parts pages preserved by Disraeli Gears. Explicit source review also covers the original April 1985 n.18 bis, July 1987 Chorus, November 1987 Croce d’Aune and April 1989 Athena brochures on their exact documented archive paths. The original 1982 US Olympic catalogue at the exact `www.campyonly.com/history/catalogs/1982_olympic_catalog.pdf` path was also explicitly reviewed on 14 November 2026; the [Campagnolo component coverage audit](docs/campagnolo-component-coverage.md#exact-archived-publications-reviewed) explicitly reviews ten additional exact original publication paths on 15 November 2026. Other archives still need explicit review. Known weights must be positive. Any component without a compliant sourced weight must use explicit `weight_g: null`; render “Not yet sourced” without a gram suffix and preserve null in the search index. Never publish a noncompliant source figure as the canonical weight. Validate the type-specific reference configuration for every known weight. Both hub types require `weight_excludes_skewers: true`; never use skewer-inclusive hub weights or undocumented deductions. Groupsets require `category` (`road`, `mtb`, `gravel` or `track`), `model_number` and an integer `start_year`; classify the documented manufacturer range and derive component categories from memberships rather than duplicating the field. Categories and labels come from the catalogue schema. Do not collect or display end years. List each manufacturer’s groupsets by start year ascending, with name order for ties. Preserve stable IDs when migrating fields. See the catalogue guide for source/variant requirements.

Disc brakes use additive `disc-brake-caliper`, `disc-brake-rotor` and `disc-brake-system` types; preserve existing `brake-calipers` IDs for rim brakes. Read [docs/disc-brakes.md](docs/disc-brakes.md). Caliper weights require a Front/Rear/Pair reference and include pads and mounting bolts; unpositioned Single calipers retain unknown weights; rotor weights require diameter, mount and explicit mounting-hardware inclusion/exclusion. Complete hydraulic-system weights require position, lever model/hand, caliper model, hose model/length, pads, bolts and explicit adapter/rotor/fluid inclusion; included rotors also identify model, diameter and hardware. Unknown configurations/weights stay null. Never copy a complete-kit weight into a caliper record, divide a pair total, infer a rear hose weight or deduce a component weight by subtraction.

Rear derailleurs require all four sourced-or-null limits in `specifications`: `total_capacity_teeth`, `maximum_sprocket_teeth`, `minimum_sprocket_teeth`, and `maximum_front_difference_teeth`. Display tooth units and explicit unknowns. Keep cage-code explanations in the shared `DerailleurCageHelp` component; never duplicate them in component records or infer compatibility from cage length. Preserve keyboard, hover, touch and no-JavaScript access to the explanation.

Front derailleurs require `specifications.maximum_front_difference_teeth`: a sourced positive integer or explicit null. This is the difference between largest and smallest front chainrings, not maximum chainring size or minimum top-to-middle difference. Preserve source editions and distinct Biopace/round-chainring limits; never select the larger conditional figure as an unconditional maximum. Retain existing capacity fields for API compatibility. See [front derailleur limits](docs/shimano-front-derailleur-limits.md).

Keep component comparisons browser-side over the existing static search index and canonical JSON detail assets. Preserve the four-component limit, canonical-ID shared URLs, explicit unknowns, units, weight configurations and source links. Do not infer compatibility or rank unlike weight bases. See [comparison behaviour and checks](docs/comparison.md); keep the no-JavaScript catalogue fallback, accessible table scrolling and storage/clipboard failure handling usable.

Chains use `type: "chain"`; known weights require positive integer `specifications.link_count` and `rear_speeds`. The link count identifies the weighed reference, not necessarily the retail chain length. Retain the source's reference length, distinguish connector inclusion when stated, and never scale a weight to another length or assume connector weight. Unknown weights remain null. Source groupset membership independently from compatibility; share one canonical chain across documented groupsets. See [chain sources and modelling](docs/chains.md) and the [chain weight guidelines](docs/weights-guidelines.md#chains).

## UI copy

Write as a knowledgeable bicycle component reference: state what a page contains, cite sources and describe limitations precisely. Avoid slogans, lifestyle claims and promises of complete coverage. Link and button labels should name the action or destination, such as “Search the catalogue”, “See Shimano groupsets” and “Add a missing part”. Distinguish working features from planned ones; contribution links should explain the GitHub workflow.

Use model numbers as the entire component hyperlink text in catalogue results and groupset lists, and as the primary component-page heading. Keep the manufacturer and descriptive name as adjacent, unlinked supporting text; descriptions must remain searchable. Render groupset names consistently as name plus model number (for example, “105 R7000”). Avoid redundant eyebrow labels and tiny internal-ID captions. Use sentence-case section headings at a readable size, reserve monospace for actual model identifiers, and keep specification labels close to values in a responsive definition list.

Use the shared `ExternalLink` component for off-site links: only these links show ↗, open in a new tab, and announce “(opens in new tab)” in their accessible name. Internal navigation stays in the same tab without an external-link arrow.

## Colour and themes

Read [docs/design.md](docs/design.md) before changing visual styles. Use the shared semantic colour tokens for both light and dark modes. Base teal `#3DCFC2` takes `#10201F` ink, never white text; small links on light backgrounds use `#0B6B65`. Preserve system-theme fallback, the accessible persistent dark-mode toggle and the external pre-paint script without weakening CSP. Check responsive pages and contrast in both themes.


## Public catalogue API

Generate required public `last_modified` dates from full Git committer history at build time; never hand-maintain them in curated JSON or reset them to deployment time. Groupset/manufacturer dates include child changes, removals and membership moves. Use the same entity dates in sitemap `lastmod`. Keep application CI and website deployment checkouts at `fetch-depth: 0`, fail on shallow history, and preserve static asset delivery with no request-time Git or database access. Local dirty previews may use the current UTC date; CI/deployment builds require committed catalogue/page inputs. See [date provenance](docs/catalogue.md#required-component-and-groupset-details).

Serve curated data as generated JSON under `/api/v1/*.json` using Workers Static Assets. Keep this namespace excluded from Worker-first routing; successful catalogue reads must not execute application code or access D1/R2/KV. Search, filtering and pagination run in clients; static files ignore query strings. Preserve the OpenAPI 3.1 contract, canonical records, explicit nulls, source citations and body-level catalogue revision. Run the failing-Worker routing probe, schema validation and desktop/mobile browser tests when changing delivery. Do not enable a broad cache rule or Workers Cache over private community routes or the direct static-asset path. Preserve the production v1 contract: endpoint paths, envelopes, existing fields and canonical IDs. Additive fields/records and sourced data corrections are permitted; incompatible contract changes require a new major API namespace.

## Community uploads and policies

Read [photo uploads](docs/photo-uploads.md) before changing community code or enabling uploads. Google sign-in, sessions, moderated photos, reports, owner removal and policy drafts are implemented; comments remain planned. Do not mark a mailbox, Google credentials or Cloudflare CSAM enrolment complete without evidence. Uploads stay disabled until operator/contact confirmation, provider secrets, private evidence storage and the approved-photo domain are ready. Keep identity/client/provider credentials and real community data out of Git and logs.

Require active, unchecked acceptance at sign-in and for each upload. Material policy changes need a new `POLICY_VERSION` and corresponding acceptance records. Decode/re-encode server-side, remove metadata before storage, enforce byte/pixel/output limits and atomic quotas, and never publish originals or pending bytes. CSAM matching runs on images entering the zone cache; it is not a private-upload scanner or a guarantee that an image is safe. Preserve human moderation, private reports and a monitored contact channel.

Keep temporary, approved/public and evidence storage separate. Evidence must have no public domain or automatic expiry. Public image requests must check current D1 status before fetching through the scanned CDN and must not fall back to private storage. Removals hide first and queue deletion/purge retries. Use only synthetic fixtures in CI; provider mocks do not prove live OAuth, scanning, mailbox monitoring or production image transformation behaviour. Run the community API integration tests and desktop/mobile browser tests, and review actual OpenTofu plans before infrastructure changes.
