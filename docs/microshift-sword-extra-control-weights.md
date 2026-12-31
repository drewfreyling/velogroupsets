# microSHIFT Sword dropper pair and bar-end control — 20 December 2026

The original [2026 manufacturer catalogue](https://www.microshift.com/wp-content/uploads/2026/11/2026_-Microshift_Catalog_261105.pdf), retrieved on 18 December, supplies two missing weighted configurations on **PDF spread 19 / printed page 34**. The exact bar-end model also appears in its directory on **PDF spread 36 / printed page 68**. Both new records use existing fields and schemas.

| Model or complete pair                                                                        | Reference                                                          |                       Weight |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ---------------------------: |
| [SB-G7000-R-B / SB-G7000-LD-B](../data/components/microshift-sb-g7000-r-b-sb-g7000-ld-b.json) | Complete 1×10 drop-bar pair with left brake/dropper control        | Calculated 240 + 256 = 496 g |
| [BS-G10-R](../data/components/microshift-bs-g10-r.json)                                       | One complete right-hand ten-speed bar-end control; no left shifter |     Manufacturer-listed 75 g |

## Complete brake/dropper pair

The Sword table lists **SB-G7000-R-B** as the right ten-speed shift/brake control at **256 g**, and **SB-G7000-LD-B** as the left drop-bar dropper remote at **240 g**. The catalogue illustration identifies the complete left lever assembly with its brake lever and dropper actuator, rather than a separate standalone dropper paddle.

The two complete lever weights are added under the [manufacturer-side pair rule](weights-guidelines.md#shifters). The record keeps both exact side models, their 240/256 g inputs, `weight_basis: "Pair"`, the calculated method and the arithmetic. Its left control operates the brake and dropper rather than a front derailleur; the right control shifts the ten-speed rear drivetrain.

The 176 g brake-only left model and 252 g double left model on the same page are different assemblies. Their existing 432 g and 508 g pair records remain unchanged, as do earlier generic SB-G7000/SB-G7020 references. No dropper seatpost weight is part of the two-lever sum. Cable and housing inclusion remains unspecified.

## Genuine single right-hand control

The same product table explicitly names **BS-G10-R**, identifies a right-hand ten-speed bar-end shifter and gives **75 g**. The directory's exact **SWORD** row marks **no left shifter** and shows an **index/friction switch**. It therefore qualifies under the existing single right-hand 1× control exception: `weight_basis: "Single"`, `control_side: "Right"`, `front_speeds: 1` and `rear_speeds: 10`.

No left counterpart is invented. The figure is neither doubled nor treated as a complete pair, and no portion of a bar-end pair is subtracted to obtain it. Clamp or handlebar-bore dimensions are not inferred. Cable and housing inclusion remains unspecified.

Both records belong to Sword because they are explicitly inventoried within that manufacturer range. The adjacent ADVENT X compatibility wording does not create an additional membership.

## Verification

The original product and directory pages were checked visually for model codes, functions, hand, speed, weight and membership. Checks verify the 240 + 256 calculation, the distinct single-control basis, unique new configurations, reuse of existing property names and byte-for-byte preservation of all previous catalogue files and schemas. Catalogue validation, Python tests and generated API/search/page/sitemap checks cover the data; existing CI browser suites cover functionality. No schema, application or per-model Playwright changes are added. Deployment remains manual.
