# Shimano road caliper inventory and specifications

Reviewed on **2 December 2026** against original manufacturer specification tables, line-up charts and dealer manuals. This batch adds **ten missing caliper models with qualified manufacturer weights**, fills **109 specification gaps across ten existing models**, and adds **BR-R8000's documented Ultegra R8050 membership**.

Existing canonical IDs, URLs, aliases, known specifications, primary technical documents, weights and nested front/rear weight references are preserved. Existing memberships are retained; BR-R8000 gains one additional sourced group reference. No pair is split and no weight is calculated.

## Added models and weights

Each weight describes the complete factory caliper or explicitly published pair with **standard R55C4 pads and mounting bolts**. The sources do not identify a reference bolt/nut length. Options listed elsewhere in the tables do not select a weighed hardware variant.

| New model                                                  |  Weight | Basis and mounting reference | Primary manufacturer table                                                                                             |
| ---------------------------------------------------------- | ------: | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| [BR-R9100](../data/components/shimano-br-r9100.json)       |   327 g | Complete front/rear pair     | [2022, PDF p. 156](https://productinfo.shimano.com/pdfs/product/archive/2022-2023_Specifications_v035_en.pdf#page=156) |
| [BR-R9110-F](../data/components/shimano-br-r9110-f.json)   |   150 g | Front; front fork            | [2022, PDF p. 156](https://productinfo.shimano.com/pdfs/product/archive/2022-2023_Specifications_v035_en.pdf#page=156) |
| [BR-R9110-R](../data/components/shimano-br-r9110-r.json)   |   139 g | Rear; under bottom bracket   | [2022, PDF p. 156](https://productinfo.shimano.com/pdfs/product/archive/2022-2023_Specifications_v035_en.pdf#page=156) |
| [BR-R9110-RS](../data/components/shimano-br-r9110-rs.json) |   148 g | Rear; seatstay               | [2022, PDF p. 157](https://productinfo.shimano.com/pdfs/product/archive/2022-2023_Specifications_v035_en.pdf#page=157) |
| [BR-R8010-F](../data/components/shimano-br-r8010-f.json)   |   174 g | Front; front fork            | [2022, PDF p. 158](https://productinfo.shimano.com/pdfs/product/archive/2022-2023_Specifications_v035_en.pdf#page=158) |
| [BR-R8010-R](../data/components/shimano-br-r8010-r.json)   |   160 g | Rear; under bottom bracket   | [2022, PDF p. 158](https://productinfo.shimano.com/pdfs/product/archive/2022-2023_Specifications_v035_en.pdf#page=158) |
| [BR-R8010-RS](../data/components/shimano-br-r8010-rs.json) |   172 g | Rear; seatstay               | [2022, PDF p. 158](https://productinfo.shimano.com/pdfs/product/archive/2022-2023_Specifications_v035_en.pdf#page=158) |
| [BR-6810-F](../data/components/shimano-br-6810-f.json)     |   173 g | Front; front fork            | [2022, PDF p. 158](https://productinfo.shimano.com/pdfs/product/archive/2022-2023_Specifications_v035_en.pdf#page=158) |
| [BR-6810-R](../data/components/shimano-br-6810-r.json)     | 167.7 g | Rear; under bottom bracket   | [2017, PDF p. 151](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=151) |
| [BR-6810-RS](../data/components/shimano-br-6810-rs.json)   |   168 g | Rear; seatstay               | [2022, PDF p. 158](https://productinfo.shimano.com/pdfs/product/archive/2022-2023_Specifications_v035_en.pdf#page=158) |

**BR-R9100** remains one record with an explicitly published pair weight. Direct-mount **-F, -R and -RS** codes are actual distinct manufacturer model identifiers and retain their own records; they are not invented suffixes dividing one standard caliper model. Front-fork, under-bottom-bracket and rear-seatstay assemblies are identified independently in the line-up charts and installation manuals.

### Publication editions

The selected **2022–2023 BR-R9100 reference is 327 g per pair**. The [2021 specification table, PDF/printed page 300](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=300) and [2021 product description, page 129](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=129) instead list **326 g per pair**. Both dated manufacturer references are retained in the record and its weight description. The 327 g figure is the selected handbook average, not a new measurement, an average of the two publications or a claimed hardware revision.

The other Dura-Ace and R8000 direct-mount weights agree between the reviewed 2021 and 2022–2023 tables. The **BR-6810-R 167.7 g** reference comes from its exact column in the [2017–2018 handbook, PDF page 151 / printed page 148](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=151); no weight is transferred from BR-6810-F or BR-6810-RS. The decimal precision is the manufacturer's published figure.

## Groupset membership and positions

| Models                    | Explicitly documented families          | Original manufacturer line-up charts                                                                                                                                                                                                   |
| ------------------------- | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| BR-R9100, BR-R9110-F/R/RS | Mechanical Dura-Ace R9100 and Di2 R9150 | [2017–2018 PDF p. 67](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Line-up_chart_v024_en.pdf#page=67), [PDF p. 69](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Line-up_chart_v024_en.pdf#page=69) |
| BR-R8010-F/R/RS           | Mechanical Ultegra R8000 and Di2 R8050  | [2017–2018 PDF p. 73](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Line-up_chart_v024_en.pdf#page=73), [PDF p. 75](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Line-up_chart_v024_en.pdf#page=75) |
| BR-6810-F/R/RS            | Mechanical Ultegra 6800 and Di2 6870    | [2016–2017 PDF p. 53](https://productinfo.shimano.com/pdfs/product/archive/2016-2017_Line-up_chart_v017_en.pdf#page=53), [PDF p. 54](https://productinfo.shimano.com/pdfs/product/archive/2016-2017_Line-up_chart_v017_en.pdf#page=54) |

The [R8050 chart](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Line-up_chart_v024_en.pdf#page=75) also explicitly lists the existing **BR-R8000** standard caliper. Its canonical record gains the R8050 membership; its separate **182 g front / 178 g rear** references and reserved aliases remain unchanged. No duplicate BR-R8000 entry or combined weight is created.

[DM-RACBR01-03, pages 6–7 and 21–23](https://si.shimano.com/en/pdfs/dm/RACBR01/DM-RACBR01-03-ENG.pdf#page=6) confirms the exact newer front/rear assemblies, dedicated pad holders and mounting hardware. [DM-BR0003-09, pages 5–6 and installation section](https://si.shimano.com/en/pdfs/dm/BR0003/DM-BR0003-09-ENG.pdf#page=5) covers the older direct-mount assemblies. Under-bottom-bracket **BR-R9110-R, BR-R8010-R and BR-6810-R** require the separate **SM-CB90** for cable adjustment and quick release. That accessory is outside the caliper reference; its mass is not added or subtracted.

## Existing specification gaps filled

The ten existing records gain their manufacturer lever-system class, nominal tyre-size reference, qualified rim-width range, optional pads, cartridge-holder availability, tyre-guide bumpers, caliper quick-release lever, shoe-angle adjustment and spring-tension adjustment. Seven standard pair records also gain front pivot-nut length options and the rear pivot-nut reference. These hardware options do not change an existing weighed configuration.

| Existing model                                             | Tyre-size reference | Standard-pad rim range (mm) | Manufacturer table                                                                                                                 |
| ---------------------------------------------------------- | ------------------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| [BR-R8000](../data/components/shimano-br-r8000.json)       | 28C                 | 20.8–28                     | [2021, PDF p. 300](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=300) |
| [BR-6800](../data/components/shimano-br-6800.json)         | 25C                 | 19–26                       | [2021, PDF p. 300](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=300) |
| [BR-R7000](../data/components/shimano-br-r7000.json)       | 28C                 | 20.8–28                     | [2021, PDF p. 300](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=300) |
| [BR-R7010-F](../data/components/shimano-br-r7010-f.json)   | 28C                 | 20.8–28                     | [2021, PDF p. 300](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=300) |
| [BR-R7010-R](../data/components/shimano-br-r7010-r.json)   | 28C                 | 20.8–28                     | [2021, PDF p. 300](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=300) |
| [BR-R7010-RS](../data/components/shimano-br-r7010-rs.json) | 28C                 | 20.8–28                     | [2021, PDF p. 301](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=301) |
| [BR-4700](../data/components/shimano-br-4700.json)         | 28C                 | 19–26                       | [2021, PDF p. 301](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=301) |
| [BR-R3000](../data/components/shimano-br-r3000.json)       | 28 mm               | 19–28                       | [2021, PDF p. 301](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=301) |
| [BR-R2000](../data/components/shimano-br-r2000.json)       | 28 mm               | 19–26                       | [2021, PDF p. 301](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=301) |
| [BR-5800](../data/components/shimano-br-5800.json)         | 28C                 | 19–26                       | [2017, PDF p. 151](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=151)             |

### Conditional rim limits

For **BR-6800, BR-6810-F/R/RS and BR-5800**, the reviewed footnotes distinguish **19–26 mm with the standard pad configuration** from **19–28 mm with R55C4-A Carbon pads**. The records keep these as separate fields plus a qualification note. The starred 28 mm header is not published as an unconditional standard-pad maximum. BR-6800 also retains its own **25C** tyre reference; the direct-mount BR-6810 models have **28C** references.

Rim-width values retain the source's generic rim-width wording; no internal/external measurement convention is inferred. Tyre-size strings such as **28C** are nominal manufacturer references, not measured clearance on every frame, rim and inflated tyre. These tables do not establish complete bicycle or lever compatibility beyond their explicitly named system class.

### Caliper controls and hardware

A quick-release lever on the caliper is recorded separately from the function of a required external inline adjuster. Under-bottom-bracket variants do not acquire a fictitious caliper lever. Dedicated shoe holders and pad options follow the exact model columns; no generic cross-model pad substitution is inferred. Mounting-nut choices remain available options, without selecting one as the weight reference.

## Remaining gaps

Earlier Dura-Ace/105 direct-mount generations, other manufacturers and remaining caliper variants still need their own source review. Unknown existing weights remain unknown. Pair references do not supply individual front/rear weights; distinct manufacturer model codes do not establish that the assemblies can be interchanged.

See the [caliper contract and consolidation notes](brake-calipers.md), [weight guidelines](weights-guidelines.md#brake-calipers) and [catalogue guide](catalogue.md).
