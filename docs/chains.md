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

## Validation

Catalogue schema and API tests reject known chain weights with missing, null, non-integer or non-positive reference counts/speeds. Browser checks cover groupset navigation, shared identities, filtering, source-qualified comparisons and reading chain pages without JavaScript on desktop and mobile. Chain pages inherit the existing Git-derived modification dates and sitemap entries, and curated API reads remain static assets. Deployment remains manual.
