# microSHIFT front-derailleur source review

Reviewed on **1 December 2026** against the original manufacturer catalogue pages. This batch fills **69 specification gaps across 36 existing records**: 36 maximum front chainring differences, 30 chainstay-angle ranges and three Sword dimensions. It also adds **three separately identified direct-mount front derailleurs with manufacturer-listed weights**.

Existing IDs, memberships, primary technical documents, weight configurations and legacy capacity fields are preserved. The canonical maximum-difference field now makes the verified capacities available under the same label in component pages and comparisons. Capacity is taken from the manufacturer's explicit front-derailleur capacity row, never calculated from a listed crankset combination.

## Original 2016–2017 catalogue

The [road technical table, printed page 22 / PDF page 23](https://microshift.com/wp-content/uploads/2021/03/microSHIFT-catalogue-2017.pdf#page=23) names both band and braze-on variants in each column. These capacity and angle entries therefore apply to both named mounts; weights marked `(F)` or `(B)` remain specific to that mount.

| Models, both B and F variants    | Maximum front difference | Chainstay angle |
| -------------------------------- | -----------------------: | --------------- |
| FD-R68, FD-R58, FD-R552, FD-R712 |                      16T | 61–66°          |
| FD-R732                          |                      22T | 63–66°          |
| FD-R730                          |                      20T | 63–66°          |
| FD-R352, FD-R252                 |                      16T | 61–66°          |
| FD-R353, FD-R253                 |                      20T | 63–66°          |

The [MTB/trekking technical table, printed page 25 / PDF page 26](https://microshift.com/wp-content/uploads/2021/03/microSHIFT-catalogue-2017.pdf#page=26) provides separate columns for direct and band mounting. Its chainstay-angle row gives **66–69°** for the models below. Existing FD-M852D/FD-M853D angle references are retained.

| Model              | Mount                           | Maximum front difference |
| ------------------ | ------------------------------- | -----------------------: |
| FD-M853D, FD-M853B | Direct / band, separate columns |                      18T |
| FD-M852D, FD-M852B | Direct / band, separate columns |                      14T |
| FD-M613D, FD-M613B | Direct / band, separate columns |                      18T |
| FD-M612D, FD-M612B | Direct / band, separate columns |                      14T |
| FD-M43             | Band                            |                      22T |
| FD-M22             | Band                            |                      20T |
| FD-M20             | Band                            |                      18T |

### Added direct-mount assemblies

| New model                                               | Groupset | Front/rear speeds | Weight | Evidence                                                                                                                                                                                                                  |
| ------------------------------------------------------- | -------- | ----------------- | -----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [FD-M462D](../data/components/microshift-fd-m462d.json) | Marvo LT | 2×9               |  140 g | [Printed page 20 / PDF page 21](https://microshift.com/wp-content/uploads/2021/03/microSHIFT-catalogue-2017.pdf#page=21): explicitly named direct-mount option and separate illustrated 140 g assembly                    |
| [FD-M612D](../data/components/microshift-fd-m612d.json) | XLE 10   | 2×10              |  142 g | [Printed page 19 / PDF page 20](https://microshift.com/wp-content/uploads/2021/03/microSHIFT-catalogue-2017.pdf#page=20): named direct option and illustrated 142 g assembly; technical table independently repeats 142 g |
| [FD-M613D](../data/components/microshift-fd-m613d.json) | XLE 10   | 3×10              |  144 g | Printed page 19 names the direct option; [printed page 25 / PDF page 26](https://microshift.com/wp-content/uploads/2021/03/microSHIFT-catalogue-2017.pdf#page=26) gives the exact direct-mount column and 144 g           |

The XLE direct variants have their own **48.8 mm double / 50 mm triple chainlines**, **44T double / 42T triple top-chainring limits**, and **dual-pull or top-pull** references. Their band equivalents remain separate records with their existing weights. Direct-mount models do not receive fictitious clamp diameters.

## Later manufacturer catalogues

| Models                 | Maximum front difference | Reviewed source                                                                                                                                                                                     |
| ---------------------- | -----------------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FD-M622-D, FD-M622-B   |                      10T | [2021 catalogue, printed pp. 15–16 / PDF spread 10](https://www.microshift.com/wp-content/uploads/2021/04/microSHIFT_Catalog_2021-20210401.pdf#page=10), exact model columns                        |
| FD-M622G-B             |                      12T | Same spread, separate trekking front-derailleur table                                                                                                                                               |
| FD-T492B               |                      16T | [2025 catalogue, printed pp. 9–10 / PDF spread 7](https://www.microshift.com/wp-content/uploads/2024/09/Microshift-2025-Catalog-20240911.pdf#page=7), explicit capacity in the front-derailleur row |
| FD-G7020-F             |                      17T | [2025 catalogue, printed pp. 29–30 / PDF spread 17](https://www.microshift.com/wp-content/uploads/2024/09/Microshift-2025-Catalog-20240911.pdf#page=17), exact Sword braze-on row                   |
| FD-G7920-F, FD-G7920-B |                      17T | [2025 catalogue, printed pp. 33–34 / PDF spread 19](https://www.microshift.com/wp-content/uploads/2024/09/Microshift-2025-Catalog-20240911.pdf#page=19), separate Sword Black mounting rows         |

The Sword braze-on record additionally gains **47 mm chainline**, **46–52T large-chainring limits** and **61–66° chainstay angle**. The Sword Black records already have those chainline/chainring values and gain their missing angle ranges. No band weight is transferred to a braze-on record, or vice versa. Existing unresolved weight conflicts remain unchanged.

## Remaining unknowns

Of the **41 microSHIFT front-derailleur records** after these additions, **38** have a sourced maximum front difference. **FD-M462B, FD-M462D and FD-M30** retain explicit null limits: their illustrated configurations do not establish manufacturer capacity. In particular, subtracting 22T from FD-M30's listed 42/32/22T combination would not establish its maximum capacity.

Other mounting variants and later catalogue editions still need review. Listed capacities, chainlines and angles are source references, not a claim that every individual maximum can be combined or that arbitrary cross-brand combinations are compatible. See the [catalogue contract](catalogue.md#front-derailleur-chainring-difference) and [front-derailleur weight guidelines](weights-guidelines.md#front-derailleurs).
