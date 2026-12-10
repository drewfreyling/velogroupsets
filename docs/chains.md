# Chains

Reviewed on **7 December 2026**. `chain` is an additive component type with the UI label **Chains**, ordered after cassettes in the [type schema](../data/schemas/component-type.schema.json). Groupset navigation, catalogue and comparison filters, static pages, search and the generated v1 API/OpenAPI specification use that shared taxonomy. Existing component IDs, types and API paths are preserved.

## Weight reference

Known chain weights require positive integer `specifications.link_count` and `rear_speeds`. The link count identifies the weighed reference, not every supplied length. Unknown weights remain null; unknown link counts and speeds may be omitted or null. Descriptions retain the actual model, reference length, speeds and any established connector inclusion. Do not scale weights or infer the weight of a joining link. See the [weight guidelines](weights-guidelines.md#chains).

## Initial records and sources

Nine chains cover twelve existing Shimano and SRAM groupsets. These are sourced starter inventories; other groupsets and manufacturers still need chain records. A missing entry does not establish that a chain was never offered. Compatibility alone is not evidence of groupset membership, and cross-manufacturer compatibility is not stored as membership.

| Model | Speeds | Weight at 114 links | Documented groupsets |
| --- | ---: | ---: | --- |
| CN-M9100 | 12 | 242 g | XTR M9100 |
| CN-M8100 | 12 | 252 g | Deore XT M8100 |
| CN-M7100 | 12 | 252 g | SLX M7100 |
| CN-M6100 | 12 | 252 g | Deore M6100 |
| CN-HG901-11 | 11 | 247 g | Dura-Ace R9100, XTR M9000 |
| CN-HG701-11 | 11 | 257 g | Ultegra R8000, Deore XT M8000 |
| CN-HG601-11 | 11 | 257 g | 105 R7000, Deore M5100 |
| CN-EAGL-XX1-A1 | 12 | 239 g | SRAM XX1 Eagle |
| CN-EAGL-GX-A1 | 12 | 244 g | SRAM GX Eagle |

Shimano's [2025–2026 specifications v3.5, dated 15 April 2026, PDF page 277 / printed 274](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=277) explicitly bases every listed weight on 114 links. The [2021 Original Parts catalogue, PDF page 4](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_ORIGINAL_PARTS_Catalog.pdf#page=4) associates the four twelve-speed chains with their exact series. Its blank CN-M6100 weight is not used; the newer specification table supplies 252 g.

The [2021 Trade Sales Support Manual](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf) lists the eleven-speed chains in their groupset lineups: PDF page 29 for XTR M9000-series and Deore XT M8000-series Di2, page 34 for Deore M5100, page 129 for Dura-Ace R9100, page 138 for Ultegra R8000 and page 142 for 105 R7000. These memberships share one record for each chain rather than duplicating it by discipline or shifting system.

The official SRAM [XX1 Eagle](https://www.sram.com/en/sram/models/cn-eagl-xx1-a1) and [GX Eagle](https://www.sram.com/en/sram/models/cn-eagl-gx-a1) specifications distinguish **114-link weight references** from **126-link supplied lengths**. The weights and descriptions retain that distinction. Neither SRAM's weight rows nor the cited Shimano weight table explicitly establish whether the joining link is included; that inclusion stays unspecified.

## 11 December Shimano coverage follow-up

Six missing Shimano chain models are added using the existing chain record format. There are now **15 chain records**, including **13 Shimano models**. No field, type, schema, application or API contract is introduced or changed. All six references use **114 links**; all previous component records are unchanged.

| Model | Speeds | Manufacturer reference weight | Documented groupsets |
| --- | ---: | ---: | --- |
| [CN-6701](../data/components/shimano-cn-6701.json) | 10 | 267 g | Ultegra 6700, double |
| [CN-6600](../data/components/shimano-cn-6600.json) | 10 | 273 g | Ultegra 6600; Ultegra 6700 triple |
| [CN-HG93](../data/components/shimano-cn-hg93.json) | 9 | 299 g | Deore XT M770; Saint M800 |
| [CN-HG53](../data/components/shimano-cn-hg53.json) | 9 | 299 g | Sora 3400; Deore M530 |
| [CN-HG95](../data/components/shimano-cn-hg95.json) | 10 | 273 g | Saint M820; Zee M640 |
| [CN-HG54](../data/components/shimano-cn-hg54.json) | 10 | 273 g | Deore M4100 |

The shared [2025–2026 manufacturer specification table, PDF p. 277 / printed p. 274](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=277) supplies every weight and explicitly labels the reference **114 links**. The model columns and weight row were visually checked. It identifies CN-6701 as the double ten-speed reference and CN-6600 as the triple ten-speed reference. Joining-link inclusion is unspecified; no connector mass is assumed or subtracted.

Membership is sourced separately from exact manufacturer component pages and lineups:

- [2008 trade manual, PDF p. 69](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=69): Saint M800/M805/M806 and CN-HG93; [p. 73](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=73): Deore XT M770 and CN-HG93.
- The same [2008 manual, p. 87](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=87) lists CN-HG53 and CN-HG73 separately with Deore M530; [p. 143](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=143) lists CN-HG53 with Sora 3400. CN-HG73 is not treated as the same model.
- The [2008 Ultegra page, p. 135](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=135), identifies CN-6600 in the 6600/6603 offering. The [2012 Ultegra page, p. 135](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2012_Shimano_Trade-Sales_Manual.pdf#page=135), explicitly assigns CN-6701 to FC-6700/6750 doubles and CN-6600 to FC-6703 triples.
- [2021 trade manual, p. 34](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=34): CN-HG54 with the Deore ten-speed M4100 offering; [p. 45](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=45): CN-HG95 with Saint M820; [p. 49](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=49): CN-HG95 with Zee M640.

These are ten manufacturer-documented memberships across nine existing groupsets. Compatibility charts alone are not used as membership evidence. Shared chains retain one identity across their documented groupsets.

The weight descriptions distinguish the selected modern reference from historical cataloguing. CN-HG93's 2025–2026 reference has SIL-TEC pin-link plates; its 2008 membership does not establish that every period version had that finish or mass. The 2008 CN-6600 figure is **280 g at 116 links**, while the selected newer reference is **273 g at 114 links**. These are different length references, not a conflict for an identical configuration; no proportional conversion is performed. The 2012 CN-6701 figure is explicitly **267 g at 114 links**, corroborating the selected reference.

A field audit checks that every new record uses exactly the same top-level keys and two specification keys as the existing CN-HG601-11 record. Existing records and all schemas remain unchanged. Catalogue validation, the catalogue/API tests, generated pages, source-qualified comparisons, desktop/mobile chain browsing and the production read-only suite verify delivery. Modification dates and sitemap entries remain Git-derived; deployment remains manual.

## Validation

Catalogue schema and API tests reject known chain weights with missing, null, non-integer or non-positive reference counts/speeds. Browser checks cover groupset navigation, shared identities, filtering, source-qualified comparisons and reading chain pages without JavaScript on desktop and mobile. Chain pages inherit the existing Git-derived modification dates and sitemap entries, and curated API reads remain static assets. Deployment remains manual.
