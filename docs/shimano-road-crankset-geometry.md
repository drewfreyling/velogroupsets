# Shimano road and gravel crankset follow-up

Reviewed on **1 December 2026** against original manufacturer tables. This batch fills **98 specification gaps across 21 existing cranksets** and adds **six missing Sora and Claris variants**. Existing IDs, memberships, primary technical documents, BCDs, known specifications, weights and weighed configurations are preserved.

## Existing records

The **2021 Trade Sales Support Manual**, PDF/printed page **291** and pages **307–310**, supplies **21 chainlines**, **21 Q-factors**, **21 chain references**, **21 available crank-length lists**, **nine front-speed counts**, **four rear-speed counts** and **one rear-speed option list**. Model headers, geometry, chainring combinations and the individual crank-length availability marks were checked in rendered tables.

- Chainline and Q-factor remain distinct millimetre dimensions. GRX double references are **46.9 mm**, whereas the listed GRX singles are **49.7 mm**; their Q-factor is **151 mm**. These are exact model references, not a family-wide default.
- A front-speed count follows the number of rings in the manufacturer's actual chainring combinations. Every listed combination in a selected column has the same ring count. A list of alternative single-ring sizes does not become a double, and a list of double combinations does not become a triple.
- `available_crank_lengths_mm` records catalogue options. It does not replace `crank_length_mm`, which identifies an existing weighed reference. FC-R9100-P with gears has its own **170/172.5/175 mm** column; the separate power-meter crank without gears has a longer availability list and is not substituted for it.
- **FC-A070** retains its existing seven-speed reference and gains the manufacturer's explicit **7/8-speed options** as `available_rear_speeds: [7, 8]`. It is not silently changed to an eight-speed-only record.
- **FC-7710** gains its **42.5 mm chainline**, **136.3 mm Q-factor**, listed chain sizes and crank-length choices. The rear-speed dash is not converted into a derailleur gearing claim.
- The generic **FC-RX600** record already explicitly selects **FC-RX600-11**. Its gearing and dimensions follow that reference, preserving its ID and selected weight edition. Geometry citations do not replace existing weight references or resolve different weights printed in other editions.

| Existing catalogue model | Exact source column | Chainline (mm) | Q-factor (mm) | Available crank lengths (mm) | Manufacturer page |
| --- | --- | ---: | ---: | --- | --- |
| [FC-RX600](../data/components/shimano-fc-rx600.json) | FC-RX600-11 | 46.9 | 151 | 165, 170, 172.5, 175 | [2021, p. 291](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=291) |
| [FC-RX600-1](../data/components/shimano-fc-rx600-1.json) | FC-RX600-1 | 49.7 | 151 | 165, 170, 172.5, 175 | [2021, p. 291](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=291) |
| [FC-RX600-10](../data/components/shimano-fc-rx600-10.json) | FC-RX600-10 | 46.9 | 151 | 165, 170, 172.5, 175 | [2021, p. 291](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=291) |
| [FC-RX600-11](../data/components/shimano-fc-rx600-11.json) | FC-RX600-11 | 46.9 | 151 | 165, 170, 172.5, 175 | [2021, p. 291](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=291) |
| [FC-RX810-1](../data/components/shimano-fc-rx810-1.json) | FC-RX810-1 | 49.7 | 151 | 170, 172.5, 175 | [2021, p. 291](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=291) |
| [FC-RX810-2](../data/components/shimano-fc-rx810-2.json) | FC-RX810-2 | 46.9 | 151 | 170, 172.5, 175 | [2021, p. 291](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=291) |
| [FC-9000](../data/components/shimano-fc-9000.json) | FC-9000 | 43.5 | 146 | 165, 167.5, 170, 172.5, 175, 177.5, 180 | [2021, p. 307](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=307) |
| [FC-R7000](../data/components/shimano-fc-r7000.json) | FC-R7000 | 43.5 | 146 | 160, 165, 170, 172.5, 175 | [2021, p. 307](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=307) |
| [FC-R8000](../data/components/shimano-fc-r8000.json) | FC-R8000 | 43.5 | 146 | 165, 170, 172.5, 175 | [2021, p. 307](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=307) |
| [FC-R9100](../data/components/shimano-fc-r9100.json) | FC-R9100 | 43.5 | 146 | 165, 167.5, 170, 172.5, 175, 177.5, 180 | [2021, p. 307](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=307) |
| [FC-R9100-P](../data/components/shimano-fc-r9100-p.json) | FC-R9100-P | 43.5 | 146 | 170, 172.5, 175 | [2021, p. 307](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=307) |
| [FC-RS510](../data/components/shimano-fc-rs510.json) | FC-RS510 | 43.5 | 150 | 165, 170, 172.5, 175 | [2021, p. 307](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=307) |
| [FC-4700](../data/components/shimano-fc-4700.json) | FC-4700 | 43.5 | 150 | 165, 170, 172.5, 175 | [2021, p. 308](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=308) |
| [FC-4703](../data/components/shimano-fc-4703.json) | FC-4703 | 45 | 158.8 | 165, 170, 172.5, 175 | [2021, p. 308](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=308) |
| [FC-5703](../data/components/shimano-fc-5703.json) | FC-5703 | 45 | 154.76 | 165, 170, 172.5, 175 | [2021, p. 308](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=308) |
| [FC-5750](../data/components/shimano-fc-5750.json) | FC-5750 | 43.5 | 146 | 165, 170, 172.5, 175 | [2021, p. 308](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=308) |
| [FC-7710](../data/components/shimano-fc-7710.json) | FC-7710 | 42.5 | 136.3 | 165, 167.5, 170, 172.5, 175 | [2021, p. 308](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=308) |
| [FC-CX50](../data/components/shimano-fc-cx50.json) | FC-CX50 | 43.5 | 150 | 170, 172.5, 175 | [2021, p. 308](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=308) |
| [FC-R3000](../data/components/shimano-fc-r3000.json) | FC-R3000 | 43.5 | 150 | 165, 170, 175 | [2021, p. 309](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=309) |
| [FC-A070](../data/components/shimano-fc-a070.json) | FC-A070 | 43.5 | 169 | 165, 170 | [2021, p. 310](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=310) |
| [FC-R2000](../data/components/shimano-fc-r2000.json) | FC-R2000 | 43.5 | 150 | 165, 170, 175 | [2021, p. 310](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=310) |

## Added Sora and Claris cranksets

The exact series/model columns establish groupset membership; membership is not inferred from cross-series compatibility. Shimano's **2022–2023 specification handbook**, PDF pages **177–179** / printed pages **174–176**, independently confirms these identities, mounts, chainrings and dimensions. Chain guards and different spiders remain separate model records.

| New model | Groupset | Front/rear speeds | Chainrings | BCD (mm) | Spider arms | Chain guard | Manufacturer reference |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| [FC-R3030](../data/components/shimano-fc-r3030.json) | Sora R3000 | 3×9 | 50/39/30T | 110 / 74 | 4 | Without | [2022–2023, PDF p. 177](https://productinfo.shimano.com/pdfs/product/archive/2022-2023_Specifications_v035_en.pdf#page=177) |
| [FC-R3030-CG](../data/components/shimano-fc-r3030-cg.json) | Sora R3000 | 3×9 | 50/39/30T | 130 / 74 | 5 | Included | [2022–2023, PDF p. 178](https://productinfo.shimano.com/pdfs/product/archive/2022-2023_Specifications_v035_en.pdf#page=178) |
| [FC-R3000-CG](../data/components/shimano-fc-r3000-cg.json) | Sora R3000 | 2×9 | 50/34T | 110 | 5 | Included | [2022–2023, PDF p. 178](https://productinfo.shimano.com/pdfs/product/archive/2022-2023_Specifications_v035_en.pdf#page=178) |
| [FC-R2030](../data/components/shimano-fc-r2030.json) | Claris R2000 | 3×8 | 50/39/30T | 110 / 74 | 4 | Without | [2022–2023, PDF p. 178](https://productinfo.shimano.com/pdfs/product/archive/2022-2023_Specifications_v035_en.pdf#page=178) |
| [FC-R2030-CG](../data/components/shimano-fc-r2030-cg.json) | Claris R2000 | 3×8 | 50/39/30T | 110 / 74 | 4 | Included | [2022–2023, PDF p. 178](https://productinfo.shimano.com/pdfs/product/archive/2022-2023_Specifications_v035_en.pdf#page=178) |
| [FC-R2000-CG](../data/components/shimano-fc-r2000-cg.json) | Claris R2000 | 2×8 | 50/34T | 110 | 4 | Included | [2022–2023, PDF p. 179](https://productinfo.shimano.com/pdfs/product/archive/2022-2023_Specifications_v035_en.pdf#page=179) |

These six records have **unknown weights**: the reviewed tables do not supply a numerical reference. Their available 165/170/175 mm arms are options, not a selected weighed length. No weight is transferred from a plain crankset to a chain-guard version. The Claris chain reference retains the selected 2021 edition's **HG 8-speed** wording; the later handbook lists a broader HG 8/7/6-speed chain reference without changing the crankset's eight-speed rear application.

Sora **FC-R3030** uses **110/74 mm** BCD and four spider arms; **FC-R3030-CG** uses **130/74 mm** and five arms. The source columns explicitly differ. Sora **FC-R3000-CG** is a five-arm 110 mm double; the existing FC-R3000 identity and dimensions are not replaced. The new Claris variants use their independently listed four-arm interfaces.

### Unresolved Sora triple chainlines

The [2021 table, PDF/printed page 309](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=309) prints **43.5 mm** for both **FC-R3030** and **FC-R3030-CG**. The later handbook prints **45 mm** in the exact [FC-R3030 column, PDF page 177](https://productinfo.shimano.com/pdfs/product/archive/2022-2023_Specifications_v035_en.pdf#page=177) and [FC-R3030-CG column, PDF page 178](https://productinfo.shimano.com/pdfs/product/archive/2022-2023_Specifications_v035_en.pdf#page=178).

The reviewed evidence does not establish a hardware revision or explain that discrepancy. Both new records therefore use **`chainline_mm: null`**, with a source note describing the two figures. They are not presented as an adjustable 43.5–45 mm range, and neither value is selected merely because it appears plausible. Other independently corroborated dimensions remain recorded.

## Remaining gaps

Other manufacturers, model suffixes and older road cranksets still need review. Available lengths and ring choices do not supply a compliant weight, establish bottom-bracket inclusion or prove complete drivetrain compatibility. Existing weight references remain unchanged, including where different catalogue editions list different figures for nominally matching configurations.

See the [catalogue contract](catalogue.md#required-component-and-groupset-details), [preceding MTB geometry review](shimano-mtb-crankset-geometry.md), [BCD review](shimano-crankset-bcd.md) and [crankset weight guidelines](weights-guidelines.md#cranksets).
