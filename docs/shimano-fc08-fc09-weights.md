# Shimano FC-08 and FC-09 crank weights

> Historical source review. On 23 December 2026 these gearing-specific records were [consolidated into one component per model](crankset-gearing-consolidation.md). The publication figures below remain source history; links now open the canonical model, whose selected weight uses 50/34T. Do not recreate separate components for these tooth combinations.

Reviewed on **22 December 2026** against Shimano's dated specification handbook, manufacturer line-up and factory assembly drawings. This pass adds five weight references for two previously missing models, using existing fields and schemas. Every pre-existing data record remains unchanged.

## Added references

All references have **170 mm crank arms**, **110 mm BCD**, two chainrings and eleven rear speeds, and explicitly **exclude the bottom bracket**.

| Model | Chainrings | Weight | Canonical model (consolidated)                          |
| ----- | ---------- | -----: | ------------------------------------------------------- |
| FC-08 | 50/34T     |  700 g | [170 mm, 50/34T](../data/components/shimano-fc-08.json) |
| FC-08 | 46/36T     |  702 g | [170 mm, 46/36T](../data/components/shimano-fc-08.json) |
| FC-08 | 52/36T     |  711 g | [170 mm, 52/36T](../data/components/shimano-fc-08.json) |
| FC-09 | 50/34T     |  685 g | [170 mm, 50/34T](../data/components/shimano-fc-09.json) |
| FC-09 | 52/36T     |  692 g | [170 mm, 52/36T](../data/components/shimano-fc-09.json) |

The [2025–2026 specification handbook v3.5, dated 15 April 2026](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=165) lists FC-09 on PDF page 165 / printed page 162 and [FC-08 on PDF page 166 / printed page 163](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=166). Both columns use the explicit **“Average weight (g) (170 mm, w/o bottom bracket)”** heading. These are directly published averages, with no component subtraction or estimate.

Each model's own column establishes **44.5 mm chainline**, **148 mm Q-factor**, four spider arms, HOLLOWTECH II and the listed LINKGLIDE / HG 11-speed chain reference. These dimensions are not copied from the older FC-R8000 or FC-R9100 models, whose existing records and weight references are preserved.

## Assemblies and groupset membership

The January 2024 factory drawings for [FC-08, EV-4993](https://si.shimano.com/en/pdfs/ev/FC-08-4993/EV-FC-08-4993.pdf) and [FC-09, EV-4988](https://si.shimano.com/en/pdfs/ev/FC-09-4988/EV-FC-09-4988.pdf) identify the exact model codes, 170 mm arms, matched chainrings, fixing hardware and 110 mm PCD. Separate gearing references retain the real manufacturer model number for headings and hyperlinks.

Membership follows the [2025–2026 manufacturer line-up v3.3, dated 15 April 2026](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=53):

- FC-09's 50/34T and 52/36T references belong to Dura-Ace R9100, explicitly named on PDF pages 53–54.
- All three FC-08 references belong to Ultegra R8000, explicitly named with these gearings on [PDF page 59](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=59).

No additional Di2 or newer twelve-speed groupset memberships are inferred from compatibility, grade, similar weights or the assembly drawings' shared-parts columns.

## Unresolved evidence

The FC-09 factory drawing and specification table identify a **54/40T, 714 g** reference, while the R9100 line-up labels FC-09's large-ring option **54/42T**. This pass leaves that configuration out rather than attaching a weight to conflicting gearing or guessing its group association. Neither figure is transferred to FC-R9100 or a power-meter model.

The reviewed current CS-M6100-12, RD-M6100-SGS, RD-M5100-SGS and FD-M6000-D manufacturer product pages publish no numeric weights. Their unknown weights remain unchanged.

## Verification

A baseline audit requires exactly five new component records, preserves all existing data files byte for byte and rejects any new field names. Catalogue validation, catalogue unit tests and documentation checks cover the change. After committing the data, generated component pages, API assets, search results, group inventories and sitemap dates are checked against these references and Git history. Browser tests remain focused on functionality.
