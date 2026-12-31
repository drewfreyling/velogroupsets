# Shimano pedal specifications and axle references

Reviewed on 2 December 2026. This review adds 290 specification fields across 27 existing pedal records and nine weighted pedal configurations. Existing weights, weight descriptions, primary technical documents, memberships, IDs and URLs are preserved.

## Manufacturer sources

The current tables are in Shimano's [2025–2026 specifications v3.5](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf), dated 15 April 2026. PDF page numbers are three greater than the printed page numbers.

| PDF page / printed page                                                                                         | Exact models used                               |
| --------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| [300 / 297](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=300) | PD-M9100, PD-M9120, PD-M8100                    |
| [301 / 298](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=301) | PD-M8120, PD-M540, PD-M520, PD-M505, PD-M821    |
| [302 / 299](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=302) | PD-M647, PD-M324, PD-ME700, PD-ES600, PD-EH510  |
| [303 / 300](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=303) | PD-EH500, PD-ED500                              |
| [306 / 303](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=306) | PD-EF202, PD-EF205                              |
| [307 / 304](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=307) | PD-R9100, PD-R8000, PD-R7000, PD-R550, PD-RS500 |

Period-specific models use the [2017–2018 specifications v2.8](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf), dated 6 February 2018:

- [PDF page 220 / printed page 217](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=220): PD-M9000, PD-M9020, PD-M8020, PD-M530, PD-M545 and PD-M424.
- [PDF page 221 / printed page 218](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=221): PD-A530 and PD-A520.
- [PDF page 222 / printed page 219](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=222): PD-R540, PD-R540-LA and PD-5800; also the nickel-chromoly axle description for PD-R8000 in the edition supplying its selected 248 g reference. The current table calls its axle chromoly steel; the long-axle record uses that newer source description.

## Specifications recovered

The records gain sourced SPD/SPD-SL/flat systems, single/dual-sided bindings, body and axle materials, sealed mechanisms, cartridge axles where explicitly marked, adjustable cleat retention, supplied/optional cleat model numbers, stack heights and pedal centres. The tables also identify selected integrated or pop-up cages, cage materials, offset bindings, oval axle housings, supplied 1 mm cleat spacers and model-specific road-clearance figures.

`supplied_cleat_model`, `optional_cleat_models` and `supplied_cleat_spacer_thickness_mm` describe the manufacturer's package or accessory specification. They do **not** assert that cleats or spacers are included in the published pedal weight. Existing weight-inclusion statements are retained. An optional reflector model is an accessory listing, not a weight inclusion.

A missing table dimension stays omitted: PD-M647 gains no stack height or pedal centre from the blank cells. Available axle types are distinct from a selected weight reference. PD-M9100's existing 318 g normal-axle record retains its 55 mm pedal centre. PD-R9100 and PD-R8000 use `standard_axle_pedal_center_mm` and `standard_axle_road_clearance_degrees` for the table's standard geometry, without assigning the old PD-R9100 weight to an unconfirmed axle version. Pedal centre is retained as the manufacturer's individual pedal dimension, not relabelled as the complete bicycle's Q-factor.

## Additional weighted records

All nine new records use explicitly published **per-pair** weights. The axle suffixes below distinguish site IDs and reference configurations; the manufacturer model number stays unchanged. These are not new Shimano model codes.

| Model    | Reference configuration                              | Manufacturer average |
| -------- | ---------------------------------------------------- | -------------------- |
| PD-RS500 | SPD-SL, single-sided pedal pair                      | 320 g                |
| PD-EH500 | SPD/flat, single SPD binding per pedal, light action | 379 g                |
| PD-ED500 | SPD, dual-sided pedal pair, light action             | 443 g                |
| PD-EH510 | SPD/flat, single SPD binding per pedal               | 498 g                |
| PD-EF202 | Flat pedal pair                                      | 512 g                |
| PD-EF205 | Flat pedal pair                                      | 612 g                |
| PD-M9100 | Pair with 3 mm shorter axles                         | 316 g                |
| PD-R8000 | Pair with 4 mm longer axles                          | 258 g                |
| PD-R9100 | Pair with 4 mm longer axles                          | 246 g                |

The first six models are explicitly offered as pedal options in the [2025–2026 Tiagra R4000 line-up, PDF page 69](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=69). Their memberships follow that chart, rather than broad compatibility with other road groupsets.

The M9100 short-axle record retains the existing model's documented XTR M9100 and M9050 memberships, citing the [2018–2019 line-up, PDF page 6](https://productinfo.shimano.com/pdfs/product/archive/2018-2019_Line-up_chart_v024_en.pdf#page=6) and [2021 TSS manual, page 29](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=29). The R8000 longer-axle reference retains the mechanical/Di2 memberships shown in the [2017–2018 line-up, PDF pages 73](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Line-up_chart_v024_en.pdf#page=73) and [75](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Line-up_chart_v024_en.pdf#page=75). The R9100 longer-axle reference uses the existing R9100, R9150 and R9200 memberships, with direct pedal listings in the [2017–2018 line-up, PDF pages 68](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Line-up_chart_v024_en.pdf#page=68) and [70](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Line-up_chart_v024_en.pdf#page=70), and the [2025–2026 line-up, PDF page 50](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=50).

The new alternate-axle records do not inherit standard-axle pedal centres or road-clearance angles. Those variant dimensions remain unrecorded rather than calculated from the axle-length difference. Their body stack heights come from the model's table row.

## Source-edition differences and unresolved records

Existing masses remain unchanged: PD-M540 retains 352 g rather than the current table's 350 g; PD-M520 retains 380 g rather than 373 g; PD-R8000 retains its earlier 248 g reference rather than 249 g; PD-R9100 retains 228 g rather than the later standard-axle 237 g. The new long-axle masses are separately identified current references, not replacements for those old weights. Do not average editions or invent a hardware revision to explain them.

The 2017 table labels PD-M8000 as a single-sided trekking SPD/flat pedal, conflicting with its existing SPD record and Shimano's period line-up. This review skips that column rather than importing its binding/type claims. No figures are transferred to PD-M8000 from adjacent PD-M8020 or PD-M9000 columns.

Unknown weights for older PD-5500, PD-6601, PD-AD10/AD20, PD-DE10, PD-GX10 and PD-MT60 are not filled by nearby models or current tables. PD-7200 and PD-7300 retain their existing explicitly identified single-pedal weight bases; this review does not double or relabel them.
