# microSHIFT R9 and R10 review — 18 December 2026

The [20 December short-reach follow-up](microshift-road-short-reach-pair-weights.md) adds the missing R8/R9 double and triple short-reach pairs and SL-R859. Existing standard-reach weights remain unchanged.

The [20 December 1× control-pair follow-up](microshift-road-one-by-pair-weights.md) adds standard- and short-reach brake-only-left combinations from the same R8/R9 tables. The existing double/triple identities and weights remain unchanged.

The original [2026 manufacturer catalogue](https://www.microshift.com/wp-content/uploads/2026/11/2026_-Microshift_Catalog_261105.pdf), retrieved on 18 December, documents these additions in its R10 and R9 road sections. This review adds eleven weighted components and four existing-cassette memberships using existing fields and schemas.

## Complete shifter pairs

**PDF spread 26 / printed page 47** lists the R10 controls; **PDF spread 27 / printed page 49** lists R9. Their rows explicitly describe plural shifters, a 2/3× rear-speed configuration, right shifting mode and left friction operation under each complete model code.

| Model                                               | Range | Controls       | Right mode       | Complete pair weight |
| --------------------------------------------------- | ----- | -------------- | ---------------- | -------------------: |
| [BS-T10](../data/components/microshift-bs-t10.json) | R10   | Bar end        | Index / Friction |                141 g |
| [SL-T10](../data/components/microshift-sl-t10.json) | R10   | Flat bar thumb | Index / Friction |                112 g |
| [SL-A10](../data/components/microshift-sl-a10.json) | R10   | Flat bar thumb | Index            |                111 g |
| [BS-T09](../data/components/microshift-bs-t09.json) | R9    | Bar end        | Index / Friction |                163 g |
| [SL-T09](../data/components/microshift-sl-t09.json) | R9    | Flat bar thumb | Index / Friction |                141 g |
| [SL-A09](../data/components/microshift-sl-a09.json) | R9    | Flat bar thumb | Index            |                140 g |

All six use the manufacturer's per-model left/right set figure directly under the [shifter weight guidelines](weights-guidelines.md#shifters). These are not individual-side weights to double. The front control is friction for double or triple chainrings; `available_front_speeds` records both documented configurations without choosing a single front-speed count. Cable and housing inclusion remains unspecified.

The non-B R10 codes above are distinct from the nearby BS-T10B, SL-T10B and SL-A10B Centos/Tiagra 4700 entries. Existing BS-A10 and BS-A09 records remain unchanged. Generic compatibility wording creates no memberships in another manufacturer's groupsets.

## Cassette configurations

**PDF spread 26 / printed page 48** supplies the R10 CS-H100 table. **PDF spread 27 / printed page 50** supplies the R9 CS-H092 table. Each added cassette preserves its complete tooth sequence and the finish printed in its own row.

| Model                                                              | Range | Sprockets                     | Weight |
| ------------------------------------------------------------------ | ----- | ----------------------------- | -----: |
| [CS-H100 11–28T](../data/components/microshift-cs-h100-11-28.json) | R10   | 11/12/13/14/15/17/19/21/24/28 |  289 g |
| [CS-H100 11–25T](../data/components/microshift-cs-h100-11-25.json) | R10   | 11/12/13/14/15/17/19/21/23/25 |  274 g |
| [CS-H092 11–28T](../data/components/microshift-cs-h092-11-28.json) | R9    | 11/12/13/15/17/19/21/24/28    |  276 g |
| [CS-H092 12–25T](../data/components/microshift-cs-h092-12-25.json) | R9    | 12/13/14/15/17/19/21/23/25    |  276 g |
| [CS-H092 11–25T](../data/components/microshift-cs-h092-11-25.json) | R9    | 11/12/13/15/17/19/21/23/25    |  273 g |

CS-H100 is chrome plated; CS-H092 is nickel plated. Lockring inclusion follows the existing cassette convention. No unstated freehub-interface or lockring-material details are copied from other configurations.

The same tables explicitly list the already catalogued **CS-H100 11–32T and 11–34T** in R10, and **CS-H092 11–32T and 11–34T** in R9. Those four existing canonical records gain the corresponding road membership and a citation. Their original memberships, weights, descriptions, specifications and technical documents remain intact; the new publication confirms their existing weights and tooth sequences.

## Verification

The exact model codes, control modes, set descriptions, cassette sequences and weights were checked against the original PDF tables. All new property names already exist in the catalogue. No schema, application code or per-model Playwright test is added. Catalogue validation, Python tests, generated API/search/page checks and Git-derived sitemap dates verify delivery; the existing CI suites cover functionality. Deployment remains manual.
