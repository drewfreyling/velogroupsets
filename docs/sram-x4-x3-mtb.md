# SRAM X4 and X3 mountain-bike ranges

Reviewed on **30 December 2026**. Adds **two missing MTB groupsets, nine component records and seven manufacturer-listed weights**, using existing fields and schemas. One front derailleur is shared between the two inventories. Every pre-existing catalogue data file remains unchanged. Totals become **eight manufacturers, 363 groupsets and 3,207 components**.

| Range                                                    | Recorded reference year | Listed components |
| -------------------------------------------------------- | ----------------------: | ----------------: |
| [X4 eight-speed](../data/groupsets/sram-x4-8-speed.json) |                    2010 |                 5 |
| [X3 seven-speed](../data/groupsets/sram-x3-7-speed.json) |                    2010 |                 5 |

Each starter inventory contains long- and medium-cage rear derailleurs, a complete triple-front trigger pair, the explicitly named crankset and the shared 3.0 high-clamp front derailleur. Named models, rather than general compatibility, establish membership.

## Manufacturer evidence and dates

The original **[2010 SRAM Technical Manual](https://www.sram.com/globalassets/document-hierarchy/user-manuals/sram-mtb/drivetrain/2010-sram-technical-manual.pdf)** explicitly names **X-4** and **X-3** in the rear-derailleur table on **PDF/printed page 40** and the separate trigger-control columns on **page 54**. Those pages were rendered from the preserved manufacturer PDF and visually reviewed alongside the shared 3.0 front-derailleur table on **page 46**. Existing manufacturer-hosted technical-document paths are used without claiming a fresh successful PDF download.

**2010 records availability in that dated reference edition, not a confirmed first-introduction year.** This follows the reference-year treatment already documented for the earlier X0/X9/X7/X5 inventory. Precise first introductions remain open. The MY2008 book, released in March 2007, uses the earlier **SX 4** name; no unverified SX 4 → X4 identity or weight equivalence is imposed. The selected X3/X4 records likewise remain separate from the separately named 3.0 rear-derailleur family and later Exact Actuation/Eagle systems.

The original **[2011 Product Collections, PDF 137](https://www.bikecatalogs.com/download/4132#page=137)** has distinct **X4 Product Line** and **X3 Product Line** sections. These explicitly name their rear derailleurs, paired triggers, shared **3.0 Front Derailleur**, and **S600 3.1 / S200 3.0** cranks. The original manufacturer scan preserved by Bike Catalogs was visually checked. These documented 2011 inventory references do not assert that every component existed at the range's first launch.

Public model names remain **X-4**, **X-3**, **3.0**, **S600 3.1** and **S200 3.0**. Canonical IDs distinguish real cage/control configurations without inventing complete-assembly manufacturer codes. Cranks keep their catalogued S-series identities rather than being renamed as X4/X3 crank model numbers. A matching manufacturer-hosted technical document was not established for the two crank references, so those links remain explicitly null; the original manufacturer inventory/weight table is retained in `sources`.

## Weights and exact configurations

| Component                                                                                         | Manufacturer-listed weight | Reference                                                   |
| ------------------------------------------------------------------------------------------------- | -------------------------: | ----------------------------------------------------------- |
| [X-4 long rear derailleur](../data/components/sram-x4-2010-8-speed-long-rear-derailleur.json)     |                      280 g | Exact **Long** column; selected eight-speed configuration   |
| [X-4 medium rear derailleur](../data/components/sram-x4-2010-8-speed-medium-rear-derailleur.json) |                      270 g | Exact **Medium** column; selected eight-speed configuration |
| [X-3 long rear derailleur](../data/components/sram-x3-2010-7-speed-long-rear-derailleur.json)     |                      210 g | Exact **Long** column; selected seven-speed configuration   |
| [X-3 medium rear derailleur](../data/components/sram-x3-2010-7-speed-medium-rear-derailleur.json) |                      204 g | Exact **Medium** column; selected seven-speed configuration |
| [X-4 trigger pair](../data/components/sram-x4-2010-3x8-trigger-pair.json)                         |             265 g per pair | Complete indexed **3×8** left/right controls                |
| [X-3 trigger pair](../data/components/sram-x3-2010-3x7-trigger-pair.json)                         |             262 g per pair | Complete indexed **3×7** left/right controls                |
| [S200 3.0 crankset](../data/components/sram-s200-3-0.json)                                        |                      882 g | **175 mm**, **42/32/22T**, explicitly **No BB**             |

All seven numerical references are printed directly in the 2011 table. Pair weights are explicitly labelled **per pair**; they are not doubled or calculated from individual controls. The 2010 manual independently identifies both indexed front/rear units, speeds, Impulse release, window indicators and actual 22.1–22.3 mm handlebar clamp range. The source calls their cables Standard without naming a material. Cable/housing inclusion in the published weights remains unspecified.

The **882 g S200 3.0** figure is a complete crankset-only reference, not a bottom-bracket deduction. Its actual 175 mm arms and all three rings are retained under the [weight guidelines](weights-guidelines.md#cranksets). The table offers square-taper and PowerSpline interfaces without identifying the weighed option; no interface or BCD is guessed. Its crank column explicitly lists an **eight-speed chain reference inside the seven-speed X3 inventory**. That manufacturer rating is preserved rather than silently changed to seven speeds.

**S600 3.1 remains unweighed in the canonical data.** Its X4 column gives **801 g, 175 mm, No BB**, but omits the weighed rings. Those facts are retained as a research lead, without adopting an unqualified weight, another S600 variant's rings or an estimated deduction. The table lists eight-/nine-speed chain compatibility separately from X4's selected eight-speed controls.

## Derailleur limits and shared front model

The [2010 rear-derailleur table, page 40](https://www.sram.com/globalassets/document-hierarchy/user-manuals/sram-mtb/drivetrain/2010-sram-technical-manual.pdf#page=40), explicitly lists seven-/eight-speed SRAM 1:1 operation for both rear families. Its shared rows give **34T largest sprocket**, **11T smallest sprocket** and **22T maximum front difference**. X4's cage-specific total capacities are **45T Long / 37T Medium**. **The X3 capacity cells are blank**: both X3 totals remain null, rather than copying adjacent X4/3.0 figures or calculating capacities. Cage materials and construction preserve the manual's X4/X3 differences, including X3's composite inner cage.

The [3.0 high-clamp table, page 46](https://www.sram.com/globalassets/document-hierarchy/user-manuals/sram-mtb/drivetrain/2010-sram-technical-manual.pdf#page=46), gives **triple-front**, **seven-/eight-speed rear compatibility**, **20T total/front difference**, **10T minimum top-to-middle difference**, **47.5–51 mm chainline**, **66–69° chainstay angle**, dual pull and steel construction. It separately lists 42T/48T top-ring versions; 48T is retained as the family maximum with that limitation explained. These limits are not derived from the crank's ring sizes.

The explicitly shared [3.0 front derailleur](../data/components/sram-3-0-high-clamp-front-derailleur.json) uses one canonical record and two memberships. Both 2011 weight cells are empty, so its weight stays null. No available clamp-diameter inventory or adapter list is reintroduced, and no band size is selected merely to qualify a weight.

## Remaining gaps and validation

Further source work can establish first introductions, precise X3 total capacities, crank BCDs, a qualified S600 3.1 weight, the shared FD's weight and explicitly named chains/cassettes/BBs/brakes. Generic seven-/eight-speed compatibility alone does not add those components to these inventories. The [3.0 follow-up](sram-30-x01-dh-ten-speed.md) now adds that separate range with its own controls and shared FD; X4 twist controls remain a further coverage lead.

A baseline archive comparison verifies preservation of all earlier catalogue files and existing schemas. Checks cover catalogue relationships, the existing unit tests, documentation links and a committed build. A generated HTML/API/search/comparison/sitemap audit checks both five-model inventories, the shared identity, exact weights and limits, null values, manufacturer links and Git-derived dates. Browser tests remain focused on functionality, and deployment remains manual.
