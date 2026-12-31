# Shimano period-document follow-up — 10 December 2026

This review fills **14 existing null technical-document links** and **four existing null specification values**, across 16 records. No record identities, memberships, fields or schemas are added. All weights and their reference configurations remain unchanged.

## Original Altus AX limits

The manufacturer-hosted [service instruction M-73, November 1981, PDF page 1](https://si.shimano.com/en/pdfs/si/M-73/SI-M-73-000-00-ENG.pdf#page=1) explicitly identifies **RD-AT30**, **FD-AT20** and SL-AT35. Its note gives these limits directly:

| Existing record                                    | Existing field filled              | Value   |
| -------------------------------------------------- | ---------------------------------- | ------- |
| [RD-AT30](../data/components/shimano-rd-at30.json) | Total capacity                     | **28T** |
| RD-AT30                                            | Largest rear sprocket              | **28T** |
| RD-AT30                                            | Smallest rear sprocket             | **13T** |
| [FD-AT20](../data/components/shimano-fd-at20.json) | Maximum front chainring difference | **14T** |

The rear note states that sprockets must be 13–28T and that the combined front/rear tooth difference must not exceed 28T. Page 2 also confirms the 28T largest rear sprocket. These are manufacturer limits, not calculations from compatible freewheels.

The separate 14T statement expressly describes the **front derailleur**. It is used for the original Altus AX FD-AT20, matching the existing 0494A exploded-view identity, and is not transferred to the later Altus A20 revision. RD-AT30's independent maximum front-difference field remains null. Existing primary exploded-view links are retained for both derailleurs.

## Manufacturer drawings linked

Each PDF was downloaded from Shimano's technical-document service and visually checked for its exact model, position or reach variant. The document citation is added to `sources` and the existing null `technical_document` value is filled with the same citation.

| Existing records                                                                                                              | Manufacturer document and checked scope                                                                                                                                                 |
| ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [BL-D800](../data/components/shimano-bl-d800.json)                                                                            | [0379C](https://si.shimano.com/en/pdfs/ev/BL-D800-0379/EV-BL-D800-0379C.pdf), DEL-80 without bracket covers                                                                             |
| [BL-D805](../data/components/shimano-bl-d805.json)                                                                            | [0421B](https://si.shimano.com/en/pdfs/ev/BL-D805-0421/EV-BL-D805-0421B.pdf), DEL-80 with separate right/left bracket covers                                                            |
| [BL-LF10](../data/components/shimano-bl-lf10.json)                                                                            | [0396](https://si.shimano.com/en/pdfs/ev/BL-LF10-0396/EV-BL-LF10-0396.pdf), LF lever and right/left bracket parts                                                                       |
| [BL-PL10](../data/components/shimano-bl-pl10.json)                                                                            | [0222D](https://si.shimano.com/en/pdfs/ev/BL-PL10-POPULAR%20LEVER-0222/EV-BL-PL10-POPULAR%20LEVER-0222D.pdf), Popular lever and fixing parts                                            |
| BR-TC10 [CC-62](../data/components/shimano-br-tc10-cc-62.json) and [CC-75](../data/components/shimano-br-tc10-cc-75.json)     | [0051G, PDF page 1](https://si.shimano.com/en/pdfs/ev/BR-TC10-0051/EV-BR-TC10-0051G.pdf#page=1), front/rear assemblies and explicit 47–62 / 57–75 mm reach table                        |
| BR-TC30 [CC-L62](../data/components/shimano-br-tc30-cc-l62.json) and [CC-L75](../data/components/shimano-br-tc30-cc-l75.json) | [0251E](https://si.shimano.com/en/pdfs/ev/BR-TC30-TOURNEY%20CC%20LINK-0251/EV-BR-TC30-TOURNEY%20CC%20LINK-0251E.pdf), front/rear assemblies with quick release and explicit reach table |
| BR-TS40 [CS-S72](../data/components/shimano-br-ts40-cs-s72.json) and [CS-S79](../data/components/shimano-br-ts40-cs-s79.json) | [0259E](https://si.shimano.com/en/pdfs/ev/BR-TS40-TOURNEY%20CS%20SIMPLE-0259/EV-BR-TS40-TOURNEY%20CS%20SIMPLE-0259E.pdf), explicit 54–72 / 61–79 mm reach table                         |
| [HB-6110 rear](../data/components/shimano-hb-6110-r.json) and [HB-6120 rear](../data/components/shimano-hb-6120-r.json)       | [0667](https://si.shimano.com/en/pdfs/ev/HB-6110_6120%20R-0667/EV-HB-6110_6120%20R-0667.pdf), named small/large flanges and separate five/six-speed axle references                     |
| [HB-7120 front](../data/components/shimano-hb-7120-f.json)                                                                    | [0668](https://si.shimano.com/en/pdfs/ev/HB-7110_7120%20F-0668/EV-HB-7110_7120%20F-0668.pdf), large-flange front hub, 100 mm over-locknut dimension                                     |
| [HB-7120 rear](../data/components/shimano-hb-7120-r.json)                                                                     | [0669](https://si.shimano.com/en/pdfs/ev/HB-7110_7120%20R-0669/EV-HB-7110_7120%20R-0669.pdf), large-flange rear hub, separate five/six-speed axle references                            |

The BR-TS40 drawing names CS-S72 and CS-S79 only. It is not applied to CS-S88. The paired-caliper records retain one model/configuration identity each. Front and rear hubs use their own position-specific drawings; their existing manufacturer model numbers are preserved.

## Verification and limits

A before/after audit requires identical top-level and specification key sets, unchanged source-array prefixes and no value changes outside these document links and four null specifications. Schemas, application/API code and tests are unchanged. Public modification dates and sitemap `lastmod` remain Git-derived; deployment remains manual.

These drawings and instructions do not provide qualifying new weights. No hub mass is inferred by subtracting a skewer, and no single lever is converted into a pair weight. The M-4 document returned by the model search was rejected for this pass: its actual content describes Automatic-5 rather than the reviewed brake-lever assembly.
