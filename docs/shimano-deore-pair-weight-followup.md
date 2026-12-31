# Shimano Deore control-pair weights — 20 December 2026

This review fills the existing BL-MT60 brake-lever weight and adds the previously omitted SL-M732 shifter pair. It uses the existing schema and original manufacturer catalogue scans already reviewed for the [1987](shimano-mtb-1987.md) and [1989](shimano-mtb-1989.md) inventories. Both cached publications were retrieved on 21 November and visually rechecked for this follow-up.

| Model                                              | Configuration                                                                             | Manufacturer weight | Original source                    |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------- | ------------------: | ---------------------------------- |
| [BL-MT60](../data/components/shimano-bl-mt60.json) | Complete left/right brake-lever pair, 22.2 mm clamps                                      |               310 g | 1987 PDF page 24; 1989 PDF page 27 |
| [SL-M732](../data/components/shimano-sl-m732.json) | Complete left/right seven-speed thumb-shifter set, 22.2 mm clamps, SIS/friction switching |               182 g | 1989 PDF page 24                   |

## BL-MT60 transcription correction

The [original 1987 scan](https://vintagecannondale.com/cannondale/shimano/1987%20Shimano.pdf#page=24), copyright December 1986, prints **11.0 oz (310 g), Pair** for BL-MT60. The earlier catalogue entry and review incorrectly transcribed this as 300 g. The [1989 scan](https://drive.google.com/file/d/1DjMjm22K9deQRXb2jHrivPKqs0Y_FAYr/view), copyright August 1988, page 27, explicitly prints **310 g, Pair** and the same 22.2 mm clamp diameter.

The two original figures agree. The previously recorded conflict is removed, and the canonical weight becomes 310 g. Its description records the transcription correction; all existing citations, model identity, membership, specifications and manufacturer exploded-view link remain intact. Cable and housing inclusion is not established.

## SL-M732 set reference

The 1989 catalogue page 24 identifies SL-M732 at **182 g**, seven-speed SIS/friction switching and a 22.2 mm handlebar clamp. Its Deore XT II component photograph shows the two controls together. The manufacturer's per-model reference therefore qualifies under the [current shifter rule](weights-guidelines.md#shifters), which accepts the figure for a model catalogued as a left/right set.

The weight is used directly as the pair total. It is not doubled, split into sides or relabelled as a calculated figure. The existing Deore XT M732 range gains the exact documented component; no membership is inferred from compatibility. A matching manufacturer-hosted technical-document link was not established in this review, so `technical_document` is explicitly null. The original manufacturer catalogue remains the source for identity, inventory and weight. Cable and housing inclusion and front-speed count are not inferred.

## Boundaries and verification

PD-MT60 remains unknown: its 1989 495 g pair and 1990 412 g pair references do not establish sufficiently matching weighed configurations. No pedal accessories are added or deducted to reconcile them. Individual brake-lever figures are not doubled, and unrelated control-model weights are preserved.

Checks compare the canonical records with the prior revision, confirm that every property already exists, validate catalogue relationships and run the Python suite. Generated API, search, component/group pages and Git-derived sitemap dates are checked along with the existing application/CI functionality suites. No schemas, application code or per-model Playwright assertions are added. Deployment remains manual.
