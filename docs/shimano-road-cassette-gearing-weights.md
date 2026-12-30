# Shimano road cassette weights by gearing

Reviewed on **22 December 2026** against dated Shimano specification handbooks, factory exploded views and manufacturer range charts. This pass adds ten missing gearing-specific weight references across CS-9000, CS-5800, CS-7900 and CS-6700. All pre-existing data files, selected weights and identities remain unchanged. No fields or schemas are added.

## Added weight references

Each reference identifies its exact sprocket range, rear-speed count and complete tooth sequence. Weights include the lockring under the [cassette weight guidelines](weights-guidelines.md#cassettes); no lockring mass is estimated or added.

| Model   | Speeds | Sprocket range | Weight | Catalogue reference                                     |
| ------- | -----: | -------------- | -----: | ------------------------------------------------------- |
| CS-9000 |     11 | 11–25T         |  175 g | [11–25T](../data/components/shimano-cs-9000-11-25.json) |
| CS-9000 |     11 | 11–28T         |  193 g | [11–28T](../data/components/shimano-cs-9000-11-28.json) |
| CS-9000 |     11 | 12–25T         |  189 g | [12–25T](../data/components/shimano-cs-9000-12-25.json) |
| CS-9000 |     11 | 12–28T         |  205 g | [12–28T](../data/components/shimano-cs-9000-12-28.json) |
| CS-5800 |     11 | 11–32T         |  320 g | [11–32T](../data/components/shimano-cs-5800-11-32.json) |
| CS-7900 |     10 | 11–21T         |  159 g | [11–21T](../data/components/shimano-cs-7900-11-21.json) |
| CS-7900 |     10 | 11–23T         |  163 g | [11–23T](../data/components/shimano-cs-7900-11-23.json) |
| CS-7900 |     10 | 11–27T         |  184 g | [11–27T](../data/components/shimano-cs-7900-11-27.json) |
| CS-7900 |     10 | 12–27T         |  189 g | [12–27T](../data/components/shimano-cs-7900-12-27.json) |
| CS-6700 |     10 | 12–25T         |  238 g | [12–25T](../data/components/shimano-cs-6700-12-25.json) |

The existing CS-9000 **165 g at 11–23T**, CS-5800 **269 g at 12–25T** and **284 g at 11–28T**, CS-7900 **180 g at 11–25T** and **187 g at 11–28T**, and CS-6700 **209 g at 11–23T** references remain intact. Equal weights or tooth ranges do not merge different manufacturer models.

## Manufacturer evidence

The [2014–2015 specification handbook v2.0, dated 5 December 2014, PDF page 132 / printed page 129](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=132) provides all four new CS-9000 masses under their exact eleven-sprocket columns. [PDF page 133 / printed page 130](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=133) gives CS-7900's 159 g 11–21T and 163 g 11–23T references, and corroborates CS-5800's 320 g 11–32T and CS-7900's 184 g 11–27T figures.

The [2017–2018 handbook v2.8, dated 6 February 2018, PDF page 179 / printed page 176](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=179) supplies the selected CS-5800 320 g, CS-7900 184/189 g and CS-6700 238 g references, each with its own speed count and complete tooth sequence. Figures are copied from the exact column; none are calculated from individual sprockets or borrowed from CS-R9100, CS-R8000 or another revision.

Factory drawings corroborate each real model, its gearing assemblies and lockrings: [CS-9000, EV-3324B](https://si.shimano.com/en/pdfs/ev/CS-9000-3324/EV-CS-9000-3324B.pdf), [CS-5800, EV-3715A](https://si.shimano.com/en/pdfs/ev/CS-5800-3715/EV-CS-5800-3715A.pdf), [CS-7900, EV-2869A](https://si.shimano.com/en/pdfs/ev/CS-7900-2869/EV-CS-7900-2869A.pdf) and [CS-6700, EV-2924B](https://si.shimano.com/en/pdfs/ev/CS-6700-2924/EV-CS-6700-2924B.pdf).

## Groupset membership

The configurations use the existing models' manufacturer-documented ranges, with the exact gearing options checked independently:

- CS-9000: Dura-Ace 9000 and Di2 9070, [2014–2015 line-up PDF pages 47–48](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Line-up_chart_all_v016_en.pdf#page=47).
- CS-5800: 105 5800, [2014–2015 line-up PDF page 55](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Line-up_chart_all_v016_en.pdf#page=55).
- CS-7900: Dura-Ace 7900 and Di2 7970, [2011 line-up PDF page 23 / printed page 22](https://productinfo.shimano.com/pdfs/product/archive/2011_LINE-UP_CHART.pdf#page=23), whose shared cassette column lists all four new gearings.
- CS-6700: Ultegra 6700, [2011 line-up PDF page 24 / printed page 23](https://productinfo.shimano.com/pdfs/product/archive/2011_LINE-UP_CHART.pdf#page=24), and Di2 6770, [2012–2013 line-up PDF page 46 / printed page 44](https://productinfo.shimano.com/pdfs/product/archive/2012-2013_Line-up_chart_all_v017_public_en.pdf#page=46), both explicitly listing 12–25T.

No membership is inferred from compatibility alone. IDs and slugs append the actual tooth range; model headings and hyperlinks retain the genuine manufacturer model code.

## Unresolved CS-6700 labels

The [2025–2026 handbook v3.5, dated 15 April 2026, PDF page 174 / printed page 171](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=174) lists both **230 g (11–25T)** and **238 g (11–25T)** in the same CS-6700 weight cell. It lists a 12–25T sprocket sequence but does not unambiguously label a weight for it. The duplicated labels remain unresolved: this pass adds no 11–25T reference and does not silently reinterpret either label as 12–25T. The new 12–25T record retains the explicit **238 g** configuration from the dated 2017–2018 table and records the later ambiguity in its description and citations.

## Verification

A baseline audit requires exactly ten new component records, byte-for-byte preservation of every existing data file and no new field names. It checks each model, tooth sequence, speed count, range, weight and membership against the reviewed evidence. Catalogue validation, catalogue unit tests and documentation checks cover the data. After committing, generated component pages, static API assets, search entries, group inventories and Git-derived sitemap dates are checked. Browser tests retain their functionality focus.
