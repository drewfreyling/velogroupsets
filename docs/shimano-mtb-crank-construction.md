# Shimano MTB crank construction

Reviewed on **26 December 2026** against Shimano's **2025–2026 Specifications v3.5, dated 15 April 2026**. The exact model columns supply **108 missing specification entries across eighteen existing cranksets**, using six field names already present on catalogue cranksets.

| Models                                                                  | Manufacturer reference                                                                                                         | Construction and chainring material                                                                                                                                              |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FC-M9100-1, FC-M9100-2, FC-M9120-1, FC-M9120-B2                         | [PDF p. 48 / printed p. 45](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=48) | HOLLOWTECH II; aluminum single rings and aluminum outer/inner rings on the doubles.                                                                                              |
| FC-M8100-1, FC-M8100-2, FC-M8120-B2                                     | [PDF p. 49 / printed p. 46](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=49) | HOLLOWTECH II; the single ring has steel teeth, a CFRP body and an aluminum arm. Double models have aluminum outer and steel inner rings.                                        |
| FC-M8120-1, FC-M8130-1, FC-M7100-1, FC-M7100-2, FC-M7120-1, FC-M7120-B2 | [PDF p. 50 / printed p. 47](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=50) | HOLLOWTECH II; XT single rings have steel teeth, CFRP bodies and aluminum arms; SLX single rings use GFRP bodies instead. SLX doubles have aluminum outer and steel inner rings. |
| FC-M7130-1, FC-M6100-1                                                  | [PDF p. 51 / printed p. 48](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=51) | HOLLOWTECH II for FC-M7130-1; two-piece for FC-M6100-1. Both rings have steel teeth, GFRP bodies and aluminum arms.                                                              |
| FC-M5100-1, FC-M5100-2, FC-M5100-B2                                     | [PDF p. 53 / printed p. 50](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=53) | Two-piece construction; steel single rings and steel outer/inner rings on the doubles.                                                                                           |

## Fields filled

- `crankset_construction`: HOLLOWTECH II for the fourteen XTR/XT/SLX models; two-piece for the four Deore models, matching the separate manufacturer checkmarks.
- `crank_arm_material`: aluminum for all eighteen models.
- `crank_arm_finish`: anodized for XTR, XT, SLX and FC-M6100-1; painted for the three FC-M5100 models.
- `chainring_material`: retains the steel/aluminum and CFRP/GFRP distinctions above. An aluminum chainring arm is distinct from the separately documented aluminum crank arm.
- `compatible_bottom_brackets`: SM-BB93 / SM-BB94-41A for XTR; BB-MT801 / BB-MT800-PA for XT and SLX; BB-MT501 / BB-MT500-PA for Deore. These are handbook recommendations, not new groupset memberships or a claim that every option fits the same frame shell.
- `includes_chain_guard`: false, supported by each exact column's positive “Without chain/bash guard” checkmark.

The table's shell-width row covers threaded shells only. It is not copied into an unqualified list that could also be read as describing the recommended press-fit option.

Existing exact-page citations are reused. The published weight figures on these pages identify 170 mm references, while some existing catalogue records use separately sourced 175 mm configurations. This pass preserves every weight and its actual arm/ring configuration; it does not transfer a figure between lengths or infer missing Deore weights. The four Deore weights remain explicitly unknown. Existing BCD/direct-mount information, speeds, chainlines, Q-factors, component identities, memberships and schemas remain unchanged.

Validation includes the changed-file hook, catalogue/schema and relationship checks, catalogue unit tests, documentation links and the generated HTML/API/search/comparison output. It also checks Git-derived public dates and sitemap `lastmod` for the components and their parent groupsets.
