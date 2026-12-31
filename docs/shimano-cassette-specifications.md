# Shimano cassette gearing and construction

Reviewed on 2 December 2026. This review adds 218 specification fields across 31 existing cassette records and eleven gearing-specific cassette records with manufacturer-listed weights. All existing IDs, URLs, memberships, weights, weight descriptions and technical-document links are preserved.

## Manufacturer sources

Shimano's [2025–2026 specifications v3.5](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf), dated 15 April 2026, supplies the exact model columns and reference configurations:

| PDF page / printed page                                                                                         | Models reviewed                                                 |
| --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| [63 / 60](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=63)    | CS-M9101-12, CS-M8200-12, CS-M8100-12, CS-M7100-12, CS-M6100-12 |
| [64 / 61](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=64)    | CS-M8000, CS-M771-10, CS-HG50-10                                |
| [173 / 170](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=173) | CS-R9200-12, CS-R8101-12, CS-R8100-12, CS-R7101-12              |
| [174 / 171](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=174) | CS-R9100, CS-R8000, CS-R7000, CS-HG800-11                       |
| [175 / 172](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=175) | CS-HG500-10                                                     |
| [237 / 234](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=237) | CS-RS400-11, CS-HG400-9, CS-HG50-8                              |

The review fills exact sprocket sequences, HG/HG-EV/HYPERGLIDE+ systems, manufacturer-listed chain specifications, sprocket material counts, spider construction, lockring material and applicable MICRO SPLINE / HG spline L / HG spline M designations. Only explicitly listed positive material counts are added; an omitted material count does not assert zero.

New road configurations have direct series evidence in the [2017–2018 line-up, PDF page 73](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Line-up_chart_v024_en.pdf#page=73) and [page 75](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Line-up_chart_v024_en.pdf#page=75) for mechanical/Di2 Ultegra R8000/R8050, and the [2025–2026 line-up](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf) at [PDF page 49](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=49) for Dura-Ace R9200, [page 55](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=55) for Ultegra R8100, and [page 67](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=67) for 105 R7000. Membership is not inferred from general drivetrain compatibility.

## Newly listed weights

Each row identifies a distinct cassette configuration, retaining the manufacturer's model number as the model and link text. The tooth-range suffix belongs to the site's ID/slug, not an invented Shimano model code. Existing unsuffixed records keep their original weighed ranges and URLs. Lockring inclusion follows the contribution convention.

| Model       | Rear speeds | Tooth range | Manufacturer average |
| ----------- | ----------- | ----------- | -------------------- |
| CS-R8000    | 11          | 11–28T      | 251 g                |
| CS-R8000    | 11          | 11–30T      | 269 g                |
| CS-R8000    | 11          | 11–32T      | 292 g                |
| CS-R8000    | 11          | 12–25T      | 243 g                |
| CS-R8000    | 11          | 14–28T      | 300 g                |
| CS-R7000    | 11          | 11–30T      | 304 g                |
| CS-R7000    | 11          | 11–32T      | 320 g                |
| CS-R7000    | 11          | 12–25T      | 269 g                |
| CS-R9200-12 | 12          | 11–34T      | 253 g                |
| CS-R8100-12 | 12          | 11–34T      | 345 g                |
| CS-R8101-12 | 12          | 11–34T      | 345 g                |

All eleven records include the exact sprocket sequence and construction for their selected configuration. CS-R9200-12's 11–30T reference has seven steel and five titanium sprockets; the new 11–34T reference has six of each. CS-R8100-12 and CS-R8101-12 remain distinct model identities even where their published weights and gearing agree.

## Options and unresolved weights

CS-HG400-9 gains six documented ranges and their complete group/sequence pairs: 11–25T (G), 11–28T (bg), 11–32T (ar), 11–34T (au), 11–36T (cb), and 12–36T (bh). These are model-wide options in `available_sprocket_ranges` and `available_sprocket_combinations`. No single weighed configuration is selected and its weight remains null.

CS-RS400-11 gains its documented 11–36T range and eleven-sprocket sequence. Its weight remains null, as do CS-M6100-12, CS-HG50-10 and CS-HG500-10: the reviewed tables do not publish their masses. CS-HG500-10 retains all five previously sourced range options; the 2025 road table's four options do not remove the separately documented 11–42T option.

The existing CS-M8000 11–42T record retains its 447 g source reference. The newer handbook lists 434 g for that nominal configuration; this review does not replace or average the earlier mass. Gearing and construction are taken from the exact model/range column, independently of the selected weight edition.

Spline designations identify the types listed in the reviewed table; they are not a complete compatibility or spacer-installation guide. This pass does not add road twelve-speed freehub claims. Chain specifications reproduce the manufacturer row and do not establish compatibility between arbitrary mixed drivetrains. Available cassette ranges do not guarantee that every derailleur within a member groupset supports them.

The existing catalogue filter browser test now derives the 105 R7000 cassette count from canonical records and checks its original 11–28T URL explicitly. Multiple legitimate tooth ranges must not make a search test assume there is only one cassette per groupset.
