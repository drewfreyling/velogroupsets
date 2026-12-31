# Shimano road crank weights by gearing

> Historical source review. On 23 December 2026 these gearing-specific records were [consolidated into one component per model](crankset-gearing-consolidation.md). The publication figures below remain source history; links now open the canonical model, whose selected weight uses 50/34T. Do not recreate separate components for these tooth combinations.

Reviewed on **22 December 2026** against Shimano's dated specification handbooks, exact factory drawings and manufacturer range charts. Nine additional gearing configurations fill missing weight references for five existing road crank models. FC-R9100's existing 53/39T reference is updated to its newer manufacturer figure, and two power-meter references gain their older publication figures and dates. No fields or schemas are introduced.

## Additional weight configurations

Every figure below identifies **170 mm arms**, includes both chainrings and explicitly **excludes the bottom bracket**. The handbook labels the weight row **“Average weight (g) (170 mm, w/o bottom bracket)”**. These are direct manufacturer averages; no mass is estimated from another gearing or arm length. Each record retains the actual manufacturer model number and has **110 mm BCD**.

| Manufacturer model | Chainrings |  Weight | Canonical model (consolidated)                             |
| ------------------ | ---------- | ------: | ---------------------------------------------------------- |
| FC-R9200           | 52/36T     |   692 g | [170 mm, 52/36T](../data/components/shimano-fc-r9200.json) |
| FC-R9200           | 54/40T     |   714 g | [170 mm, 54/40T](../data/components/shimano-fc-r9200.json) |
| FC-R8100           | 52/36T     |   711 g | [170 mm, 52/36T](../data/components/shimano-fc-r8100.json) |
| FC-R9100           | 50/34T     |   614 g | [170 mm, 50/34T](../data/components/shimano-fc-r9100.json) |
| FC-R9100           | 52/36T     |   624 g | [170 mm, 52/36T](../data/components/shimano-fc-r9100.json) |
| FC-R8000           | 50/34T     |   674 g | [170 mm, 50/34T](../data/components/shimano-fc-r8000.json) |
| FC-R8000           | 53/39T     |   690 g | [170 mm, 53/39T](../data/components/shimano-fc-r8000.json) |
| FC-R7000           | 52/36T     | 742.6 g | [170 mm, 52/36T](../data/components/shimano-fc-r7000.json) |
| FC-R7000           | 53/39T     | 757.8 g | [170 mm, 53/39T](../data/components/shimano-fc-r7000.json) |

The source is **2025–2026 Specifications v3.5, dated 15 April 2026**. [PDF page 165 / printed page 162](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=165) contains the exact FC-R9200, FC-R8100 and FC-R9100 columns. [PDF page 166 / printed page 163](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=166) contains FC-R8000 and FC-R7000. Published decimal precision is retained for the two 105 references.

## Dated manufacturer figures

The [2017–2018 handbook v2.8, dated 6 February 2018, PDF page 170 / printed page 167](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=170) uses the same **170 mm, without BB** basis. Applying the [newest dated manufacturer-publication rule](weights-guidelines.md#recording-a-weight):

| Identical reference configuration                        | Older figure, 6 February 2018 | Newer figure, 15 April 2026 | Treatment                                                                                               |
| -------------------------------------------------------- | ----------------------------: | --------------------------: | ------------------------------------------------------------------------------------------------------- |
| FC-R9100, 170 mm, 53/39T, without BB                     |                         621 g |                       626 g | Update the existing record to 626 g; preserve its ID, slug, model, configuration and technical document |
| FC-R9100, 170 mm, 50/34T, without BB                     |                         609 g |                       614 g | New gearing reference uses 614 g and retains the older figure/date in its description                   |
| FC-R9100-P, 170 mm, 50/34T, with power meter, without BB |                         679 g |                       685 g | Existing 685 g is preserved; clarify both publication figures and dates                                 |
| FC-R9100-P, 170 mm, 53/39T, with power meter, without BB |                         691 g |                       696 g | Existing 696 g is preserved; clarify both publication figures and dates                                 |

The power-meter figures are in the [2025–2026 handbook's separate FC-R9100-P column, PDF page 170 / printed page 167](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=170). Each affected `weight_description` names the older figure and date, and citations to both editions are retained. The FC-R9100 52/36T reference comes from its explicitly labelled **624 g** cell; the older 621 g 53/39T figure is not relabelled as another gearing.

The existing FC-R9200 50/34T **685 g**, FC-R8100 50/34T **700 g**, FC-R8000 52/36T **681 g** and FC-R7000 50/34T **713.4 g** references remain unchanged. The two reviewed older/newer Ultegra R8000 editions agree at 674 g for 50/34T and 690 g for 53/39T.

## Assemblies and group references

These exact factory drawings identify the original models, 170 mm arms, matched ring combinations and 110 mm BCD:

- [FC-R9200, EV-4809A](https://si.shimano.com/en/pdfs/ev/FC-R9200-4809/EV-FC-R9200-4809A.pdf).
- [FC-R8100, EV-4862A](https://si.shimano.com/en/pdfs/ev/FC-R8100-4862/EV-FC-R8100-4862A.pdf).
- [FC-R9100, EV-4028](https://si.shimano.com/en/pdfs/ev/FC-R9100-4028/EV-FC-R9100-4028.pdf).
- [FC-R8000, EV-4256B](https://si.shimano.com/en/pdfs/ev/FC-R8000-4256/EV-FC-R8000-4256B.pdf).
- [FC-R7000, EV-4331A](https://si.shimano.com/en/pdfs/ev/FC-R7000-4331/EV-FC-R7000-4331A.pdf).

New IDs/slugs add the reference tooth counts, following the existing gearing-configuration convention. `model_number`, component hyperlinks and page headings retain the real model code. Existing model records, URLs and selected configurations are preserved.

Memberships follow the same exact models already documented in the catalogue. The 2025–2026 range charts show [FC-R9200 under Dura-Ace R9200/R9250, PDF page 49](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=49), [FC-R8100 under Ultegra R8100/R8150, page 55](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=55), and [FC-R7000 under 105 R7000, page 67](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf#page=67). The 2017–2018 charts show FC-R9100 under [R9100, page 67](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Line-up_chart_v024_en.pdf#page=67) and [R9150 continuation, page 70](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Line-up_chart_v024_en.pdf#page=70), and FC-R8000 under [R8000, page 73](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Line-up_chart_v024_en.pdf#page=73) and [R8050, page 75](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Line-up_chart_v024_en.pdf#page=75).

The new configurations retain the manufacturer's 11- or 12-speed reference, chainline, Q-factor and four-arm construction from their own columns. Similar nominal weights or BCDs do not establish interchangeability with FC-08, FC-09 or a power-meter model.

## Verification

Baseline checks allow nine new records, the single existing FC-R9100 weight/description/source update, and description/source provenance changes on two existing FC-R9100-P references. All other existing data is preserved byte for byte. Checks cover exact weights and gearing, 170 mm and BB exclusions, existing field names, sourced memberships, catalogue relationships and unit tests, documentation links and generated API/search/component/groupset/sitemap output. Modification dates continue to come from Git history. Browser tests retain their functionality focus.
