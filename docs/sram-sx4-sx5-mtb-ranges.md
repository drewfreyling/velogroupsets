# SRAM SX 5 and SX 4 mountain-bike ranges

Reviewed on **30 December 2026**. Adds **two missing MTB groupsets, seven component configurations and four sourced weights**, using existing fields. Every earlier catalogue data file is preserved. Totals become **eight manufacturers, 369 groupsets and 3,253 components**.

| Range                                                       | Recorded reference year | Starter inventory                                                                         |
| ----------------------------------------------------------- | ----------------------: | ----------------------------------------------------------------------------------------- |
| [SX 5 nine-speed](../data/groupsets/sram-sx5-9-speed.json)  |                    2005 | Long and Medium rear derailleurs; indexed 3×9 Shorty twist-control pair                   |
| [SX 4 eight-speed](../data/groupsets/sram-sx4-8-speed.json) |                    2005 | Long and Medium rear derailleurs; indexed 3×8 Half Pipe twist and Uni-Lever trigger pairs |

## Manufacturer dates and range identities

The original [New Technical Specifications 2006, publication 2011 E](https://nuxx.net/files/bicycle/sram/NewTechSpecifications_MY06.pdf#page=2) explicitly states **Released February 2005**, copyright 2005. The recorded year follows that publication date, rather than inferring an introduction in the 2006 marketing model year. It establishes presence by February 2005; a precise first retail introduction is not asserted. The preceding MY2005 technical-news book, released February 2004, was also checked and did not establish an earlier SX 4/SX 5 reference.

The original manufacturer PDF preserved by nuxx.net was downloaded and matched the previously preserved copy byte-for-byte. Its [MTB contents, PDF p. 3 / printed p. 1](https://nuxx.net/files/bicycle/sram/NewTechSpecifications_MY06.pdf#page=3), explicitly name both rear-derailleur families, SX 5 twist controls and SX 4 twist/trigger controls. These named inventories establish membership independently from compatibility.

Public model names remain **SX 5** and **SX 4**. The manual does not print individual numerical complete-assembly codes for these references. Canonical IDs distinguish actual cages and control configurations without inventing part numbers. Both remain separate from the existing later X-5 and X-4 references; no unverified renaming or hardware equivalence is imposed. A matching manufacturer-hosted technical-document URL was not established, so `technical_document` is explicitly null and the original technical manual remains cited in `sources`.

## Rear derailleurs

The [exact table, PDF p. 19 / printed p. 17](https://nuxx.net/files/bicycle/sram/NewTechSpecifications_MY06.pdf#page=19), gives every limit directly:

| Family | Selected rear speeds | Other documented rear option | Long / Medium capacity | Largest / smallest sprocket | Maximum front difference |
| ------ | -------------------: | ---------------------------: | ---------------------- | --------------------------- | -----------------------: |
| SX 5   |                    9 |                            8 | 45T / 37T              | 34T / 11T                   |                      22T |
| SX 4   |                    8 |                            7 | 45T / 37T              | 34T / 11T                   |                      22T |

The manufacturer labels cages **Long** and **Medium**; no Shimano SS/GS codes are assigned. Both Long references explicitly weigh **309 g**, while both Medium cells say **N/A** and stay null. The later [MY2008 Rev. A table, released March 2007, PDF p. 25 / printed p. 23](https://nuxx.net/files/bicycle/sram/NewTechSpecifications_RoadMTB_MY08_RevA.pdf#page=25), still names SX 4 and repeats Long **309 g**, Medium **N/A**, the same limits and the same construction. Its separately named X5 column is not used as an SX 5 identity or weight reference.

## Complete control pairs and weights

| Reference                                                                                         | Source columns                                                                                                                                              |           Pair weight |
| ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------: |
| [SX 5 Shorty 3×9 twist pair](../data/components/sram-sx5-2005-3x9-twist-control-pair.json)        | [PDF p. 22 / printed p. 20](https://nuxx.net/files/bicycle/sram/NewTechSpecifications_MY06.pdf#page=22): indexed triple-front and nine-speed rear; both N/A |               Unknown |
| [SX 4 Half Pipe 3×8 twist pair](../data/components/sram-sx4-2005-3x8-twist-control-pair.json)     | [PDF p. 24 / printed p. 22](https://nuxx.net/files/bicycle/sram/NewTechSpecifications_MY06.pdf#page=24): front 87 g + eight-speed rear 87 g                 | **174 g, calculated** |
| [SX 4 Uni-Lever 3×8 trigger pair](../data/components/sram-sx4-2005-3x8-trigger-control-pair.json) | [PDF p. 28 / printed p. 26](https://nuxx.net/files/bicycle/sram/NewTechSpecifications_MY06.pdf#page=28): front 130 g + eight-speed rear 130 g               | **260 g, calculated** |

The two sums follow the existing [manufacturer side-weight rule](weights-guidelines.md#shifters). Each record retains `weight_method: "Sum of manufacturer side weights"`, both source model references, both side weights and the arithmetic. Front and rear columns identify the actual inputs; no unpositioned figure is assumed to be per side. The pair's public model number remains SX 4. Its distinct side references qualify that family name with the manufacturer's **Front / Index (3-speed)** and **Rear 1:1 Actuation Ratio (8-speed)** column labels; these are descriptive references, not invented numerical assembly codes. The calculated totals are not presented as directly printed pair weights.

All three controls use `weight_basis: "Pair"`. The selected front references are indexed triples; separate micro-adjust fronts and differently indexed rears are not substituted. SX 5's **65 mm** and SX 4 Half Pipe's **86 mm** lengths are per control. Rear actuation is SRAM 1:1; front-derailleur compatibility is documented separately and does not establish membership of a front derailleur in either inventory. The manual lists a nine-speed SX 4 twist option, but the selected SX 4 inventory matches its rear derailleurs' eight-speed reference.

Cassettes, chains, cranks, front derailleurs and brakes need explicit range-membership evidence before expanding these starter inventories. Validation covers the existing schemas, all four RD limits, pair calculations, source links, generated HTML/API/search/comparison, both groupset entries on SRAM's manufacturer page and Git-derived sitemap dates. Browser tests remain focused on functionality, and website deployment remains manual.
