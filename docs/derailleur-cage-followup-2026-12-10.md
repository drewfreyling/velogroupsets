# Rear-derailleur cage review — 10 December 2026

This pass fills **35 missing `specifications.cage` values**: 12 Shimano, 22 Campagnolo and one microSHIFT record. It uses the existing schema field. Model numbers, IDs, memberships, weights, capacities and sprocket limits remain unchanged.

## Shimano codes

Shimano's explicit **Short cage** descriptions are recorded as **SS**, matching the shared cage terminology. A cage code is not added to the model number. GS and SGS are taken directly from the manufacturer headings, not inferred from capacity or pulley spacing.

| Existing model                                     | Cage | Evidence                                                                                                                                                                                                                     |
| -------------------------------------------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [RD-1055](../data/components/shimano-rd-1055.json) | SS   | [T-6B, February 1992](https://si.shimano.com/en/pdfs/si/T-6B/SI-T-6B-000-00-ENG.pdf), explicitly “Short cage”                                                                                                                |
| [RD-A550](../data/components/shimano-rd-a550.json) | SS   | Same T-6B sheet identifies the base model as short cage and RD-A550-GS separately; [1025D drawing](https://si.shimano.com/en/pdfs/ev/RD-A550-1025/EV-RD-A550-1025D.pdf) explicitly labels SS / Short Cage and GS / Long Cage |
| [RD-A250](../data/components/shimano-rd-a250.json) | SS   | [0951 drawing](https://si.shimano.com/en/pdfs/ev/RD-A250-0951/EV-RD-A250-0951.pdf), exact Exage Motion model explicitly “Short Cage”                                                                                         |
| [RD-M570](../data/components/shimano-rd-m570.json) | SGS  | [1797B drawing](https://si.shimano.com/en/pdfs/ev/RD-M570-1797/EV-RD-M570-1797B.pdf), exact nine-speed model explicitly SGS / Super Long Cage                                                                                |
| [RD-MC12](../data/components/shimano-rd-mc12.json) | GS   | [1430B drawing](https://si.shimano.com/en/pdfs/ev/RD-MC12-1430/EV-RD-MC12-1430B.pdf), exact seven-speed model explicitly GS / Long Cage                                                                                      |
| [RD-MC32](../data/components/shimano-rd-mc32.json) | SGS  | [1466B drawing](https://si.shimano.com/en/pdfs/ev/RD-MC32-1466/EV-RD-MC32-1466B.pdf), explicit SGS heading                                                                                                                   |
| [RD-MC34](../data/components/shimano-rd-mc34.json) | SGS  | [1537 drawing](https://si.shimano.com/en/pdfs/ev/RD-MC34-SGS-1537/EV-RD-MC34-SGS-1537.pdf), explicit SGS heading; existing conflicting capacity references remain unresolved                                                 |
| [RD-MC36](../data/components/shimano-rd-mc36.json) | SGS  | [1538 drawing](https://si.shimano.com/en/pdfs/ev/RD-MC36-SGS-1538/EV-RD-MC36-SGS-1538.pdf), explicit SGS heading                                                                                                             |
| [RD-MC38](../data/components/shimano-rd-mc38.json) | SGS  | [1630 drawing](https://si.shimano.com/en/pdfs/ev/RD-MC38-SGS-1630/EV-RD-MC38-SGS-1630.pdf), explicit SGS heading                                                                                                             |

The remaining three Shimano entries expose short-cage references already stated in their curated descriptions and sources:

- [RD-6200](../data/components/shimano-rd-6200.json): **SS**, the existing 190 g short reference, distinct from RD-6210.
- [RD-6207](../data/components/shimano-rd-6207.json): **SS**, the existing 195 g short reference, distinct from the separately catalogued RD-6207-GS.
- [RD-A105](../data/components/shimano-rd-a105.json): **SS**, already named short cage and carrying `cage_description: "Short cage"`. That older field remains for API compatibility.

## Campagnolo descriptions

These records already identify a specific short, medium or long assembly in their names or weight descriptions. The same selected reference is now exposed in the cage field, retaining the existing source citations and manufacturer wording. Shimano-style codes are not assigned to Campagnolo models.

| Cage   | Existing models                                                                                                          |
| ------ | ------------------------------------------------------------------------------------------------------------------------ |
| Short  | RD-08CH, RD-08RE, RD-09AT, RD-09CH, RD-09RE, RD-09VL, RD-31VL, RD-41AT, RDI11AV, RDI11MI, RD17-POB1S, RD7-MIXS, RD7-XEXS |
| Medium | RD17-POB1M, RD18-CEB1M, RD7-MIXM, RD7-XEXM                                                                               |
| Long   | RD-09RA3, RD-11RA3, RD7-COXL, RD7-RAXL, RD7-CP9L                                                                         |

The [1997 assembly review](campagnolo-1997-specifications.md) and [component coverage review](campagnolo-component-coverage.md) document the earlier selected assemblies and their exact manufacturer codes. The existing records retain those original citations. The original [2008 product catalogue](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2008_Campagnolo%20product%20catalogue.pdf) explicitly separates Mirage short/medium on PDF spread 18, Xenon short/medium on spread 21, and the three long-cage Triple models on spread 23. The [2017 product catalogue, spread 38 / printed 120](https://www.campagnolo-sirer.cz/img/cms/Produktove_katalogy_Campagnolo/2017_Campagnolo%20product%20catalogue.pdf#page=38) separates Potenza short/medium. These table rows were visually checked; their existing weight-reference mappings are unchanged.

## microSHIFT reference

[RD-M62L](../data/components/microshift-rd-m62l.json) gains **Long**, explicitly stated for the exact ten-speed model in the [2025 manufacturer catalogue, PDF spread 11 / printed page 18](https://www.microshift.com/wp-content/uploads/2024/09/Microshift-2025-Catalog-20240911.pdf#page=11). The older RD-M6205GM medium-cage description is not transferred to the revised RD-M6205GM-B: these have separate model codes and different published capacity references, and the reviewed B-version row does not state a cage length.

## Deliberate unknowns

Missing scalar cage values fall from **158 to 123** across 492 rear derailleurs. Shimano falls from 65 to 53; Campagnolo from 53 to 31; microSHIFT from two to one. These remaining gaps include records that deliberately cover more than one cage option.

Generic RD-M550, RD-M650, RD-M735, RD-M739, RD-M750, RD-M810, RD-M950 and RD-MC31-CH records retain their unselected cage state. Their separately catalogued variants and existing option lists remain intact. Modern GRX and road models without a manufacturer cage code are not assigned one from their capacity. SRAM family records retain their separate `weight_reference_cage` and `cage_variants` metadata; a sample weight's cage does not select a cage for the whole family.

A before/after audit allows only the cage field and the reviewed Shimano/microSHIFT citations to change. Application code, schema definitions and tests are unchanged. Existing public modification dates and sitemap `lastmod` continue to derive from Git history, and deployment remains manual.
