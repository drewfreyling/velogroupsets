# SRAM nine-speed MTB ranges

The [X0 chain/cassette follow-up](sram-x0-nine-speed-chain-cassette-weights.md) adds **PC-991 HP at 279 g**, **PC-991 CS at 294 g** (both 114 links) and **PG-990 at 272 g for 11–32T**, explicitly named in X0's 2010 inventory. X0 now has eight models. The counts and missing-inventory notes below describe the initial sixteen-component review.

Reviewed on **29 December 2026**. Adds **X0, X9, X7 and X5 nine-speed MTB ranges**, with **16 component references**: nine rear derailleurs, four trigger-shifter pairs and three indexed twist-shifter pairs. The catalogue now contains **eight manufacturers, 361 groupsets and 3,195 components**. Every pre-existing data record, identity, weight and membership is preserved; no fields, types or schemas change.

| Range                                                | Recorded reference year | Component references |
| ---------------------------------------------------- | ----------------------: | -------------------: |
| [X0 9-speed](../data/groupsets/sram-x0-9-speed.json) |                    2010 |                    5 |
| [X9 9-speed](../data/groupsets/sram-x9-9-speed.json) |                    2010 |                    4 |
| [X7 9-speed](../data/groupsets/sram-x7-9-speed.json) |                    2010 |                    4 |
| [X5 9-speed](../data/groupsets/sram-x5-9-speed.json) |                    2010 |                    3 |

## Source and generation boundaries

The original **[SRAM 2010 Technical Manual, English edition, GEN.0000000001482](https://www.sram.com/globalassets/document-hierarchy/user-manuals/sram-mtb/drivetrain/2010-sram-technical-manual.pdf)** supplies the component-family identities and technical tables. The relevant pages were rendered from the preserved original manufacturer PDF already used in earlier catalogue reviews and visually checked. The current manufacturer endpoint returned HTTP 403 on this review date; no fresh successful download or retrieval date is claimed. PDF and printed page numbers match for the technical tables below, whose footers identify the 2010 publication.

| Original page                                                                                                                      | Manufacturer evidence                                                                                                                                         |
| ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [40](https://www.sram.com/globalassets/document-hierarchy/user-manuals/sram-mtb/drivetrain/2010-sram-technical-manual.pdf#page=40) | X.0, X-9, X-7 and X-5 eight/nine-speed SRAM 1:1 rear-derailleur families, individual cage capacities, sprocket/front-difference limits, materials and pulleys |
| [52](https://www.sram.com/globalassets/document-hierarchy/user-manuals/sram-mtb/drivetrain/2010-sram-technical-manual.pdf#page=52) | X.0/X-9 indexed triple-front and nine-speed rear trigger controls, Zero Loss technology and cable details                                                     |
| [54](https://www.sram.com/globalassets/document-hierarchy/user-manuals/sram-mtb/drivetrain/2010-sram-technical-manual.pdf#page=54) | X-7/X-5 indexed triple-front and nine-speed rear trigger controls, Impulse technology and indicator/adjuster differences                                      |
| [57](https://www.sram.com/globalassets/document-hierarchy/user-manuals/sram-mtb/drivetrain/2010-sram-technical-manual.pdf#page=57) | X.0/X-9/X-7 Shorty twist-control families, distinct indexed/micro-adjust front options and nine-/eight-speed rear options                                     |

The recorded **2010** year identifies the actual dated reference edition, **not the first introduction** of these earlier families. Their precise first-release dates remain open. These nine-speed references are separate from the existing ten-speed Exact Actuation ranges and later Eagle/Transmission systems; no later assembly code or weight is substituted.

The component `model_number` values retain the source’s actual public family names **X.0**, **X-9**, **X-7** and **X-5**. The manual does not print individual complete-assembly model codes for these references. Curated IDs distinguish the dated, physically different cage/control configurations without inventing manufacturer part numbers. The manufacturer-hosted manual is linked as `technical_document` as well as in `sources`.

## Rear-derailleur capacities

| Published model | Cages catalogued here | Total capacity  | Largest sprocket | Smallest sprocket | Maximum front difference |
| --------------- | --------------------- | --------------- | ---------------: | ----------------: | -----------------------: |
| X.0             | Long / Medium / Short | 45T / 37T / 30T |              34T |               11T |                      22T |
| X-9             | Long / Medium         | 45T / 37T       |              34T |               11T |                      22T |
| X-7             | Long / Medium         | 45T / 37T       |              34T |               11T |                      22T |
| X-5             | Long / Medium         | 45T / 37T       |              34T |               11T |                      22T |

All four required limits come directly from the manufacturer table, including the rows shared across model columns. They are not calculated from gearing or inferred from cage length. Long/Medium/Short are SRAM’s published labels; no Shimano SS/GS codes are invented. Each physically distinct cage has its own reference record.

The manual explicitly allows eight/nine-speed operation for these rear-derailleur families. Records retain that documented option while selecting nine speeds for the matching range/control reference. This does not make later ten-speed Exact Actuation controls interchangeable with them. The separate manufacturer limits also do not assert that every extreme chainring/cassette combination can be used together.

Construction details preserve X.0’s titanium parallelogram spring and carbon-composite outer cage, X-9’s aluminum cages, X-7’s aluminum outer/steel inner cage and X-5’s steel cages. Pulley descriptions retain the source wording rather than assuming that every pivot or pulley uses the same bearing system.

## Complete control pairs

Every shifter record represents a complete left/right pair with `weight_basis: "Pair"`, three front speeds and nine rear speeds. Trigger and twist controls remain distinct physical configurations.

X.0/X-9 triggers retain Zero Loss release, PTFE-coated stainless cables, no gear indicator and composite indexing adjusters. X-7/X-5 triggers retain Impulse release, stainless cables and window indicators; only X-7’s adjuster is explicitly identified as aluminum in the source.

The three twist references select the **indexed triple-front / nine-speed rear Shorty pair**. The manufacturer’s separate micro-adjust front and eight-speed rear variants are not silently substituted for that configuration. The published **70 mm** length is per control, not a combined pair length. SRS release and window indicators are retained.

**All 16 weights were null at the initial inventory review.** The 2010 technical tables publish no numerical mass for these exact assemblies. An [earlier weight review](sram-nine-speed-weight-references.md) used five MY2008 references; the [2010–2011 product-catalogue follow-up](sram-2010-2011-weight-review.md) corrects the older/newer chassis matching and now establishes ten of the sixteen weights. Unmatched configurations and same-publication cage conflicts remain unknown. No individual-side weight is doubled, and no later-generation figure is copied across.

## Remaining gaps and checks

Cranks, front derailleurs, cassettes, chains, brakes and bottom brackets outside the X0 follow-up still need explicit range-membership evidence. Compatibility with a SRAM/HG chain or a Shimano front derailleur does not establish groupset membership. The [X4/X3 review](sram-x4-x3-mtb.md) adds those seven-/eight-speed systems separately. The [3.0/X01 DH ten-speed review](sram-30-x01-dh-ten-speed.md) now adds those further ranges too, using their own named inventories rather than nine-speed equipment from a shared page heading.

Validation covers catalogue schemas/relationships, the existing catalogue unit tests, documentation links, a clean committed build, generated pages/API/search/comparison output and Git-derived sitemap dates. A baseline archive comparison verifies that every pre-existing catalogue file is unchanged. Browser tests remain focused on functionality; website deployment remains manual.
