# Shimano 9000, 6800 and 5800 crank weights by gearing

> Historical source review. On 23 December 2026 these gearing-specific records were [consolidated into one component per model](crankset-gearing-consolidation.md). The publication figures below remain source history; links now open the canonical model, whose selected weight uses 50/34T. Do not recreate separate components for these tooth combinations.

Reviewed on **22 December 2026** against original manufacturer specification handbooks, factory assembly drawings and group line-ups. This pass adds ten missing gearing-specific weight references for FC-9000, FC-6800 and FC-5800. Every pre-existing data record, selected weight, model number and URL is preserved. No fields or schemas are added.

## Added reference weights

All ten references use **170 mm crank arms**, include both identified chainrings and explicitly **exclude the bottom bracket**. Every model has **110 mm BCD**, two front speeds and eleven rear speeds. Figures are direct manufacturer averages, rather than calculated chainring or bottom-bracket deductions.

| Manufacturer model | Chainrings | Weight | Canonical model (consolidated)                            |
| ------------------ | ---------- | -----: | --------------------------------------------------------- |
| FC-9000            | 50/34T     |  610 g | [170 mm, 50/34T](../data/components/shimano-fc-9000.json) |
| FC-9000            | 52/36T     |  618 g | [170 mm, 52/36T](../data/components/shimano-fc-9000.json) |
| FC-9000            | 52/38T     |  622 g | [170 mm, 52/38T](../data/components/shimano-fc-9000.json) |
| FC-9000            | 54/42T     |  632 g | [170 mm, 54/42T](../data/components/shimano-fc-9000.json) |
| FC-9000            | 55/42T     |  639 g | [170 mm, 55/42T](../data/components/shimano-fc-9000.json) |
| FC-6800            | 46/36T     |  677 g | [170 mm, 46/36T](../data/components/shimano-fc-6800.json) |
| FC-6800            | 50/34T     |  681 g | [170 mm, 50/34T](../data/components/shimano-fc-6800.json) |
| FC-6800            | 53/39T     |  696 g | [170 mm, 53/39T](../data/components/shimano-fc-6800.json) |
| FC-5800            | 52/36T     |  773 g | [170 mm, 52/36T](../data/components/shimano-fc-5800.json) |
| FC-5800            | 53/39T     |  776 g | [170 mm, 53/39T](../data/components/shimano-fc-5800.json) |

The existing FC-9000 **618 g at 53/39T**, FC-6800 **689 g at 52/36T** and FC-5800 **757 g at 50/34T** remain unchanged. Equal 618 g figures for two different FC-9000 ring combinations retain their own identifying configurations.

## Manufacturer weight evidence

The [2025–2026 specification handbook v3.5, dated 15 April 2026, PDF page 166 / printed page 163](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=166) explicitly gives all five new FC-9000 masses in its exact model column under **“Average weight (g) (170 mm, w/o bottom bracket)”**.

The [2017–2018 handbook v2.8, dated 6 February 2018, PDF page 170 / printed page 167](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=170) gives the same FC-9000 figures and all five reviewed FC-6800/FC-5800 figures under **“Average weight (170 mm, w/o BB)”**. Its own model columns also identify 110 mm PCD, four gear arms, 43.5 mm chainline and Q-factor: **146 mm** for FC-9000/FC-5800, **146.6 mm** for FC-6800.

The [2018 Trade Sales Support Manual, PDF/printed page 388](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2018_TSS_MANUAL_EN.pdf#page=388) independently agrees with every selected figure in its explicitly labelled **170 mm, without BB** specification row. No conflicting figure for an identical, explicitly identified reference configuration is selected.

The same manual's [Ultegra product page 157](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2018_TSS_MANUAL_EN.pdf#page=157) prints other FC-6800 figures without identifying the weighed crank-arm length. Those figures do not establish a 170 mm configuration and are not used to override the qualified handbook/table references. No particular arm length is guessed for them. Its [105 product page 167](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2018_TSS_MANUAL_EN.pdf#page=167) agrees with the selected 776/773/757 g figures, while the specification table supplies the explicit 170 mm basis.

## Exact assemblies and memberships

Factory drawings confirm the actual models, 170 mm arms, matched chainring pairs and 110 mm BCD:

- [FC-9000, EV-3325B](https://si.shimano.com/en/pdfs/ev/FC-9000-3325/EV-FC-9000-3325B.pdf), including its separate 52/36T and 52/38T assemblies and the 54/42T/55/42T ring references.
- [FC-6800, EV-3609A](https://si.shimano.com/en/pdfs/ev/FC-6800-3609/EV-FC-6800-3609A.pdf), including the specific 46/36T assembly and fixing hardware.
- [FC-5800, EV-3714C](https://si.shimano.com/en/pdfs/ev/FC-5800-3714/EV-FC-5800-3714C.pdf), with the actual left/right arm and chainring references.

Memberships use the existing exact models and are corroborated by the 2014–2015 manufacturer line-up: FC-9000 appears in [Dura-Ace 9000, PDF page 47](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Line-up_chart_all_v016_en.pdf#page=47) and [Di2 9070, page 48](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Line-up_chart_all_v016_en.pdf#page=48); FC-6800 appears in [Ultegra 6800, page 50](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Line-up_chart_all_v016_en.pdf#page=50) and [Di2 6870, page 51](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Line-up_chart_all_v016_en.pdf#page=51); FC-5800 appears in [105 5800, page 55](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Line-up_chart_all_v016_en.pdf#page=55). The range charts list the reviewed ring options, including FC-9000's 52/38T and larger combinations and FC-6800's 46/36T.

The historical gearing records now share the existing model ID and slug. Sourced chainring options are listed in `available_chainring_combinations`; `chainrings_teeth` and the single selected weight describe the actual 50/34T reference. Real manufacturer model numbers, source evidence and documented memberships are preserved. Former IDs are aliases and their public page/API URLs redirect to the model.

## Verification

Baseline checks require exactly ten new records and preserve every pre-existing data file byte for byte. Checks cover exact arm lengths, gearing, weights, BB exclusions, BCDs, geometry and memberships; all field names must already exist in the catalogue. Catalogue relationships and unit tests, documentation links and generated component/API/search/groupset/sitemap output are validated. Dates continue to come from Git history. Browser tests retain their functionality focus.
