# Shimano twelve-speed front derailleurs and BB-MT801

Reviewed on **29 November 2026**. This pass adds **seven weighted components** from Shimano’s 2025–2026 specifications v3.5, dated 15 April 2026. Existing records, weights, memberships, IDs and primary documents remain unchanged.

## Exact reference configurations

| Component                                                | Weighed configuration                                         | Weight | Manufacturer reference                                                                                                   |
| -------------------------------------------------------- | ------------------------------------------------------------- | -----: | ------------------------------------------------------------------------------------------------------------------------ |
| [FD-M9100-D](../data/components/shimano-fd-m9100-d.json) | XTR, 2×12-speed, direct mount with mounting screw             |  110 g | [PDF 33 / printed 30](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=33) |
| [FD-M9100-M](../data/components/shimano-fd-m9100-m.json) | XTR, 2×12-speed, 34.9 mm middle clamp band                    |   99 g | Same table                                                                                                               |
| [FD-M8100-D](../data/components/shimano-fd-m8100-d.json) | Deore XT, 2×12-speed, direct mount with mounting screw        |  135 g | Same table                                                                                                               |
| [FD-M8100-M](../data/components/shimano-fd-m8100-m.json) | Deore XT, 2×12-speed, 34.9 mm middle clamp band               |  114 g | Same table                                                                                                               |
| [FD-M7100-D](../data/components/shimano-fd-m7100-d.json) | SLX, 2×12-speed, direct mount with mounting screw             |  135 g | [PDF 34 / printed 31](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=34) |
| [FD-M7100-M](../data/components/shimano-fd-m7100-m.json) | SLX, 2×12-speed, 34.9 mm middle clamp band                    |  114 g | Same table                                                                                                               |
| [BB-MT801](../data/components/shimano-bb-mt801.json)     | Exact HOLLOWTECH II threaded assembly; 68/73 mm shell options |   84 g | [PDF 61 / printed 58](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=61) |

Both front-derailleur weight headings explicitly specify **band type: L size, direct type w/ screw**. The exact model columns identify direct mounts or middle clamp bands; no E-type figure is copied into either configuration. Every selected front derailleur has a separately published **10T total capacity**, **two front speeds**, **twelve rear speeds** and **SIDE SWING** action, retained in the records.

## Clamp size and model suffixes

The clamp rows identify **31.8 mm with an M-size adapter** and the **unadapted 34.9 mm band**. The weight heading selects the L-size band, giving an actual 34.9 mm reference under the [front-derailleur weight guidelines](weights-guidelines.md#front-derailleurs). Shimano’s [service-instruction size key](https://si.shimano.com/en/pdfs/si/5LW0A/SI-5LW0A-001-ENG.pdf), also reviewed in the [road clamp-variant notes](shimano-road-front-weight-variants.md), explicitly defines S as 28.6 mm, M as 31.8 mm and L as 34.9 mm. The selected weights exclude the smaller-band reducer adapters.

The **-M model suffix means middle clamp position**, independently of the M-size reducer designation. It does not make the selected weight a 31.8 mm measurement. The [FD-M9100](https://si.shimano.com/en/pdfs/ev/FD-M9100-4380/EV-FD-M9100-4380B.pdf), [FD-M8100](https://si.shimano.com/en/pdfs/ev/FD-M8100-4510/EV-FD-M8100-4510.pdf) and [FD-M7100](https://si.shimano.com/en/pdfs/ev/FD-M7100-4602/EV-FD-M7100-4602.pdf) manufacturer drawings separately show **D-type**, **E-type** and **Middle clamp band type** assemblies.

The FD-M7100-M specification column also has a tick in the E-type “with bottom bracket plate” row, conflicting with its clamp rows, the middle-clamp drawing and the range chart. Its bottom-bracket-plate material rows are blank. This record uses the independently corroborated **middle clamp** identity and the explicitly qualified L-band weight; it makes no E-type or bottom-bracket-plate inclusion claim and deducts no plate mass. The E-type versions remain outside this pass.

## Range membership and bottom-bracket limits

The [XTR M9100 double-crank chart, PDF 8 / printed 6](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=8), [Deore XT M8100 chart continuation, PDF 14 / printed 12](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=14) and [SLX M7100 chart continuation, PDF 22 / printed 20](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=22) explicitly list the respective D, E and M models and identify the mounts. Each new front-derailleur record references its documented family; matching weight or compatible chain alone does not establish additional memberships.

BB-MT801 is explicitly listed in the M8100 and M7100 charts above, and in the [M8050 Di2 chart, PDF 15 / printed 13](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=15). Those ranges share one canonical bottom-bracket record. The weight table publishes an **84 g exact-model average** alongside 68 mm and 73 mm available shell widths without selecting a single weighed width; the description preserves that limitation. BB-MT800 and BB-MT800-PA retain their separate existing references. These are bearing-cup assemblies rather than square-taper spindles, so no square-taper spindle length is invented.

The reviewed Deore columns for FD-M6000-D/E, FD-M5100-D and FD-M4100-D still have blank weight cells. They remain unknown; the XTR, XT and SLX figures above are not transferred to them.
