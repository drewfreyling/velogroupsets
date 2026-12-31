# Shimano MTB cassette, GS derailleur and crankset weights

Reviewed on **29 November 2026**. Five additional component records have qualified weights in Shimano’s **2025–2026 specifications v3.5**, dated 15 April 2026. Existing records, positive weights, memberships, IDs and primary documents remain unchanged.

| Component                                                                | Exact reference                                                   | Weight | Manufacturer weight table                                                                                                             |
| ------------------------------------------------------------------------ | ----------------------------------------------------------------- | -----: | ------------------------------------------------------------------------------------------------------------------------------------- |
| [CS-M9101-12, 10–45T](../data/components/shimano-cs-m9101-12-10-45.json) | Complete twelve-speed cassette                                    |  357 g | [PDF 63 / printed 60, upper table](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=63) |
| [CS-M9101-12, 10–51T](../data/components/shimano-cs-m9101-12.json)       | Complete twelve-speed cassette                                    |  367 g | Same table                                                                                                                            |
| [CS-M8200-12](../data/components/shimano-cs-m8200-12.json)               | Complete twelve-speed 10–51T cassette                             |  463 g | Same table                                                                                                                            |
| [RD-M8100-GS](../data/components/shimano-rd-m8100-gs.json)               | GS cage, twelve-speed, 1× with 10–45T cassette                    |  286 g | [PDF 29 / printed 26](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=29)              |
| [FC-M8200](../data/components/shimano-fc-m8200.json)                     | 170 mm arms, 30T ring, without bottom bracket or chain/bash guard |  582 g | [PDF 49 / printed 46](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=49)              |

## Cassette identities and tooth counts

The exact CS-M9101-12 column prints **357 g for 10–45T** and **367 g for 10–51T**. The [CS-M9101 twelve-speed drawing](https://si.shimano.com/en/pdfs/ev/CS-M9101-4715/EV-CS-M9101-4715.pdf) independently identifies the model and both complete tooth sequences:

- **10–45T:** 10/12/14/16/18/21/24/28/32/36/40/45T.
- **10–51T:** 10/12/14/16/18/21/24/28/33/39/45/51T.

These are separate range configurations of **CS-M9101-12**, not aliases for the existing CS-M9100-12 records even though their selected weights coincide. The [XTR M9100 chart, PDF 7 / printed 5](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=7) explicitly lists both CS-M9101-12 ranges, pairing 10–45T with RD-M9100-GS and 10–51T with RD-M9100-SGS.

The CS-M8200-12 specification column prints **463 g for 10–51T**, with the same twelve-tooth sequence as the 10–51T list above. Its [exact drawing](https://si.shimano.com/en/pdfs/ev/CS-M8200-12-5110/EV-CS-M8200-12-5110.pdf) separately shows the **9–45T** and **10–51T** assemblies and their different lockrings. This pass selects 10–51T, as explicitly listed in the [M8100 chart continuation, PDF 12 / printed 10](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=12), [GRX RX825 Di2 chart, PDF 30 / printed 28](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=30) and [GRX RX820 mechanical chart, PDF 32 / printed 30](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=32). One canonical record serves all three sourced memberships. The 9–45T option is not assigned to these selected range listings or to the existing 10T-minimum GS derailleur reference.

All three cassette records identify **twelve sprockets**, the complete tooth sequence and **MICRO SPLINE** mounting. Lockring inclusion follows the project’s [cassette convention](weights-guidelines.md#cassettes); no hardware mass is added or deducted. CS-M8100-12 and other existing models retain their separate selected weights and source editions.

## RD-M8100-GS limits

The GS column publishes **35T total capacity**, **45T largest sprocket**, **10T smallest sprocket** and **0T maximum front difference** alongside its **286 g** average. Its low-sprocket minimum and maximum are both 45T, so this is the published **1×12-speed, 10–45T** configuration. The [exact GS drawing](https://si.shimano.com/en/pdfs/ev/RD-M8100-GS-4874/EV-RD-M8100-GS-4874.pdf) identifies its cage assembly independently of the existing SGS model. The M8100 range chart above lists the GS option in the 10–45T branch and SGS in the 10–51T branch; the new cassette entry does not extend GS limits to 51T. Cage-code explanations remain in the shared UI component.

## Later FC-M8200 range option

The M8100 range chart explicitly lists **FC-M8200** as a later crank option with **28T/30T/32T/34T/36T** rings. This records the manufacturer’s later range offering rather than asserting that this crank was part of the original M8100 launch inventory. The existing groupset identity and start year remain unchanged.

The specification heading explicitly defines the weight as **170 mm, w/o bottom bracket** and pairs **582 g with 30T**. Its guard rows select no chain/bash guard. The [exact FC-M8200 drawing](https://si.shimano.com/en/pdfs/ev/FC-M8200-5108/EV-FC-M8200-5108.pdf) confirms the model, 170 mm arms and SM-CRM86 ring options. The specification gives a **55 mm chainline** and **Direct** chainring mounting, retained without inventing a numerical BCD. Other lengths and rings do not inherit the mass. No bottom-bracket subtraction or crank-length conversion is used under the [crankset guidelines](weights-guidelines.md#cranksets).

The nearby CS-M6100-12 and CS-M5100-11 weight cells remain blank in the reviewed tables. The existing CS-M6100-12 record retains its unknown weight; the blank CS-M5100-11 cell supplies no additional reference. Neighbouring model figures are not transferred.
