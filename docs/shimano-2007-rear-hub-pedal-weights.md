# Shimano 2007 rear derailleur, hub and pedal weights

Reviewed on **29 November 2026**. The original manufacturer scan supplies **six qualified weights**: two filled RD-M971 records and four additional components. Existing positive weights, IDs, primary documents and derailleur limits remain unchanged. OCR located entries; the cited scan pages were checked visually.

| Component | Reference configuration | Weight | Manufacturer evidence |
| --- | --- | ---: | --- |
| [RD-M971-GS](../data/components/shimano-rd-m971-gs.json) | Nine-speed, GS cage, 2007 weight reference | 196 g | [2007 TSS, PDF/printed page 91](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2007_Trade_Sales_Support_Manual.pdf#page=91) and [page 212](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2007_Trade_Sales_Support_Manual.pdf#page=212) |
| [RD-M971-SGS](../data/components/shimano-rd-m971-sgs.json) | Nine-speed, SGS cage, 2007 weight reference | 197 g | Same pages |
| [RD-M761-GS](../data/components/shimano-rd-m761-gs.json) | Deore XT, nine-speed, GS, top-normal spring | 233 g | [2007 TSS, page 101](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2007_Trade_Sales_Support_Manual.pdf#page=101) and page 212 |
| [RD-M761-SGS](../data/components/shimano-rd-m761-sgs.json) | Deore XT, nine-speed, SGS, top-normal spring | 265 g | Same pages |
| [HB-M976](../data/components/shimano-hb-m976.json) | XTR Center Lock front hub, 20 mm through axle, 110 mm O.L.D.; without skewer | 230 g | [2007 TSS, page 93](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2007_Trade_Sales_Support_Manual.pdf#page=93) and page 212 |
| [PD-M970](../data/components/shimano-pd-m970.json) | XTR left/right SPD pedal pair, without cleats | 325 g | [2010 specifications, PDF 143 / printed 188](https://productinfo.shimano.com/pdfs/product/archive/2010_SPECIFICATION.pdf#page=143), corroborated by 2007 page 93 |

## Cage-specific weights and publication dates

The RD-M971 product page explicitly prints **196 g GS** and **197 g SGS**, separately from RD-M970’s figures. The same exact-model/cage weights appear in the specification table. This resolves the [earlier 2009 review’s blank weight cells](shimano-2009.md#derailleur-variants) without transferring another model’s mass.

There is a publication difference in **GS capacity**: the 2007 manual lists **33T**, while the existing RD-M971-GS record cites **35T** from the 2009 table. The new weight description identifies its **2007** reference and retains the independently sourced 2009 limit fields. It does not claim that the earlier publication specifies 35T or that its weight measures a documented later revision. SGS capacity is 43T in both references. No limits are blended across cage variants and no existing capacity is silently overwritten.

The RD-M761 pages independently identify **233 g GS / 265 g SGS**, **33T / 45T capacities**, **34T largest sprocket**, **11T smallest sprocket** and **22T front difference**. [SI-5W00A](https://si.shimano.com/en/pdfs/si/5W00A/SI-5W00A-002-ENG.pdf) corroborates all four limits for each cage. The [exact manufacturer drawing](https://si.shimano.com/en/pdfs/ev/RD-M761-2551/EV-RD-M761-2551.pdf) shows separate GS and SGS cage assemblies. The 2007 Deore XT product spread and table establish M760-family membership. RD-M760 reverse-spring references remain separate; the generic existing ID already selects SGS and is not duplicated.

## Complete hub without skewer

Page 212 explicitly defines hub weights as **without QR (QR weight)** and lists **230 g** for HB-M976. It separately identifies this model as **20 mm through axle**, **110 mm O.L.D.** and 32/36-hole options. The table also prints a parenthesised QR figure beside this through-axle model; it is not subtracted or treated as the hub’s actual fastening assembly. Page 93 independently names HB-M976 as the **20 mm axle front hub**, gives the same **230 g**, and lists quick releases separately from the hub masses.

The [HB-M976 exploded view](https://si.shimano.com/en/pdfs/ev/HB-M976-2578/EV-HB-M976-2578C.pdf) retains the complete factory internal axle, cones and bearings; this is not a stripped-axle weight. The record identifies the 20 mm through-axle design and excludes skewers. The source does not select one weighed spoke-hole variant, so neither 32H nor 36H is invented as the measurement configuration. [SI-26H0A](https://si.shimano.com/en/pdfs/si/26H0A/SI-26H0A-001-ENG.pdf) documents the hub and fork mounting.

## Pedal-pair basis

The 2010 handbook explicitly labels the PD-M970 **325 g** row **Weight(pair)**. The 2007 XTR product page independently states **325 g, w/o cleats**, establishing the selected cleat exclusion without subtracting a cleat mass or doubling an individual pedal. Its [exact drawing](https://si.shimano.com/en/pdfs/ev/PD-M970-2620/EV-PD-M970-2620.pdf) identifies the left/right assemblies. Page 93 establishes XTR M970 membership. This is a complete pedal pair under the [weight guidelines](weights-guidelines.md).
