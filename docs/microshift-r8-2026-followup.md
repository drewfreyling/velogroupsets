# microSHIFT R8 inventory and sprocket-limit review — 18 December 2026

The [20 December short-reach follow-up](microshift-road-short-reach-pair-weights.md) adds the missing R8/R9 double and triple short-reach pairs and SL-R859. Existing standard-reach weights remain unchanged.

The [20 December 1× control-pair follow-up](microshift-road-one-by-pair-weights.md) adds standard- and short-reach brake-only-left combinations from the same R8/R9 tables. The existing double/triple identities and weights remain unchanged.

The original [2026 manufacturer catalogue](https://www.microshift.com/wp-content/uploads/2026/11/2026_-Microshift_Catalog_261105.pdf), retrieved on 18 December, lists the R8 range on **PDF spread 28 / printed pages 51–52**. This review adds eleven weighted components and fills one existing rear-derailleur limit, using existing property names and schemas.

## Complete control pairs

The left-hand table on printed page 51 explicitly lists bar-end shifter sets. The right-hand table on page 52 lists flat-bar thumb shifter sets. Each model's plural description identifies 2/3×8 shifting, a left friction control and the right control's operating mode.

| Model                                               | Controls       | Right mode       | Complete pair weight |
| --------------------------------------------------- | -------------- | ---------------- | -------------------: |
| [BS-T08](../data/components/microshift-bs-t08.json) | Bar end        | Index / Friction |                163 g |
| [BS-A08](../data/components/microshift-bs-a08.json) | Bar end        | Index            |                162 g |
| [SL-T08](../data/components/microshift-sl-t08.json) | Flat bar thumb | Index / Friction |                141 g |
| [SL-A08](../data/components/microshift-sl-a08.json) | Flat bar thumb | Index            |                140 g |

These are direct manufacturer per-model set figures, accepted as complete pair weights under the [shifter guidelines](weights-guidelines.md#shifters). No weight is doubled or calculated. `available_front_speeds: [2, 3]` records the documented double/triple friction-control options without selecting a single front-speed count. Cable and housing inclusion remains unspecified.

The existing R8 integrated controls and SL-R758 pairs remain unchanged. In particular, the side-specific SB-R480/SB-R482/SB-R483 codes on this newer page are not silently substituted for older pair identities or used to overwrite their weights.

## Eight-speed cassette configurations

Printed page 52 explicitly places these seven cassettes in R8. Their complete eight-sprocket sequences identify the weighed configuration.

| Model                                                       | Configuration | Sprockets               | Finish        | Weight |
| ----------------------------------------------------------- | ------------- | ----------------------- | ------------- | -----: |
| [CS-H082](../data/components/microshift-cs-h082-11-34.json) | 11–34T        | 11/13/15/18/21/24/28/34 | Nickel plated |  344 g |
| [CS-H082](../data/components/microshift-cs-h082-11-32.json) | 11–32T        | 11/13/15/18/21/24/28/32 | Nickel plated |  318 g |
| [CS-H082](../data/components/microshift-cs-h082-12-32.json) | 12–32T        | 12/13/15/18/21/24/28/32 | Nickel plated |  339 g |
| [CS-H082](../data/components/microshift-cs-h082-11-28.json) | 11–28T        | 11/13/15/17/19/21/24/28 | Nickel plated |  270 g |
| [CS-H081](../data/components/microshift-cs-h081-11-28.json) | 11–28T        | 11/13/15/17/19/21/24/28 | Black plated  |  270 g |
| [CS-H081](../data/components/microshift-cs-h081-12-28.json) | 12–28T        | 12/13/15/17/19/21/24/28 | Black plated  |  273 g |
| [CS-H081](../data/components/microshift-cs-h081-12-25.json) | 12–25T        | 12/13/15/17/19/21/23/25 | Black plated  |  264 g |

Distinct manufacturer model codes and tooth configurations remain separate records, including the two 270 g 11–28T references. Lockring inclusion follows the existing cassette convention. No unlisted freehub specification or lockring material is inferred, and no membership is inferred from compatibility.

## RD-R32S largest-sprocket lower limit

The exact **RD-R32S** row on printed page 52 gives **33T total capacity** and a permitted **25–28T largest sprocket**. Its existing record already has the 28T upper limit; this review fills the existing `minimum_largest_sprocket_teeth` field with **25**.

This lower endpoint applies to the largest cassette sprocket. It does not replace the separate 11T smallest-sprocket reference from the older detailed table, and it does not establish a maximum front-chainring difference. The record's identity, weight, technical document, prior specifications and older source citations remain intact. The adjacent differently coded RD-R32L is not substituted for the older RD-R32 record.

## Verification

The model codes, left/right control descriptions, weight rows, cassette finishes, full tooth sequences and RD-R32S range were checked visually against the original PDF. All new properties already exist elsewhere in the catalogue. No existing weight is changed; one existing specification and its citation are added.

Catalogue/schema validation, Python tests, generated API/search/page checks and Git-derived sitemap dates verify delivery. Existing CI browser suites continue to test functionality; no per-model Playwright assertions are added. Deployment remains manual.
