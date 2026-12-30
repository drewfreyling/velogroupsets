# Shimano Octalink fitting follow-up

Reviewed on **24 December 2026** against original Shimano service sheets, factory exploded views and dealer tables. This follow-up fills **39 previously absent specification entries across five existing bottom-bracket records**, using established fields and unchanged schemas. Existing weights, reference descriptions, identities and groupset memberships remain unchanged.

| Model                                                  | Entries filled | Existing weight, unchanged |
| ------------------------------------------------------ | -------------: | -------------------------: |
| [BB-M950](../data/components/shimano-bb-m950.json)     |             10 |                      185 g |
| [BB-M952](../data/components/shimano-bb-m952.json)     |              8 |                      213 g |
| [BB-ES70](../data/components/shimano-bb-es70.json)     |              8 |                      255 g |
| [BB-ES70-E](../data/components/shimano-bb-es70-e.json) |              6 |                      255 g |
| [BB-7710](../data/components/shimano-bb-7710.json)     |              7 |                      244 g |

## XTR construction and conditional fitting

The [2000 Trade Sales Support Manual, PDF page 22 / printed page 20](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2000_Shimano_Trade_Sales_Support_Manual.pdf#page=22) explicitly identifies hollow spindles and aluminum adapters for BB-M950, BB-M952, BB-ES70 and BB-ES70-E. These are construction properties, not evidence identifying the spindle or shell variant weighed for the table's model-average figures.

The [September 1997 BB-M950 SI-BB95C instructions](https://si.shimano.com/en/pdfs/si/BB95C/SI-BB95C-000-00-ENG.pdf) and [January 1999 BB-M952 SI-1TL0A instructions](https://si.shimano.com/en/pdfs/si/1TL0A/SI-1TL0A-000-00-ENG_FRA.pdf) each document six configurations with their matching FC-M950 or FC-M952 crankset:

| Spindle  | Shell     | Front derailleur        | Left spacer | Right spacer or bracket   |
| -------- | --------- | ----------------------- | ----------- | ------------------------- |
| 112.5 mm | 68 mm BSA | Band type               | 2.5 mm      | 2.5 mm spacer             |
| 112.5 mm | 73 mm BSA | Band type               | None        | None                      |
| 116 mm   | 68 mm BSA | Band type               | 3.5 mm      | 3.5 mm spacer             |
| 116 mm   | 73 mm BSA | Band type               | 1.0 mm      | 1.0 mm spacer             |
| 112.5 mm | 68 mm BSA | Matching E-type bracket | 2.5 mm      | 2.5 mm derailleur bracket |
| 116 mm   | 73 mm BSA | Matching E-type bracket | None        | 2.5 mm derailleur bracket |

The 112.5 mm references use a **47.5 mm chainline**; the 116 mm references use **50 mm**. Existing `available_spindle_shell_configurations` retains each mounting and spacer condition, and `spindle_chainline_configurations` records the options without selecting an actual weighed spindle or chainline.

The [BB-M950 factory view EV-1599B](https://si.shimano.com/en/pdfs/ev/BB-M950-1599/EV-BB-M950-1599B.pdf) names both needle bearings and 1/8-inch ball retainers. Its service sheet describes bearing-cone adjustment and **TL-UN96 plus TL-FC30** installation. The [BB-M952 EV-1807 drawing](https://si.shimano.com/en/pdfs/ev/BB-M952-1807/EV-BB-M952-1807.pdf) instead identifies a sealed cartridge and **TL-UN74-S**. The record does not inherit BB-M950's adjustable bearing construction or tools.

## Standard and E-type XT/LX assemblies

The [June 2000 SI-F650D front-drive instructions](https://si.shimano.com/en/pdfs/si/F650D/SI-F650D-000-00-ENG.pdf) explicitly separate the BB-ES70 and BB-ES70E columns. Standard BB-ES70 offers **113 mm / 47.5 mm chainline** and **118 mm / 50 mm chainline**, each with 68 or 73 mm BSA shells or a 70 mm Italian shell. The same sheet names FC-M751 and FC-M571 references and **TL-UN74-S** installation.

The E-type configuration is narrower: **113 mm with a 68 mm BSA shell** or **118 mm with a 73 mm BSA shell**, respectively using 47.5 mm and 50 mm chainlines. The E-type installation section specifies **TL-UN70 and TL-UN74-S**. Neither a 70 mm Italian E-type variant nor arbitrary spindle/shell combinations are added.

The [March 2001 EV-1889A factory view](https://si.shimano.com/en/pdfs/ev/BB-ES70-1889/EV-BB-ES70-1889A.pdf) explicitly names both BB-ES70 and BB-ES70-E, identifies the sealed cartridge, and distinguishes model-specific English adapters from the standard assembly's Italian adapter. Existing identities, E-type classification and 9 mm spline metadata remain unchanged; the XTR 5 mm interface is not copied to the XT/LX models.

## Track reference

The [September 2024 FC-7710 / BB-7710 SI-16S0A-001 instructions](https://si.shimano.com/en/pdfs/si/16S0A/SI-16S0A-001-ENG.pdf) explicitly pair FC-7710 with the 109.5 mm BB-7710 and a **42.5 mm chainline**, and specify **TL-UN74-S** installation. The [factory EV-1786B drawing](https://si.shimano.com/en/pdfs/ev/BB-7710-1786/EV-BB-7710-1786B.pdf) identifies cartridge construction. The [2022–2023 handbook, dated 16 December 2022, PDF page 182 / printed page 179](https://productinfo.shimano.com/pdfs/product/archive/2022-2023_Specifications_v035_en.pdf#page=182) confirms the **109.5 mm / 68 mm BSA** configuration and explicitly marks the BB-7710 column's **70 mm M36 row as unavailable**. It also identifies the left-hand adapter as **anodized aluminum**; both material fields retain that positional qualification.

The [2021 Original Parts catalogue, PDF spread 28 / printed page 52](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_ORIGINAL_PARTS_Catalog.pdf#page=28) likewise lists BB-7710 only under 68 mm BSA, including the separate EBB7710B09NS seal-ring reference. Its Italian rows belong to BB-7700, BB-ES300 and BB-5500. This corrects the existing BB-7710 availability lists from `[68, 70]` / `["BSA", "Italian"]` to `[68]` / `["BSA"]` and corrects that citation's earlier page/availability description. The selected 244 g, 109.5 mm, 68 mm BSA weight reference is unchanged.

## Verification

A baseline audit requires exactly 39 new specification entries and eight appended citations in these five records, with only the two BB-7710 availability corrections and one existing citation-title correction described above. Existing weights, descriptions, identities, memberships, primary documents and all other data files remain unchanged. No available configuration is assigned to an unidentified weighed reference, and no new field names, records or schemas are introduced.

Run the changed-file hook, catalogue validation, catalogue unit tests and documentation checks before committing. Verify the committed-history build's HTML, static API, search-index uniqueness, groupset links and UTC Git-derived sitemap dates. Existing browser tests remain focused on functionality.
