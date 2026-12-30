# Campagnolo period derailleur and brake weights

Reviewed on **20 December 2026** against the original 1998 technical specifications and 1999 product/parts catalogues. This adds **ten weighted model records**, fills their sourced limits and corrects the existing RD-09VL largest-sprocket limit. Existing positive weights, primary documents, memberships and schema fields are preserved.

## Added weights

| Model                                                     | Weight | Configuration                                      | Weight source                      |
| --------------------------------------------------------- | -----: | -------------------------------------------------- | ---------------------------------- |
| [RD-19RE](../data/components/campagnolo-rd-19re.json)     |  226 g | Record nine-speed, short cage                      | 1999 product PDF spread 30         |
| [RD-19CH](../data/components/campagnolo-rd-19ch.json)     |  243 g | Chorus nine-speed, short cage                      | 1999 product PDF spread 30         |
| [RD-09VL3](../data/components/campagnolo-rd-09vl3.json)   |  268 g | Veloce Triple nine-speed, long cage                | 1999 product PDF spread 31         |
| [FD-21SVL3](../data/components/campagnolo-fd-21svl3.json) |   99 g | Veloce Triple, braze-on without clamp adapter      | 1999 product PDF spread 31         |
| [FD-21FVL3](../data/components/campagnolo-fd-21fvl3.json) |  114 g | Veloce Triple, actual 28.6 mm clamp                | 1998 technical PDF 16 / printed 14 |
| [FD-22FVL3](../data/components/campagnolo-fd-22fvl3.json) |  115 g | Veloce Triple, actual 32 mm clamp                  | 1998 technical PDF 16 / printed 14 |
| [BR-44RE](../data/components/campagnolo-br-44re.json)     |  388 g | Record complete front/rear dual-pivot caliper pair | 1999 product PDF spread 30         |
| [BR-52CH](../data/components/campagnolo-br-52ch.json)     |  380 g | Chorus complete front/rear dual-pivot caliper pair | 1999 product PDF spread 30         |
| [BR-42AT](../data/components/campagnolo-br-42at.json)     |  380 g | Athena complete front/rear dual-pivot caliper pair | 1999 product PDF spread 31         |
| [BR-32VL](../data/components/campagnolo-br-32vl.json)     |  390 g | Veloce complete front/rear dual-pivot caliper pair | 1999 product PDF spread 31         |

The original _1999 Technology and Emotion_ manufacturer catalogue, [Record/Chorus spread 30](https://www.bikecatalogs.com/download/2350#page=30) and [Athena/Veloce spread 31](https://www.bikecatalogs.com/download/2350#page=31), prints each model code beside its weight and group. No older/newer manufacturer code is treated as an alias. Membership follows these group tables and the matching factory plates; groupset start years are preserved.

## Derailleur references and limits

The [1998 technical short-cage table, PDF 17 / printed 15](https://www.campyonly.com/images/catalogs/1998/1998_tech_specs.pdf#page=17), confirms RD-19RE at 226 g and RD-19CH at 243 g, each with 27T total capacity and a 26T largest sprocket. Its heading explicitly establishes short cages. The [long-cage table, PDF 18 / printed 16](https://www.campyonly.com/images/catalogs/1998/1998_tech_specs.pdf#page=18), confirms RD-09VL3 at 268 g, 37T capacity and a 28T largest sprocket. The 1999 product rows agree. Smallest-sprocket and independent front-chainring-difference limits remain explicit unknowns; a front derailleur’s capacity is not substituted for either rear limit.

The existing **RD-09VL** retains its 251 g weight and 27T total capacity. Its exact 1999 product row lists **28T maximum**, whereas its existing 1998 reference lists **26T**. The newer dated limit is selected and the earlier source and figure retained in the description. This standard model remains separate from the long-cage RD-09VL3.

The Veloce front-triple rows identify **22T front capacity** and an unannotated **52T maximum chainring**. The 1999 braze-on **99 g** replaces the exact 1998 braze-on **101 g** under the [newest dated publication rule](weights-guidelines.md#recording-a-weight); both figures/editions remain in the new record.

The [1998 clamp table, PDF 16 / printed 14](https://www.campyonly.com/images/catalogs/1998/1998_tech_specs.pdf#page=16), separately names FD-21FVL3 with **28.6 mm / 114 g** and FD-22FVL3 with **32 mm / 115 g**. The 1999 product table groups both clamps under one 114 g figure without selecting the weighed band, so that family-level figure does not replace a qualified mount-specific reference. Only actual weighed diameters are stored. The 52T chainring limit comes from the unannotated 1999 row, rather than the handwritten chainring edits in the archived 1998 scan. No clamp-option inventory is added.

## Caliper assemblies

The original [1999 spare-parts catalogue part B](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%201999%20-%20Part%20B.pdf#page=21), PDF pages **21–24 / printed 44–47**, identifies the four exact caliper sets. Each factory drawing explicitly distinguishes **FRONT** and **REAR** pivot hardware and includes its standard pads, pad holders, fixing bolts, washers and mounting nuts. These complete factory references qualify under the [caliper guidelines](weights-guidelines.md#brake-calipers); the weighed mounting-nut/bolt variant remains unspecified. Each model uses one canonical record and `weight_basis: "Pair"`, with source-backed pad and mounting-bolt inclusion flags. No individual caliper is doubled or divided and no separately published positions are added together.

The same approved parts publication identifies RD-19RE, RD-19CH and RD-09VL3 on PDF **1, 2 and 5 / printed 24, 25 and 28**, and the Veloce triple front mounts on PDF **12 / printed 35**. The exact [archive approval](campagnolo-component-coverage.md#exact-archived-publications-reviewed) already covers this manufacturer PDF. It is not an approval of other archive paths.

## Verification

Baseline checks preserve all previous positive weights, specification values other than the documented RD-09VL 26T-to-28T correction, identities, memberships, primary documents and citation prefixes. Ten new weighted records use only existing fields and schemas. Catalogue validation, catalogue unit tests, documentation checks, the generated static API/search/component/group pages and Git-derived sitemap dates cover the changes. Existing functionality suites remain unchanged; no per-model Playwright assertions are added.
