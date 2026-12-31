# Campagnolo and microSHIFT BCD and weight follow-up

Reviewed on **29 November 2026**. This batch fills **12 numerical BCD references** and **four front-derailleur weights** in existing component records. Identities, groupset memberships, primary technical documents and other weight references are preserved.

## microSHIFT Sword mounting dimensions

Exact manufacturer model pages establish the installed chainring mounting dimensions:

| Catalogue record                                                  | BCD                                               | Manufacturer specification                                                  |
| ----------------------------------------------------------------- | ------------------------------------------------- | --------------------------------------------------------------------------- |
| [FC-G7000-46](../data/components/microshift-fc-g7000-46.json)     | 110 mm outer / 80 mm inner, asymmetric            | [Sword 46/29T double](https://www.microshift.com/models/fc-g7000-46/)       |
| [FC-G7000-40](../data/components/microshift-fc-g7000-40.json)     | 110 mm, asymmetric                                | [Sword 40T single](https://www.microshift.com/models/fc-g7000-40/)          |
| [FC-G7900-4670](../data/components/microshift-fc-g7900-4670.json) | 110 mm outer / 80 mm inner, asymmetric, four-bolt | [Sword Black 46/29T double](https://www.microshift.com/models/fc-g7900-46/) |
| [FC-G7900-4870](../data/components/microshift-fc-g7900-4870.json) | 110 mm outer / 80 mm inner, asymmetric, four-bolt | [Sword Black 48/31T double](https://www.microshift.com/models/fc-g7900-48/) |
| [FC-G7900-4070](../data/components/microshift-fc-g7900-4070.json) | 110 mm, asymmetric, four-bolt                     | [Sword Black 40T single](https://www.microshift.com/models/fc-g7900-40/)    |
| [FC-G7900-4270](../data/components/microshift-fc-g7900-4270.json) | 110 mm, asymmetric, four-bolt                     | [Sword Black 42T single](https://www.microshift.com/models/fc-g7900-42/)    |

The 170 mm Sword Black records retain their exact edition-specific codes and configurations from the [2025 catalogue review](microshift-2025-expansion.md). The current family pages establish their mounting patterns; their 172.5 mm product-page weights are not transferred to the existing 170 mm records. The single-ring records identify the installed ring's 110 mm circle rather than assuming an installed inner ring. The Sword Black single-ring page explicitly says it is not compatible with double chainrings; no conversion claim is imported from the different original Sword crankset.

Crank weights remain null: this review does not establish the required bottom-bracket exclusion for the published figures. Available bottom-bracket dimensions or a separately sold bottom bracket are not a deduction from a crankset mass.

## Campagnolo 2015 four-arm cranksets

The original [Campagnolo 2015 Product Catalogue](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2015_Campagnolo%20product%20catalogue.pdf) specifies **112 mm for the small chainring and 145 mm for the large chainring**, for every listed 50/34T, 52/36T and 53/39T combination. These are two simultaneous mounting circles, not alternative BCD options.

| Records                                                                                                                          | Original catalogue evidence                     |
| -------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| [FC15-SR040CT](../data/components/campagnolo-fc15-sr040ct.json), [FC15-SR062CT](../data/components/campagnolo-fc15-sr062ct.json) | Super Record, printed pp. 54–55 / PDF spread 22 |
| [FC15-RE040C](../data/components/campagnolo-fc15-re040c.json), [FC15-RE062C](../data/components/campagnolo-fc15-re062c.json)     | Record, printed pp. 58–59 / PDF spread 24       |
| [FC15-CH040C](../data/components/campagnolo-fc15-ch040c.json), [FC15-CH062C](../data/components/campagnolo-fc15-ch062c.json)     | Chorus, printed pp. 62–63 / PDF spread 26       |

The technology spread on printed pp. 24–25 / PDF spread 7 also illustrates the asymmetric four-arm spider and eight ring-fixing holes. Records use `bolt_circle_diameters_mm: [145, 112]` and describe the four-arm spider. No ambiguous per-ring/total bolt-count field is added.

The review inspected the original manufacturer publication preserved by the Campagnolo distributor, including the group-specific spreads, rather than distributor commentary. The existing [dealer-catalogue source review](dealer-catalogues.md) already records this publication. Existing assembly-code citations map the exact FC15 configurations; primary technical-document links remain on Campagnolo's manufacturer host. The later manufacturer [11-speed crankset manual](https://media.campagnolo.com/seecommerce/original/C-FC-CENTAUR-BLACK-11S-TM1EN) is search-indexed with matching dimensions but returned HTTP 503 during direct retrieval, so it is not added as newly reviewed source evidence.

These dimensions are not copied to older five-arm cranksets, Potenza revisions or later wireless systems. The group-level crank weights in the 2015 publication do not identify a sufficiently precise weighed length/ring configuration for these six records, so those weights remain unknown.

## Campagnolo twelve-speed front-derailleur weights

| Record                                                            | Weight | Reference                                                                                                                                    |
| ----------------------------------------------------------------- | -----: | -------------------------------------------------------------------------------------------------------------------------------------------- |
| [FD19-SR12B](../data/components/campagnolo-fd19-sr12b.json)       |   79 g | [Super Record mechanical manufacturer specifications](https://www.campagnolo.com/us-en/super-record-front-derailleur/CFDSUPERRECORD12S.html) |
| [FD19-RE12B](../data/components/campagnolo-fd19-re12b.json)       |   81 g | [Record mechanical manufacturer specifications](https://www.campagnolo.com/us-en/record-front-derailleur/CFDRECORD12S.html)                  |
| [FD20-CH12B](../data/components/campagnolo-fd20-ch12b.json)       |   87 g | [Chorus mechanical manufacturer specifications](https://www.campagnolo.com/us-en/chorus-front-derailleur/CFDCHORUS12S.html)                  |
| [FD19-SR12BEPS](../data/components/campagnolo-fd19-sr12beps.json) |  132 g | [Super Record EPS manufacturer specifications](https://www.campagnolo.com/us-en/super-record-eps-front-derailleur/CFDSUPERRECORDEPS12S.html) |

All four product pages were retrieved directly and explicitly publish these weights. The existing identities describe twelve-speed braze-on assemblies; each weight description retains that mount. No clamp diameter is invented, no clamp-adapter assembly is substituted, and the EPS mass is not assigned to the mechanical component or treated as a complete EPS-system weight.

The current wireless product page's 160 g is not assigned to the existing original FD23 record: the catalogue distinguishes its original mounting configuration from the later FD01 revision. This review does not establish that the current page describes that exact older assembly. Conflicting microSHIFT ADVENT catalogue-edition weights also remain unresolved.
