# Shimano Saint pedal and E-type bottom-bracket weights

Reviewed on **23 December 2026** against original manufacturer specification tables, range charts and factory drawings. This pass adds three missing weighted models using existing fields and schemas. Every pre-existing data file is preserved, including the [consolidated crankset records](crankset-gearing-consolidation.md).

| Model     | Manufacturer reference                                                                        | Weight | Record                                                 |
| --------- | --------------------------------------------------------------------------------------------- | -----: | ------------------------------------------------------ |
| PD-MX80   | Left/right flat pedal pair; weighed pin-length setting and reflector inclusion unspecified    |  500 g | [PD-MX80](../data/components/shimano-pd-mx80.json)     |
| PD-M820   | Left/right SPD pedal pair, **traction pins and washers excluded**                             |  546 g | [PD-M820](../data/components/shimano-pd-m820.json)     |
| BB-ES70-E | Published shared BB-ES70 / BB-ES70-E family average; weighed spindle/shell/thread unspecified |  255 g | [BB-ES70-E](../data/components/shimano-bb-es70-e.json) |

## Pedal references

[Shimano's 2014–2015 specification handbook v2.0, dated 5 December 2014, PDF page 90 / printed page 87](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=90) identifies **PD-MX80** and explicitly labels its **500 g** figure **“Average weight (pair)”**. The exact column also supplies its flat-pedal construction, painted aluminum body, chromoly axle, cartridge axle and sealed mechanism. The [Saint M820 range chart, dated 5 September 2014, PDF page 10 / printed page 8](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Line-up_chart_all_v016_en.pdf#page=10) explicitly includes this pedal. The [factory drawing, EV-3390B](https://si.shimano.com/en/pdfs/ev/PD-MX80-3390/EV-PD-MX80-3390B.pdf), confirms the actual model, both hands and pin hardware.

The [2021 Trade Sales Support Manual, PDF/printed page 342](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=342) explicitly gives **PD-M820 546 g (w/o pins & washers)** under **“Average Weight (pair)”**. Both exclusions are retained in its weight description and the existing `weight_exclusions` field. The model note lists a 1.0 mm cleat spacer as included; it does not separately establish whether the weighed figure includes the retail cleats. This reference is not described as a complete assembly with traction pins.

The same manual's [product page 189](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=189) corroborates PD-M820's **546 g without pins** and explicitly identifies four adjustable pins per side. The adjacent **568 g** figure belongs to **PD-M647** and is not assigned to PD-M820. Independently, the older [2017–2018 handbook v2.8, dated 6 February 2018, PDF page 220 / printed page 217](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=220) does give PD-M820 **568 g** under its own pair heading without the later pin/washer exclusion. That differently identified reference is recorded in the description; no pin mass or complete-pedal total is calculated from these figures.

PD-M820's membership comes from the explicit [2021 Saint M820 range, PDF/printed page 45](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=45). Its [EV-4233 factory drawing](https://si.shimano.com/en/pdfs/ev/PD-M820-4233/EV-PD-M820-4233.pdf) identifies the real model, separate left/right assemblies, pins and washers. No individual pedal weight is doubled.

## E-type bottom bracket

The [2000 Trade Sales Support Manual, PDF page 22 / printed page 20](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2000_Shimano_Trade_Sales_Support_Manual.pdf#page=22) explicitly identifies **BB-ES70** and **BB-ES70-E**, with a shared **255 g** weight cell across the two models' spindle columns. The exact E-type columns give **113/118 mm spindle options** and **68/73 mm shell widths**; no particular option is identified as weighed. The paired splined crank assemblies and Deore XT/LX columns establish the splined interface and the existing M750/M570 family memberships. The E-type footnote identifies use with bottom-bracket-mounted front derailleurs.

The weight is the published shared model-family reference, not a transferred mass from an adjacent model or a deduction from a crankset. It remains explicitly unspecified by weighed spindle length, shell or thread. The [existing BB-ES70 record](../data/components/shimano-bb-es70.json) and its 255 g reference are unchanged.

The adjacent square-taper BB-UN52/BB-UN52-E and BB-UN40 variants also have shared weight cells, but no uniquely weighed spindle length. Their existing null weights remain unchanged under the [square-taper guidelines](weights-guidelines.md#bottom-brackets).

## Unresolved evidence

PD-M8040 remains unadded in this pass. The 2018 Trade Sales Support Manual's [product page 288](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2018_TSS_MANUAL_EN.pdf#page=288) prints **460 g SM / 503 g ML**, while its [specification page 411](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2018_TSS_MANUAL_EN.pdf#page=411) prints **469 g SM / 514 g ML** under the pair heading. Pin-length or other configuration differences are not established for those figures, so the same-publication discrepancy remains unresolved. No retailer or undated figure is used to select a preferred mass.

## Verification

A baseline audit requires exactly these three new records, byte-for-byte preservation of all existing data, already established field names, real model identities, exact weights/configurations and sourced group memberships. Catalogue/schema validation, synthetic catalogue unit tests and documentation checks cover the data. After committing, generated pages, search entries, static API output and Git-derived sitemap dates are checked. Browser tests retain their functionality focus; no new data assertions are added to Playwright.
