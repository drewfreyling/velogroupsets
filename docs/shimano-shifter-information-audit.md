# Shimano shifter information audit

Reviewed on **5 December 2026** across all **275 Shimano shifter records**. This pass fills **896 specification fields across 100 existing records** using original manufacturer handbooks. No control identities, memberships, primary documents, existing non-null facts, positive/unknown weights, weight descriptions, pair-calculation inputs or pair/single classifications are changed.

## Information added

| Information | Added fields |
| --- | ---: |
| `shift_outer_casing_lever` | 69 |
| `bracket_material` | 68 |
| `control_type` | 67 |
| `optical_gear_display` | 65 |
| `shift_cable_adjustable` | 50 |
| `rear_multi_release` | 47 |
| `rear_instant_release` | 47 |
| `rear_two_way_release` | 47 |
| `compatible_rear_derailleur_type` | 41 |
| `shift_main_lever_material` | 37 |
| `maximum_multiple_rear_shifts` | 36 |
| `shift_release_lever_material` | 33 |
| `front_speeds` | 24 |
| `available_front_speeds` | 3 |
| `front_speed_reference_note` | 3 |
| `clamp_bolt_material` | 28 |
| `front_mode_converter` | 24 |
| `left_model` | 23 |
| `right_model` | 23 |
| `front_shift_mode` | 18 |
| `mounting_system` | 17 |
| `rear_shift_mode` | 16 |
| `brake_lever_material` | 16 |
| `shift_outer_casing_rear_derailleur` | 16 |
| `rear_speeds` | 15 |
| `brake_system` | 15 |
| `shift_inner_cable_material` | 13 |
| `optical_gear_display_options` | 10 |
| `handlebar_clamp_diameter_range_mm` | 9 |
| `reach_adjustable` | 8 |
| `rear_release_note` | 4 |
| `reach_adjustment_type` | 4 |

## Source and configuration boundaries

The principal sources are the **2025–2026 v3.5**, **2017–2018 v2.8**, **2014–2015 v2.0**, **2008** and **2006** Shimano specification archives. Page links use PDF pages; printed pages and the revision date inside an archive may differ. These are specification references, not new introduction dates or a universal compatibility chart.

- **Paired controls remain pairs.** Exact existing left/right model references are used when present. Otherwise the source must explicitly name the matching base-model `-L` and `-R` controls before those side IDs are added. I-SPEC, I-SPEC B/II/EV, suffixed revisions and band-clamp versions are not treated as aliases.
- **Single right-hand controls remain single.** All twelve Shimano single-control records retain their right-hand 1× reference, existing integer rear-speed count and weight basis. No left control or pair weight is invented.
- **Double/triple support is explicit.** Nine new front-speed references are `[2, 3]`, representing the manufacturer's published alternatives. SL-M610, SL-M6000 and SL-M780 gain their actual ten-speed rear reference and double/triple-front support. ST-5600, ST-4500 and ST-3400 instead retain the older handbook’s double/triple family alternatives in `available_front_speeds`, with `front_speed_reference_note` explaining that the actual left-hand variant is unselected. No unconditional `front_speeds` value is assigned from those family rows. A separate `front_mode_converter` field records the manufacturer's actual switch/converter feature; double/triple support alone does not imply that such a converter is fitted.
- **Historical SIS and friction wording is retained.** SL-M530 and SL-M580 gain 3×9 from explicit 3-speed SIS / 9-speed SIS rows. SL-7700 gains nine rear speeds; SL-7800 and SL-BS78/79 gain ten rear speeds and double/triple front support from their actual control tables. Friction operation, button count, electrical connectors or groupset name alone are not used to invent a numerical speed capacity.
- **Release features are rear-specific.** `rear_multi_release`, `rear_instant_release` and `rear_two_way_release` come from the named right control or an explicit whole-model table. A rear feature is not asserted for the left lever. Four `rear_release_note` fields preserve the manufacturer's important **pull: single, push: double** qualification, including the Saint I-SPEC B note.
- **Optical display options stay options.** Ten records retain the source's with/removable/without alternatives rather than selecting an included display. A singular inclusion flag is added only from an unambiguous source entry. Footnoted/uncertain options are not silently converted into an unconditional inclusion claim.
- **Compatibility stays attributed to the actual control and edition.** Published rear-derailleur types, brake systems and cable/casing references are copied from exact model columns. They do not establish arbitrary mixed-generation compatibility or substitute hydraulic-system masses for control weights.
- **Actual clamp dimensions are not an options inventory.** The nine new 23.8–24.2 mm ranges describe one adjustable road-control band. No available-clamp-diameter list is added. Existing actual clamp sizes and mounting references remain intact.
- **Materials describe the documented unit.** Shared bracket/lever/cable materials are added only when both side columns agree or a complete model column supplies the fact. A left-only triple-control column does not supply common properties or a mass for a complete pair.

Rendered table strips were checked for **2025 PDF pages 14/18**, **2014 PDF page 107** and **2008 PDF page 17**, including exact side models, mount flags, front/rear speed rows, optical-display options, release footnotes, cable references and materials. ARCHIVE watermark letters were excluded from extracted cell text. Duplicate model columns are accepted only when the proposed fact is consistent. Each appended citation lists its exact source model(s), page and supported fields.

## Exact record references

| Existing model | New field count | Original manufacturer references |
| --- | ---: | --- |
| [SL-4700](../data/components/shimano-sl-4700.json) | 12 | [2025, PDF p. 139](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=139) |
| [SL-7700](../data/components/shimano-sl-7700.json) | 13 | [2025, PDF p. 140](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=140), [2014, PDF p. 112](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=112), [2008, PDF p. 108](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=108) |
| [SL-7800](../data/components/shimano-sl-7800.json) | 5 | [2008, PDF p. 108](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=108) |
| [SL-BS78](../data/components/shimano-sl-bs78.json) | 6 | [2008, PDF p. 108](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=108) |
| [SL-BS79](../data/components/shimano-sl-bs79.json) | 12 | [2017, PDF p. 144](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=144), [2014, PDF p. 112](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=112) |
| [SL-M4100-R](../data/components/shimano-sl-m4100-r.json) | 14 | [2025, PDF p. 22](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=22) |
| [SL-M5100-R](../data/components/shimano-sl-m5100-r.json) | 14 | [2025, PDF p. 21](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=21) |
| [SL-M530](../data/components/shimano-sl-m530.json) | 12 | [2008, PDF p. 17](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=17) |
| [SL-M571](../data/components/shimano-sl-m571.json) | 7 | [2006, PDF p. 19](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=19) |
| [SL-M580](../data/components/shimano-sl-m580.json) | 12 | [2008, PDF p. 17](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=17) |
| [SL-M590](../data/components/shimano-sl-m590.json) | 20 | [2025, PDF p. 23](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=23), [2014, PDF p. 7](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=7) |
| [SL-M6000](../data/components/shimano-sl-m6000.json) | 19 | [2025, PDF p. 21](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=21) |
| [SL-M610](../data/components/shimano-sl-m610.json) | 18 | [2017, PDF p. 11](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=11), [2014, PDF p. 6](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=6) |
| [SL-M6100-R](../data/components/shimano-sl-m6100-r.json) | 14 | [2025, PDF p. 20](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=20) |
| [SL-M640](../data/components/shimano-sl-m640.json) | 15 | [2017, PDF p. 10](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=10), [2014, PDF p. 6](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=6) |
| [SL-M670](../data/components/shimano-sl-m670.json) | 20 | [2017, PDF p. 10](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=10), [2014, PDF p. 6](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=6) |
| [SL-M7000-10](../data/components/shimano-sl-m7000-10.json) | 14 | [2025, PDF p. 19](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=19) |
| [SL-M7000-10-B-I](../data/components/shimano-sl-m7000-10-b-i.json) | 10 | [2025, PDF p. 20](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=20), [2017, PDF p. 10](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=10), [2017, PDF p. 9](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=9) |
| [SL-M7000-10-I](../data/components/shimano-sl-m7000-10-i.json) | 13 | [2025, PDF p. 20](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=20), [2025, PDF p. 19](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=19) |
| [SL-M7000-11](../data/components/shimano-sl-m7000-11.json) | 15 | [2025, PDF p. 19](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=19) |
| [SL-M7000-11-B-I](../data/components/shimano-sl-m7000-11-b-i.json) | 10 | [2017, PDF p. 9](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=9) |
| [SL-M7000-11-I](../data/components/shimano-sl-m7000-11-i.json) | 13 | [2025, PDF p. 19](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=19) |
| [SL-M7100-IL / SL-M7100-IR](../data/components/shimano-sl-m7100-i-pair.json) | 13 | [2025, PDF p. 19](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=19), [2025, PDF p. 18](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=18) |
| [SL-M7100-IR](../data/components/shimano-sl-m7100-ir.json) | 13 | [2025, PDF p. 18](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=18) |
| [SL-M7100-L / SL-M7100-R](../data/components/shimano-sl-m7100-pair.json) | 13 | [2025, PDF p. 18](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=18) |
| [SL-M7100-R](../data/components/shimano-sl-m7100-r.json) | 14 | [2025, PDF p. 18](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=18) |
| [SL-M770](../data/components/shimano-sl-m770.json) | 12 | [2008, PDF p. 16](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=16) |
| [SL-M770-A](../data/components/shimano-sl-m770-a.json) | 17 | [2025, PDF p. 18](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=18), [2014, PDF p. 6](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=6) |
| [SL-M780](../data/components/shimano-sl-m780.json) | 20 | [2025, PDF p. 18](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=18), [2025, PDF p. 17](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=17), [2014, PDF p. 6](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=6) |
| [SL-M8000](../data/components/shimano-sl-m8000.json) | 18 | [2025, PDF p. 16](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=16) |
| [SL-M8100-IL / SL-M8100-IR](../data/components/shimano-sl-m8100-i-pair.json) | 13 | [2025, PDF p. 16](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=16), [2025, PDF p. 15](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=15) |
| [SL-M8100-IR](../data/components/shimano-sl-m8100-ir.json) | 13 | [2025, PDF p. 15](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=15) |
| [SL-M8100-L / SL-M8100-R](../data/components/shimano-sl-m8100-pair.json) | 13 | [2025, PDF p. 16](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=16), [2025, PDF p. 15](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=15) |
| [SL-M8100-R](../data/components/shimano-sl-m8100-r.json) | 14 | [2025, PDF p. 15](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=15) |
| [SL-M820](../data/components/shimano-sl-m820.json) | 16 | [2025, PDF p. 15](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=15), [2014, PDF p. 5](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=5) |
| [SL-M820-B-I](../data/components/shimano-sl-m820-b-i.json) | 14 | [2025, PDF p. 15](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=15), [2014, PDF p. 5](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=5) |
| [SL-M9000](../data/components/shimano-sl-m9000.json) | 17 | [2025, PDF p. 14](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=14), [2014, PDF p. 5](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=5) |
| [SL-M9100](../data/components/shimano-sl-m9100.json) | 12 | [2025, PDF p. 14](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=14) |
| [SL-M9100-I](../data/components/shimano-sl-m9100-i.json) | 12 | [2025, PDF p. 14](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=14) |
| [SL-M9100-IR](../data/components/shimano-sl-m9100-ir.json) | 13 | [2025, PDF p. 14](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=14) |
| [SL-M9100-R](../data/components/shimano-sl-m9100-r.json) | 14 | [2025, PDF p. 14](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=14) |
| [SL-M952](../data/components/shimano-sl-m952.json) | 7 | [2006, PDF p. 17](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=17) |
| [SL-M970](../data/components/shimano-sl-m970.json) | 12 | [2008, PDF p. 16](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=16) |
| [SL-M980-A](../data/components/shimano-sl-m980-a.json) | 14 | [2017, PDF p. 5](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=5), [2014, PDF p. 5](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=5) |
| [SL-M980-B-I](../data/components/shimano-sl-m980-b-i.json) | 14 | [2025, PDF p. 15](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=15), [2014, PDF p. 5](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=5) |
| [ST-2400](../data/components/shimano-st-2400.json) | 10 | [2017, PDF p. 139](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=139) |
| [ST-3300](../data/components/shimano-st-3300.json) | 7 | [2008, PDF p. 110](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=110), [2006, PDF p. 103](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=103) |
| [ST-3400](../data/components/shimano-st-3400.json) | 8 | [2008, PDF p. 110](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=110) |
| [ST-4400](../data/components/shimano-st-4400.json) | 7 | [2006, PDF p. 103](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=103) |
| [ST-4500](../data/components/shimano-st-4500.json) | 8 | [2008, PDF p. 110](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=110) |
| [ST-4600](../data/components/shimano-st-4600.json) | 9 | [2017, PDF p. 137](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=137), [2014, PDF p. 108](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=108) |
| [ST-4700](../data/components/shimano-st-4700.json) | 3 | [2025, PDF p. 136](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=136), [2017, PDF p. 137](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=137), [2017, PDF p. 136](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=136) |
| [ST-5600](../data/components/shimano-st-5600.json) | 9 | [2008, PDF p. 110](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=110) |
| [ST-5700](../data/components/shimano-st-5700.json) | 8 | [2017, PDF p. 136](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=136), [2014, PDF p. 108](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=108) |
| [ST-5800](../data/components/shimano-st-5800.json) | 1 | [2017, PDF p. 136](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=136) |
| [ST-6600](../data/components/shimano-st-6600.json) | 7 | [2006, PDF p. 102](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=102) |
| [ST-6600-G](../data/components/shimano-st-6600-g.json) | 7 | [2008, PDF p. 109](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=109) |
| [ST-6700](../data/components/shimano-st-6700.json) | 8 | [2017, PDF p. 136](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=136), [2014, PDF p. 107](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=107) |
| [ST-6800](../data/components/shimano-st-6800.json) | 1 | [2017, PDF p. 135](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=135) |
| [ST-7801](../data/components/shimano-st-7801.json) | 8 | [2008, PDF p. 108](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=108) |
| [ST-7803](../data/components/shimano-st-7803.json) | 1 | [2008, PDF p. 108](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=108) |
| [ST-7900](../data/components/shimano-st-7900.json) | 10 | [2014, PDF p. 107](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=107) |
| [ST-9001](../data/components/shimano-st-9001.json) | 1 | [2017, PDF p. 135](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=135) |
| [ST-9070](../data/components/shimano-st-9070.json) | 6 | [2014, PDF p. 191](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=191) |
| [ST-9071](../data/components/shimano-st-9071.json) | 6 | [2014, PDF p. 191](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=191) |
| [ST-A070](../data/components/shimano-st-a070.json) | 11 | [2025, PDF p. 213](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=213), [2017, PDF p. 139](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=139), [2014, PDF p. 110](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=110) |
| [ST-M530](../data/components/shimano-st-m530.json) | 1 | [2008, PDF p. 17](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=17) |
| [ST-M535](../data/components/shimano-st-m535.json) | 1 | [2008, PDF p. 17](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=17) |
| [ST-M580](../data/components/shimano-st-m580.json) | 10 | [2008, PDF p. 16](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=16) |
| [ST-M585](../data/components/shimano-st-m585.json) | 10 | [2008, PDF p. 16](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=16) |
| [ST-M600](../data/components/shimano-st-m600.json) | 7 | [2006, PDF p. 18](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=18) |
| [ST-M761](../data/components/shimano-st-m761.json) | 7 | [2006, PDF p. 18](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=18) |
| [ST-M766](../data/components/shimano-st-m766.json) | 7 | [2006, PDF p. 17](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=17) |
| [ST-M770](../data/components/shimano-st-m770.json) | 10 | [2008, PDF p. 16](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=16) |
| [ST-M775](../data/components/shimano-st-m775.json) | 10 | [2008, PDF p. 16](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=16) |
| [ST-M800](../data/components/shimano-st-m800.json) | 7 | [2006, PDF p. 17](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=17) |
| [ST-M961](../data/components/shimano-st-m961.json) | 6 | [2006, PDF p. 17](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=17) |
| [ST-M966](../data/components/shimano-st-m966.json) | 6 | [2006, PDF p. 17](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=17) |
| [ST-R2000](../data/components/shimano-st-r2000.json) | 3 | [2025, PDF p. 137](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=137), [2017, PDF p. 139](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=139), [2017, PDF p. 138](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=138) |
| [ST-R3000](../data/components/shimano-st-r3000.json) | 1 | [2017, PDF p. 138](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=138), [2017, PDF p. 137](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=137) |
| [ST-R7120](../data/components/shimano-st-r7120.json) | 2 | [2025, PDF p. 132](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=132) |
| [ST-R7170](../data/components/shimano-st-r7170.json) | 2 | [2025, PDF p. 123](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=123) |
| [ST-R8000](../data/components/shimano-st-r8000.json) | 1 | [2017, PDF p. 135](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=135) |
| [ST-R8020](../data/components/shimano-st-r8020.json) | 5 | [2017, PDF p. 142](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=142) |
| [ST-R8050](../data/components/shimano-st-r8050.json) | 2 | [2025, PDF p. 125](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=125) |
| [ST-R8060](../data/components/shimano-st-r8060.json) | 2 | [2025, PDF p. 125](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=125) |
| [ST-R8070](../data/components/shimano-st-r8070.json) | 1 | [2017, PDF p. 233](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=233) |
| [ST-R8150](../data/components/shimano-st-r8150.json) | 2 | [2025, PDF p. 125](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=125) |
| [ST-R8170](../data/components/shimano-st-r8170.json) | 2 | [2025, PDF p. 123](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=123) |
| [ST-R9100](../data/components/shimano-st-r9100.json) | 3 | [2025, PDF p. 135](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=135), [2017, PDF p. 135](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=135) |
| [ST-R9120](../data/components/shimano-st-r9120.json) | 7 | [2025, PDF p. 131](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=131), [2017, PDF p. 142](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=142) |
| [ST-R9150](../data/components/shimano-st-r9150.json) | 2 | [2025, PDF p. 125](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=125) |
| [ST-R9160](../data/components/shimano-st-r9160.json) | 2 | [2025, PDF p. 125](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=125) |
| [ST-R9170](../data/components/shimano-st-r9170.json) | 3 | [2025, PDF p. 124](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=124), [2017, PDF p. 233](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=233) |
| [ST-R9250](../data/components/shimano-st-r9250.json) | 2 | [2025, PDF p. 125](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=125) |
| [ST-R9270](../data/components/shimano-st-r9270.json) | 2 | [2025, PDF p. 123](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=123) |
| [ST-RX815](../data/components/shimano-st-rx815.json) | 2 | [2025, PDF p. 101](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=101) |
| [ST-U3030-L / ST-U3030-10R](../data/components/shimano-st-u3030-l-st-u3030-10r.json) | 8 | [2025, PDF p. 213](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=213) |
| [ST-U3030-L / ST-U3030-9R](../data/components/shimano-st-u3030-l-st-u3030-9r.json) | 8 | [2025, PDF p. 213](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=213) |
| [ST-U6030](../data/components/shimano-st-u6030.json) | 10 | [2025, PDF p. 212](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=212) |

## Remaining gaps

These counts include intentionally unresolved or inapplicable numerical capacities on early friction controls. Supported alternatives count as known references; unknowns are not estimated from the range name.

| Information without a reference | Before | After |
| --- | ---: | ---: |
| Front speeds or supported alternatives | 119 | 92 |
| Rear speeds or supported alternatives | 71 | 56 |
| Operation/mode reference | 198 | 129 |
| Mount reference | 191 | 174 |
| Lever-side casing | 253 | 184 |
| Bracket material | 238 | 170 |
| Gear display inclusion/options | 274 | 199 |

**129 shifter weights remain unknown.** This pass did not establish a new complete pair figure or both qualified matching manufacturer side weights for those exact configurations. No existing side sum is recalculated, repeated `/pair` cells are not added together, and a later revision's mass is not transferred to an earlier control. The [pair-weight review](shifter-pair-weight-review.md) remains the guide for calculated references.

See the [catalogue contract](catalogue.md), [shifter weight guidelines](weights-guidelines.md#shifters), [earlier shift/brake control review](shimano-control-specifications.md) and [1997–2000 MTB control review](shimano-mtb-controls-1997-2000.md).
