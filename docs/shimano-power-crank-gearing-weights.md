# Shimano power-meter crank weights by gearing

> Historical source review. On 23 December 2026 these gearing-specific records were [consolidated into one component per model](crankset-gearing-consolidation.md). The publication figures below remain source history; links now open the canonical model, whose selected weight uses 50/34T. Do not recreate separate components for these tooth combinations.

Reviewed on **21 December 2026** against the original manufacturer specification and line-up handbooks and exact assembly drawings. Six additional weighted configurations fill the missing 52/36T and larger-ring references for four existing Shimano power-meter models. Every existing data record and 50/34T weight remains unchanged. No fields or schemas are added.

## Added reference configurations

All figures below identify **170 mm arms**, include the **integrated power meter** and both chainrings, and explicitly **exclude the bottom bracket**. BCD is **110 mm**, confirmed separately in each model's assembly drawing.

| Real manufacturer model | Chainrings | Manufacturer average | Canonical model (consolidated)                                |
| ----------------------- | ---------- | -------------------: | ------------------------------------------------------------- |
| FC-R9100-P              | 52/36T     |                695 g | [170 mm, 52/36T](../data/components/shimano-fc-r9100-p.json)  |
| FC-R9100-P              | 53/39T     |                696 g | [170 mm, 53/39T](../data/components/shimano-fc-r9100-p.json)  |
| FC-R9200-P              | 52/36T     |                752 g | [170 mm, 52/36T](../data/components/shimano-fc-r9200-p.json)  |
| FC-R9200-P              | 54/40T     |                774 g | [170 mm, 54/40T](../data/components/shimano-fc-r9200-p.json)  |
| FC-R9200-PX             | 52/36T     |                752 g | [170 mm, 52/36T](../data/components/shimano-fc-r9200-px.json) |
| FC-R8100-P              | 52/36T     |                769 g | [170 mm, 52/36T](../data/components/shimano-fc-r8100-p.json)  |

The source is the [2025–2026 specification handbook v3.5, dated 15 April 2026, PDF page 170 / printed page 167](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=170). Its four exact model columns print separate totals for every listed ring combination under **“Average weight (g) (170 mm, w/o bottom bracket)”**. These are direct manufacturer averages. No bottom-bracket subtraction, chainring-mass estimate, length conversion or transfer from the 50/34T reference is used. The handbook's separate options for crank assemblies without chainrings do not change these explicitly geared references.

## Identities, assemblies and memberships

The historical gearing records now share the existing model ID and slug. Sourced chainring options are listed in `available_chainring_combinations`; `chainrings_teeth` and the single selected weight describe the actual 50/34T reference. Real manufacturer model numbers, source evidence and documented memberships are preserved. Former IDs are aliases and their public page/API URLs redirect to the model.

The exact factory drawings identify both arms, meter assemblies and the matched chainring combinations, and print their **110 mm** BCD:

- [FC-R9100-P, EV-4158A](https://si.shimano.com/en/pdfs/ev/FC-R9100-P-4158/EV-FC-R9100-P-4158A.pdf), 52/36T and 53/39T.
- [FC-R9200-P, EV-4810B](https://si.shimano.com/en/pdfs/ev/FC-R9200-P-4810/EV-FC-R9200-P-4810B.pdf), 52/36T and 54/40T.
- [FC-R9200-PX, EV-4994B](https://si.shimano.com/en/pdfs/ev/FC-R9200-PX-4994/EV-FC-R9200-PX-4994B.pdf), the separate PX assembly and selected 52/36T configuration.
- [FC-R8100-P, EV-4905B](https://si.shimano.com/en/pdfs/ev/FC-R8100-P-4905/EV-FC-R8100-P-4905B.pdf), 52/36T.

Groupset memberships follow the already catalogued models and their explicit manufacturer line-up entries. FC-R9100-P appears in the [2017–2018 R9100 chart, PDF page 67](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Line-up_chart_v024_en.pdf#page=67), and [R9150 continuation, PDF page 70](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Line-up_chart_v024_en.pdf#page=70). The 2025–2026 line-up lists FC-R9200-P under [R9200/R9250, PDF page 49](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=49), FC-R9200-PX in the [R9100 continuation, PDF page 54](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=54), and FC-R8100-P under [R8100/R8150, PDF page 55](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=55).

The PX line-up chart lists **54/42T**, while its parts drawing and specification weight table list **54/40T**. That larger PX configuration is left unlisted in this pass; no 54/40T weight is transferred to 54/42T. The selected PX **52/36T** reference agrees across all three sources.

Matching nominal masses do not merge P and PX identities. No additional PX membership or speed compatibility is inferred from its name, and a shared BCD does not establish chainring interchangeability. These are reference-edition group options rather than claims about original launch stock or every drivetrain combination.

## Verification

Baseline audits preserve all pre-existing catalogue data byte for byte, check each exact arm/ring/weight/power-meter reference and reject field names absent from the current catalogue. Catalogue validation and unit tests, documentation links and generated static API/search/component/groupset/sitemap checks cover the six additions, their unchanged manufacturer model numbers and Git-derived dates. Existing browser tests retain their functionality focus. Unqualified older crankset-only weights remain unknown.
