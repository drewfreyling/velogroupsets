# Missing flat-bar and gravel ranges

Reviewed on **26 December 2026**. Adds **six groupsets, 30 component records and 15 manufacturer-listed or explicitly calculated weights**, using existing fields and component types. Ten existing Shimano records gain documented memberships; their weights, specifications, IDs and earlier memberships are preserved. The catalogue now contains **eight manufacturers, 338 groupsets and 3,060 components**.

## Added ranges

| Range                                                                  | Start | Category | Listed components |
| ---------------------------------------------------------------------- | ----: | -------- | ----------------: |
| [CUES Flat Bar U8000](../data/groupsets/shimano-cues-u8000.json)       |  2023 | MTB      |                 8 |
| [CUES Flat Bar U6000](../data/groupsets/shimano-cues-u6000.json)       |  2023 | MTB      |                10 |
| [CUES Flat Bar U4000](../data/groupsets/shimano-cues-u4000.json)       |  2023 | MTB      |                 9 |
| [ESSA Flat Bar U2000](../data/groupsets/shimano-essa-u2000.json)       |  2024 | MTB      |                 7 |
| [Ekar 13-speed](../data/groupsets/campagnolo-ekar-13-speed.json)       |  2020 | Gravel   |                 8 |
| [Ekar GT 13-speed](../data/groupsets/campagnolo-ekar-gt-13-speed.json) |  2024 | Gravel   |                 5 |

These are sourced starter inventories. The CUES additions cover the documented single-chainring branches, including U6000's ten- and eleven-speed controls; their double-chainring alternatives are not fully inventoried. Shimano also markets these flat-bar families for trekking, fitness and city use. Their existing-schema MTB classification follows the manufacturer's MTB/all-terrain applications and does not imply exclusive mountain-bike use. The separate 2025 drop-bar U6030/U3030/U2030 records remain intact.

## Introduction dates and membership

- Shimano's [28 February 2023 original CUES announcement](https://media.shimano-eu.com/en-CEU/223217-shimano-unveils-new-highly-compatible-ecosystem-with-shimano-cues/) establishes the earlier flat-bar ecosystem. The [2025–2026 line-up](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf), version 3.3 dated 15 April 2026, identifies the exact selected systems on **PDF pages 80, 82, 84 and 94**. A later published option is not assumed to have existed at launch.
- Shimano's [2 April 2024 original ESSA announcement](https://media.shimano-eu.com/en-CEU/236145-shimano-essa-a-new-front-single-8-speed-drivetrain-for-active-entry-level-cyclists-at-an-affordable-price-point/) explicitly introduces the eight-speed front-single range and names RD-U2000, FC-U2000-1 and the CS-HG400-8 cassette. The current [line-up, PDF page 97](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=97), documents the flat-bar controls and additional shared parts.
- Contemporary **[24 September 2020 Ekar](https://www.bikeradar.com/news/campagnolo-ekar-gravel-groupset)** and **[20 February 2024 Ekar GT](https://www.bikeradar.com/news/campagnolo-ekar-gt)** launch reports establish their introduction years. Component facts come from the [original 2022 manufacturer catalogue, PDF pages 5–10](https://www.campagnolo.com/on/demandware.static/-/Library-Sites-campagnoloLibrary/default/dw12beb808/pdf/035_2482_Campagnolo-catalogue-6-2022-ENG.pdf#page=5), [Ekar GT's manufacturer range page](https://www.campagnolo.com/gb-en/ekar-gt-groupset/) and the linked exact manufacturer product specifications.

The Shimano line-up and specification originals were downloaded from the linked manufacturer archive and matched to the reviewed copies. The 2022 Campagnolo original was also fetched and matched. Original rendered columns were checked for Shimano's controls, limits, BCDs, cassette sequences, weights and system membership, and Campagnolo's paired controls and crank references. Retrieval dates and marketing import timestamps are not used as introduction dates.

## Weight references

| Reference               | Weight | Configuration                                                            |
| ----------------------- | -----: | ------------------------------------------------------------------------ |
| SL-U8000-11R            |  120 g | Single right-hand 1×11 control, clamp band                               |
| SL-U8000-11IR           |  112 g | Single right-hand 1×11 control, I-SPEC II                                |
| CS-LG700-11             |  609 g | Eleven-sprocket 11–50T cassette                                          |
| CN-LG500                |  257 g | Manufacturer's 114-link reference                                        |
| Ekar rear derailleur    |  275 g | Original mechanical 1×13 model; 44T maximum                              |
| Ekar GT rear derailleur |  310 g | GT mechanical 1×13 model; 48T maximum                                    |
| Ekar crankset           |  615 g | Carbon arms, 172.5 mm, 38T; separate BB cups excluded                    |
| Ekar GT crankset        |  850 g | Aluminum arms, 172.5 mm, 38T; separate BB cups excluded                  |
| Ekar Ergopower          |  420 g | Complete left/right control set, catalogued together in 2022             |
| Ekar GT Ergopower       |  400 g | Calculated lever-only pair: 230 g right + 170 g left                     |
| Ekar 13s, 9–36T         |  340 g | Complete thirteen-sprocket cassette                                      |
| Ekar 13s, 9–42T         |  390 g | Complete thirteen-sprocket cassette                                      |
| Ekar 13s, 10–44T        |  415 g | Original 2022 thirteen-sprocket reference                                |
| Ekar C13                |  242 g | 117 links with C-Link; separate 118-link/pin reference retained in notes |
| Pro-Tech cups           |   50 g | Manufacturer cup-set reference; bearings remain on the crank arms        |

The 2025–2026 Shimano specification handbook is version **3.5, dated 15 April 2026**: PDF pages **193–196** cover the controls, **214–215** the CUES derailleurs, **229/231** the cranks, **236–237** the cassettes and **277** the chains. Blank selected weight cells stay null; nearby models' figures are not substituted. The existing CN-HG701-11, CN-HG40 and bottom-bracket weights are unchanged when their memberships expand.

The [Ekar GT control page](https://www.campagnolo.com/gb-en/ekar-gt-ergopower-control-levers/CCLEKAR1X13SGT.html) explicitly separates **230 g right / 170 g left without calipers or hydraulic tubes** from **420 g right / 340 g left with hydraulic systems and calipers**. Only the matching lever-only sides are summed, using the existing calculated-pair fields. Original Ekar's dated 420 g catalogue-set reference is retained independently; the GT calculation does not revise it.

The two crank models have different hardware: Ekar uses a **123 mm BCD / 145.5 mm Q-factor**, while GT uses **104 mm / 151 mm**. Their available ring combinations stay options on one record per model. Both actual 172.5 mm references are accepted under the [weight guidelines](weights-guidelines.md#cranksets); no estimate at 170 mm is made. Crank-mounted bearings remain with the cranks, and the separate Pro-Tech cup assembly is recorded independently. The manufacturer's 50 g cup figure does not identify a particular shell standard; that uncertainty remains explicit.

## Shared identities and unresolved details

The pre-existing RD-U2000 and FC-U2000-1 / FC-U2001-1 records now also belong to flat-bar ESSA. Their descriptive names no longer restrict them to drop bars. CN-HG40, CN-HG701-11, BB-UN101 and four existing external/press-fit bottom brackets gain only explicitly documented memberships. FC-U6000-1 is one shared crank record because the U4000 line-up lists it as an alternative too.

The manufacturer's named C13 chain and the same Pro-Tech cup product are linked across Ekar and GT. Original Ekar and GT derailleurs, controls and crank models retain separate identities and weights. Where reviewed sources give only the manufacturer's public product-family designation, that actual designation is retained in `model_number`; numeric retail assembly codes are not invented from shop IDs or spare-part numbers.

FC-U6000-1's **96 mm BCD for 30/32T** and **110 mm for 40/42T** are alternative configurations, not concentric bolt circles on one ring. Its 165 mm arm option is restricted to the documented 55 mm chainline. FC-U4000-1 is riveted and has no fabricated zero BCD. Those conditional references remain in existing configuration fields.

Every new rear derailleur has all four required sourced-or-null limits. Campagnolo's unspecified total capacities and front differences remain null, and no Shimano SS/GS cage codes are assigned to those manufacturer-described medium cages. The 10–44T Ekar cassette's intermediate tooth sequence remains omitted: the original [2024 spare-parts illustration, PDF page 28](https://www.campagnolo-sirer.cz/img/cms/Katalogy_nahradnich_dilu/Katalog%20nahradnich%20dilu%20Campagnolo%202024.pdf#page=28), preserved by its distributor, differs from the 2022 catalogue. Its explicitly dated 2022 range/weight reference is retained.

The Ekar caliper is listed in the manufacturer's range, but this batch does not add a partly specified caliper record or promote its 110 g front / 95 g rear figures without the required mounting-hardware qualification. GT cassette inventory and CUES double-chainring branches remain follow-up work.

Catalogue validation, existing unit tests and documentation checks cover the additions. A clean committed build and generated HTML/API/search/comparison/sitemap audit check all six ranges, shared identities, exact weight configurations and Git-derived modification dates. Browser tests remain focused on functionality. Website deployment stays manual.
