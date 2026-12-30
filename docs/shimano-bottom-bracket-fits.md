# Shimano bottom-bracket fit specifications

Reviewed on 2 December 2026. This review adds 63 specification fields across 21 existing bottom-bracket records, using Shimano's original specification tables and exploded views. It fills mounting, shell-width, material, thread and spindle-option gaps; it does not change any existing weight, weight configuration, primary technical document or groupset membership.

## Manufacturer sources

- [2025–2026 specifications, PDF page 61 / printed page 58](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=61): exact MTB bottom-bracket suffixes, mounting types, shell widths, adapter and spacer materials, and adapter finishes.
- [2025–2026 specifications, PDF page 171 / printed page 168](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=171): road threaded and press-fit models, shell widths, adapter materials and finishes.
- [2021 Trade Sales Support Manual, page 263](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=263): SM-BB52 threaded shell widths.
- [2021 manual, page 310](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=310): hollow Octalink spindle construction and the supported BB-7700, BB-7710 and BB-5500 spindle/shell/thread combinations.
- [FC-R8000 exploded view, page 1](https://si.shimano.com/en/pdfs/ev/FC-R8000-4256/EV-FC-R8000-4256B.pdf): SM-BBR60 English and Italian threaded cup options.
- [FC-R3000 exploded view, page 1](https://si.shimano.com/en/pdfs/ev/FC-R3000-3992/EV-FC-R3000-3992B.pdf): separately identified BB-RS500 and BB-RS501 English and Italian threaded cup options.

The 2025–2026 handbook is version 3.5, dated 15 April 2026. Model suffixes follow the actual table columns, rather than the abbreviated family headers used in some earlier editions.

## Fit information added

| Models                       | Verified information                                                                                            |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------- |
| SM-BB93                      | 68/73 mm threaded shells; aluminum adapters and spacers; anodized adapters                                      |
| SM-BB94-41A                  | 89.5/92 mm press-fit shells; resin adapters and spacers                                                         |
| SM-BB80                      | 68/73/83 mm threaded shell options; aluminum anodized adapters and resin spacers                                |
| SM-BB71-41A, SM-BB71-41C     | Resin adapters and spacers; existing 89.5/92 mm and 104.5/107 mm shell options retained respectively            |
| BB-MT801                     | Aluminum adapters and spacers; anodized adapters; existing 68/73 mm options retained                            |
| BB-MT800                     | 68/73 mm threaded shells; aluminum adapters and spacers; anodized adapters                                      |
| BB-MT800-PA                  | 89.5/92 mm press-fit shells; resin adapters and spacers                                                         |
| BB-MT800-PC                  | Resin adapters and spacers; existing 104.5/107 mm shell options retained                                        |
| BB-MT500-PA                  | 89.5/92 mm press-fit shells; resin adapters and spacers                                                         |
| SM-BB52                      | 68/73 mm threaded shells                                                                                        |
| BB-R9100, SM-BBR60, BB-RS501 | Explicit threaded external-cup mounting, 68/70 mm shell options, aluminum anodized adapters                     |
| BB-RS500                     | 68/70 mm shell options; aluminum anodized adapters                                                              |
| SM-BB92-41B, SM-BB72-41B     | 86.5 mm press-fit shells; resin adapters                                                                        |
| BB-RS500-PB                  | Resin adapters; existing 86.5 mm shell width retained                                                           |
| SM-BBR60, BB-RS500, BB-RS501 | English B.C.1.37 in × 24T and Italian M36 × 24T cup options, each explicitly named in its drawing               |
| BB-7700                      | Hollow Octalink spindle; 109.5 mm spindle with 68 mm BC1.37 or 70 mm M36 shell                                  |
| BB-7710                      | Hollow spindle; existing 109.5 mm spindle / 68 mm BC1.37 track reference retained                               |
| BB-5500                      | Hollow spindle; 109.5 mm double and 118.5 mm triple options, each listed with 68 mm BC1.37 and 70 mm M36 shells |

`available_shell_widths_mm` and `available_spindle_lengths_mm` describe documented model options. Existing singular dimensions continue to identify their original reference configuration. `available_spindle_shell_configurations` preserves the supported combinations and double/triple applications; the separate lists do not imply that arbitrary combinations are valid. The Octalink table's BC1.37 and M36 codes are retained without adding a thread pitch from a different model's drawing.

## Weight and coverage limits

Shell options do not select a new weighed configuration. SM-BB80's existing 95 g reference remains the 68/73 mm version; the handbook separately lists 96 g for the 83 mm version. BB-5500 retains its existing 250 g double/68 mm reference and does not inherit a triple weight or a newly assumed weighed spindle length.

The [25 December weight-edition review](shimano-bottom-bracket-weight-editions.md) now selects the handbook dated 15 April 2026: BB-MT800 83 g, BB-MT800-PA 69 g and SM-BB72-41B 69 g. Their older 82.1 g, 68.2 g and 63 g figures remain in the descriptions with publication dates and citations, following the newest-dated-manufacturer rule. This earlier fit review's dimensions and materials are retained. SM-BB52 and BB-MT500-PA remain without sourced weights.

No press-fit bore diameter is inferred from a model suffix. No new groupset membership is inferred from crank compatibility or a bottom bracket appearing in a shared specification table. In particular, SM-BB71-41B appears in the road table but is not added to an arbitrarily chosen groupset. The existing record identities, URLs and community references are preserved.
