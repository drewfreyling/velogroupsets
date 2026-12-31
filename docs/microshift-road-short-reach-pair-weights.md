# microSHIFT short-reach road pairs and SL-R859 — 20 December 2026

The original [2026 manufacturer catalogue](https://www.microshift.com/wp-content/uploads/2026/11/2026_-Microshift_Catalog_261105.pdf), retrieved on 18 December, places R9 on **PDF spread 27 / printed pages 49–50** and R8 on **PDF spread 28 / printed pages 51–52**. Visual review of those exact model rows establishes five missing weighted configurations using existing fields and schemas.

## Short-reach double and triple controls

The left-hand tables on printed pages 49 and 51 separately list short-reach right controls at **230 g**, short-reach double left controls at **226 g** and short-reach triple left controls at **226 g**.

| Range and configuration | Exact short-reach left/right models                                                         | Calculated pair weight |
| ----------------------- | ------------------------------------------------------------------------------------------- | ---------------------: |
| R8, 2×8                 | [SB-R482(S)-L-BK / SB-R480(S)-R-BK](../data/components/microshift-sb-r482-short-reach.json) |      226 + 230 = 456 g |
| R8, 3×8                 | [SB-R483(S)-L-BK / SB-R480(S)-R-BK](../data/components/microshift-sb-r483-short-reach.json) |      226 + 230 = 456 g |
| R9, 2×9                 | [SB-R492(S)-L-BK / SB-R490(S)-R-BK](../data/components/microshift-sb-r492-short-reach.json) |      226 + 230 = 456 g |
| R9, 3×9                 | [SB-R493(S)-L-BK / SB-R490(S)-R-BK](../data/components/microshift-sb-r493-short-reach.json) |      226 + 230 = 456 g |

Each reference includes both complete shift/brake lever units. It follows the [manufacturer-side calculation rule](weights-guidelines.md#shifters), retaining both exact side codes, individual weights, addition method, pair basis, reach version and actual front/rear speed counts. The triple left unit uses its own R483/R493 code with the R480/R490 right unit. No short-reach side is mixed with a standard-reach side, and the lighter brake-only left lever from the separate 1× combinations is not substituted.

All four configurations are explicitly listed within their named manufacturer range. Membership is sourced from the R8/R9 inventory rather than inferred from Shimano compatibility. Cable and housing inclusion remains unspecified; no numerical reach dimension is invented.

## SL-R859 complete flat-bar pair

Printed page 49 explicitly describes **SL-R859** as **Xpress Plus Shifters 2×9 Speed**, with a **225 g** per-model figure. The plural set description and front/rear configuration establish the complete left/right pair under the current catalogue-set rule. The figure is used directly without doubling or splitting it. Cable and housing inclusion is unspecified.

The adjacent SL-R769-2/3 entries have their own codes, indicator descriptions and 282 g figures. Neither those specifications nor the SL-R861 eleven-speed details are transferred to SL-R859.

## Preservation and verification

All five records are new configurations. The older standard-reach SB-R482/SB-R483 and SB-R492/SB-R493 pair identities, weights, descriptions and sources remain unchanged, as do the previously added 1× pairs and existing flat-bar sets. No source-edition weight is silently substituted across reach versions or differently coded assemblies.

Checks verify unique identities/configurations, both 226 + 230 calculations, the direct 225 g pair reference, reuse of existing property names and byte-for-byte preservation of all prior catalogue files and schemas. Catalogue validation, Python tests and generated API/search/page/sitemap checks cover the data; existing CI browser suites cover functionality. No schemas, application code or per-model Playwright assertions are added. Deployment remains manual.
