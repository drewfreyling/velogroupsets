# Shimano 2000 crankset and bottom-bracket weights

Reviewed on **29 November 2026** from the original [Shimano 2000 Trade Sales Support Manual, PDF page 22 / printed page 20](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2000_Shimano_Trade_Sales_Support_Manual.pdf#page=22). The exact model columns, ring combinations, crank lengths and separate bottom-bracket rows were checked visually. This fills three existing unknown weights and adds three distinct crankset models. Existing positive weights, stable IDs, primary documents and groupset start years are preserved.

| Component                                              | Manufacturer weight reference                                                                   | Weight | BCD       |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------- | -----: | --------- |
| [FC-M571](../data/components/shimano-fc-m571.json)     | 175 mm, 44/32/22T; excludes BB                                                                  |  656 g | 104/64 mm |
| [FC-M510](../data/components/shimano-fc-m510.json)     | 175 mm, 44/32/22T; excludes BB                                                                  |  715 g | 104/64 mm |
| [FC-M570-5](../data/components/shimano-fc-m570-5.json) | Five-arm, 175 mm, 44/32/22T; excludes BB                                                        |  749 g | 94/58 mm  |
| [FC-M952-4](../data/components/shimano-fc-m952-4.json) | Four-arm, 175 mm, 46/34/24T; excludes BB                                                        |  685 g | 112/68 mm |
| [FC-M952-5](../data/components/shimano-fc-m952-5.json) | Five-arm, 175 mm, 48/36/26T; excludes BB                                                        |  712 g | 110/74 mm |
| [BB-ES70](../data/components/shimano-bb-es70.json)     | Complete eight-spline assembly; shared manufacturer average, spindle/shell variant not selected |  255 g | —         |

## Actual weighed crank configurations

The weight row explicitly marks **175 mm** beside all five crankset figures, while each model column specifies one complete chainring combination. The bottom brackets have separate model, spindle, shell and weight rows. These are crankset-only references; no bottom-bracket mass is subtracted.

FC-M571 and FC-M510 previously selected unweighed **170 mm** references from service tables. Their generic model identities remain unchanged, but the weight-reference length now selects the actually published **175 mm** configuration. The 170 mm options remain in `available_crank_lengths_mm`; neither receives an estimated weight. This follows the [preference for 170 mm without rejecting other sourced lengths](weights-guidelines.md#cranksets). The weight row does not select optional chain-guard inclusion, which remains a stated limitation for these existing records.

The LX table separately names **FC-M570-4** and **FC-M570-5**. The existing four-arm 718 g record remains unchanged. The [FC-M570-5 drawing](https://si.shimano.com/en/pdfs/ev/FC-M570-5-1764/EV-FC-M570-5-1764.pdf) independently names the five-arm model, 44/32/22T rings and **94/58 mm BCD**; it is not assigned the four-arm 104/64 mm dimensions.

The XTR table abbreviates the four-arm model as **FC-M952**, marks its four-arm construction and gives **46/34/24T**, **112/68 mm BCD** and **685 g**. The [exact four-arm drawing](https://si.shimano.com/en/pdfs/ev/FC-M952-4-1757/EV-FC-M952-4-1757.pdf) explicitly names **FC-M952-4** and corroborates those rings and dimensions. The separate [FC-M952-5 drawing](https://si.shimano.com/en/pdfs/ev/FC-M952-5-1758/EV-FC-M952-5-1758.pdf) identifies its **48/36/26T**, **110/74 mm** five-arm assembly. The 2000 table places both in the period XTR offering; they join the existing M950-family inventory without changing its start year or substituting either model for FC-M950.

The neighbouring FC-M952-DH entry lists multiple single-ring alternatives. Its 610 g does not establish one weighed tooth count, so no qualified weight is added for it.

## BB-ES70 average and dimensions

The bottom-bracket section prints **255 g** as a shared average across its **BB-ES70 / BB-ES70-E** columns. It lists **113/118 mm spindle options** and shell/thread variants without selecting the weighed one. The record explicitly preserves that limitation instead of attributing 255 g to an invented 113 mm / 68 mm measurement or claiming every physical variant has the same mass.

The existing [2001 STI reference, PDF page 60 / printed page 66](https://na.s-tec.shimano.com/s3_assets/filelibrary/STI/1993-2012_STI/2001_Shimano_STI.pdf#page=60) establishes its **eight-spline interface and 9 mm spline engagement**. BB-ES70 is not square taper; the square-taper requirement for a selected weighed spindle length does not apply. The source's 9 mm spline dimension is never used as a spindle length. The [manufacturer exploded view](https://si.shimano.com/en/pdfs/ev/BB-ES70-1889/EV-BB-ES70-1889A.pdf) corroborates the complete cartridge and separate adapters for 68/73 mm English and 70 mm Italian shells. Available dimensions remain options, separate from the published average's unspecified measurement configuration.

The existing primary document and XT M750 / LX M570 memberships are retained. The figure is not transferred to XTR BB-M950/BB-M952, and no crank or bottom-bracket weight is produced by subtraction. See the [weight guidelines](weights-guidelines.md).
