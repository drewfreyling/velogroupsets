# Earlier Shimano road caliper follow-up

Reviewed on **2 December 2026**, following the [later-generation caliper review](shimano-road-caliper-specifications.md). This batch adds **15 missing model records**, including **nine qualified manufacturer weight references**. Six new records retain unknown weights. It also fills **28 control/material fields across the existing BR-6700 and BR-5700 records**.

Original manufacturer tables were checked in rendered PDFs. New direct-mount position codes are actual manufacturer model identifiers. Standard calipers retain one model record with a pair basis; no pair weight is divided and no front/rear sum is calculated. Existing identities, memberships, primary technical documents, weights and weight configurations are preserved.

## Added models

| Model                                                    |          Weight | Basis | Primary manufacturer specification                                                                                     |
| -------------------------------------------------------- | --------------: | ----- | ---------------------------------------------------------------------------------------------------------------------- |
| [BR-9000](../data/components/shimano-br-9000.json)       |           297 g | Pair  | [2017, PDF p. 149](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=149) |
| [BR-9010-F](../data/components/shimano-br-9010-f.json)   |           153 g | Front | [2017, PDF p. 149](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=149) |
| [BR-9010-R](../data/components/shimano-br-9010-r.json)   |           127 g | Rear  | [2017, PDF p. 150](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=150) |
| [BR-9010-RS](../data/components/shimano-br-9010-rs.json) |           149 g | Rear  | [2017, PDF p. 150](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=150) |
| [BR-5810-F](../data/components/shimano-br-5810-f.json)   |           174 g | Front | [2017, PDF p. 152](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=152) |
| [BR-5810-R](../data/components/shimano-br-5810-r.json)   |           176 g | Rear  | [2017, PDF p. 152](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=152) |
| [BR-5810-RS](../data/components/shimano-br-5810-rs.json) |           175 g | Rear  | [2017, PDF p. 152](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=152) |
| [BR-5710-F](../data/components/shimano-br-5710-f.json)   |           189 g | Front | [2013, PDF p. 89](https://productinfo.shimano.com/pdfs/product/archive/2013-2014_Specifications_v018_en.pdf#page=89)   |
| [BR-5710-R](../data/components/shimano-br-5710-r.json)   |           177 g | Rear  | [2013, PDF p. 89](https://productinfo.shimano.com/pdfs/product/archive/2013-2014_Specifications_v018_en.pdf#page=89)   |
| [BR-7900](../data/components/shimano-br-7900.json)       | Not yet sourced | Pair  | [2011, PDF p. 90](https://productinfo.shimano.com/pdfs/product/archive/2011_SPECIFICATION.pdf#page=90)                 |
| [BR-4600](../data/components/shimano-br-4600.json)       | Not yet sourced | Pair  | [2014, PDF p. 118](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=118) |
| [BR-3500](../data/components/shimano-br-3500.json)       | Not yet sourced | Pair  | [2014, PDF p. 118](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=118) |
| [BR-2400](../data/components/shimano-br-2400.json)       | Not yet sourced | Pair  | [2014, PDF p. 118](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=118) |
| [BR-R451](../data/components/shimano-br-r451.json)       | Not yet sourced | Pair  | [2017, PDF p. 152](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=152) |
| [BR-R650](../data/components/shimano-br-r650.json)       | Not yet sourced | Pair  | [2017, PDF p. 151](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=151) |

The nine known weights refer to **complete factory assemblies with standard R55C4 pads and mounting bolts**. The selected mounting-bolt/nut length is not identified. Under-bottom-bracket caliper references exclude the separate required SM-CB90 inline adjuster. No accessory weight is deducted to produce a caliper figure.

BR-9000's **297 g** is explicitly a **pair** reference. BR-9010-F/R/RS, BR-5810-F/R/RS and BR-5710-F/R have separate, manufacturer-identified position references. Their single-caliper weights are not doubled into pair totals. BR-7900 and the other unknown pair records keep `weight_g: null` until a compliant complete-pair reference is found.

## Membership evidence

- **BR-7900** is shown as shared hardware for mechanical 7900 and electronic 7970 in the original [2011 line-up chart, PDF p. 23](https://productinfo.shimano.com/pdfs/product/archive/2011_LINE-UP_CHART.pdf#page=23). This page is an image scan and was visually checked; its empty extracted body text is not treated as missing evidence.
- **BR-9000 and the BR-9010 family** follow the [2014–2015 mechanical chart, PDF p. 47](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Line-up_chart_all_v016_en.pdf#page=47) and [9070 chart, PDF p. 48](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Line-up_chart_all_v016_en.pdf#page=48). Those charts name the F/R options. The later RS variant is independently named in the Dura-Ace specification columns and the BR-9010 installation family; it is not claimed to appear in the earlier charts.
- **BR-5810-F/R/RS** are explicitly labelled front-fork, under-bottom-bracket and rear-seatstay options in the [2016–2017 105 5800 chart, PDF p. 58](https://productinfo.shimano.com/pdfs/product/archive/2016-2017_Line-up_chart_v017_en.pdf#page=58).
- **BR-5710-F/R** are the period 105 direct-mount alternatives alongside **BR-5700-S/L** in the [2013–2014 table, PDF p. 89 / printed p. 86](https://productinfo.shimano.com/pdfs/product/archive/2013-2014_Specifications_v018_en.pdf#page=89). Their 189/177 g figures are explicitly per caliper; neither is assigned to the BR-5700 standard pair.
- **BR-4600, BR-3500 and BR-2400** have exact model/series columns in the 2014–2015 handbook and explicit membership in the corresponding [Tiagra chart, PDF p. 57](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Line-up_chart_all_v016_en.pdf#page=57), [Sora chart, PDF p. 59](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Line-up_chart_all_v016_en.pdf#page=59) and [Claris chart, PDF p. 61](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Line-up_chart_all_v016_en.pdf#page=61).
- **BR-R451** is explicitly offered as a long-reach option in those same three charts. **BR-R650** is explicitly offered in the [5800 chart, PDF p. 58](https://productinfo.shimano.com/pdfs/product/archive/2016-2017_Line-up_chart_v017_en.pdf#page=58). They retain Shimano's non-series identity rather than receiving an invented Tiagra/Sora/Claris/105 model name.

[DM-BR0003-09](https://si.shimano.com/en/pdfs/dm/BR0003/DM-BR0003-09-ENG.pdf#page=5) documents the direct-mount families, dedicated pad holders, front/rear fixing hardware and inline-adjuster requirement. A rear assembly is not treated as interchangeable with a front assembly merely because the family name matches.

## Reference qualifications

### Pad-specific rim widths

The selected standard-pad references use **19–26 mm** rim width. The **19–28 mm** limit is retained only with the named thin carbon-pad option. Period **BR-5710** references name **R55C4-1 Carbon**; the selected 2017 BR-9000/9010 and BR-5810 tables name **R55C4-A Carbon**. The names remain distinct: no unsupported equivalence is invented.

Tyre limits remain separate: the selected BR-9000/9010 references specify **25C**, BR-5810 specifies **28C**, and BR-R451 specifies **32C**. These are the manufacturer's nominal references, not measured clearance for every frame and wheel. BR-R650's selected reference is **28C**, which is not replaced by the other long-reach model's 32C figure.

### BR-5810 reach

All three selected BR-5810 columns leave reach dashed. Each record therefore uses **`reach_mm: null`** with a short explanation. No 49/51 mm value is borrowed from another caliper or inferred from a related model number. The qualified weight and other explicitly documented dimensions remain usable.

### Disputed spring adjustment

The [2014–2015 BR-9010-RS column, PDF p. 116](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=116) and [BR-5810-RS column, PDF p. 118](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=118) mark spring-tension adjustment available. The corresponding [2017–2018 page 150](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=150) and [page 152](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=152) mark it unavailable.

Those two records use **`spring_tension_adjustable: null`**, with both references and an explanation. No undocumented hardware revision is assumed. Their exact weights agree between the reviewed editions, so the independently qualified weight references remain recorded.

### BR-9000 fixing-nut editions

The selected 2017 table separately lists front nut lengths and includes **27 mm**. The older 2014 generic assembly-nut list includes **25 mm** instead. The record retains the selected 2017 front/rear options and a note distinguishing the publications; it does not identify either length as the nut used for the 297 g pair reference.

## Existing BR-6700 and BR-5700 details

The [2011 specification table, PDF/printed p. 90](https://productinfo.shimano.com/pdfs/product/archive/2011_SPECIFICATION.pdf#page=90) supplies **14 fields for each existing model**: cartridge-holder and bumper availability, quick release, shoe-angle and spring adjustment, optional pads, pivot-nut options, five material references and two titanium-fastener flags. BR-6700's spring adjustment is available; BR-5700's is marked unavailable.

At the time of this review BR-6700's weight remained unknown. The [24 December follow-up](shimano-road-caliper-details-and-weight-bases.md) now records its published 317 g with an explicitly inferred pair basis under the owner's clarification. That follow-up also corrects BR-5700's bumper flag to false (matching the cited 2011 table), expands later pad/nut options and adds its published 28 mm tyre limit. BR-5700 keeps its independently sourced **358 g complete-pair** reference. The additional available fixing-nut choices do not change its weighed finish or select a new weight configuration. No tyre or rim-width limit is fabricated from this older table, which does not state those limits.

## Remaining gaps

The six new unknown-weight records require source-backed complete-pair weights with standard pads and mounting bolts. Other caliper variants and older model editions still require review. Known reach, tyre/rim limits, pad options and control features describe their cited publication; they do not establish complete bicycle or lever compatibility.

See the [caliper contract](brake-calipers.md), [caliper weight guidelines](weights-guidelines.md#brake-calipers) and [later-generation review](shimano-road-caliper-specifications.md).
