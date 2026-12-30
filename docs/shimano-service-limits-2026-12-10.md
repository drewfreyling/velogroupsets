# Shimano service-sheet limits — 10 December 2026

This review fills **seven existing null specification values across four component records**, using manufacturer-hosted service instructions. Record and specification key sets, identities, memberships, weights, weight configurations and primary technical-document links are unchanged. No schema or application changes are introduced.

## Limits filled

| Existing record                                    | Existing fields filled                                                                                                            | Manufacturer source                                                                                                                                      |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [RD-M330](../data/components/shimano-rd-m330.json) | Total capacity **39T**; largest rear sprocket **30T**; smallest rear sprocket **11T**; maximum front chainring difference **20T** | [SI-R610B, PDF p. 1](https://si.shimano.com/en/pdfs/si/R610B/SI-R610B-000-00-ENG.pdf#page=1), rear-derailleur specification table                        |
| [RD-M730](../data/components/shimano-rd-m730.json) | Maximum front chainring difference **20T**                                                                                        | [SI-P-30, PDF p. 1](https://si.shimano.com/en/pdfs/si/P-30/SI-P-30-000-00-ENG.pdf#page=1), rear-derailleur capacity statement                            |
| [RD-MT60](../data/components/shimano-rd-mt60.json) | Maximum front chainring difference **20T**                                                                                        | [SI-P-41, PDF p. 1](https://si.shimano.com/en/pdfs/si/P-41/SI-P-41-000-00-ENG.pdf#page=1), rear-derailleur capacity statement                            |
| [FD-A451](../data/components/shimano-fd-a451.json) | Maximum front chainring difference **14T**                                                                                        | [SI-R-36, June 1988, PDF p. 1](https://si.shimano.com/en/pdfs/si/R-36/SI-R-36-000-00-ENG.pdf#page=1), explicit 3–14T front-gear-difference specification |

## Model and configuration boundaries

SI-R610B explicitly names the original seven-speed **RD-M330**. [SI-R710B, PDF p. 1](https://si.shimano.com/en/pdfs/si/R710B/SI-R710B-000-00-ENG.pdf#page=1) separately identifies **RD-M330-8** and prints the same four limits. The latter is retained as corroboration, not an assertion that the two revisions have identical speed ratings or interchangeable parts. No cage or speed field is introduced in this run.

SI-P-30 and SI-P-41 expressly give a rear derailleur's front-chainring difference; these figures are not copied from a front derailleur or calculated from a crankset. Both sheets condition their stated capacities on the B-tension adjustment bolt being completely tightened. The existing fork-end conditions on largest-sprocket limits remain in the records. RD-M730's existing 265 g SGS reference from the newer dated 1989 catalogue is preserved; the older instruction's 268 g figure is not substituted for it.

SI-R-36 identifies FD-A451 and FD-A351 together and lists a 3–14T front-gear difference. Only FD-A451's existing null maximum is filled; no weight, clamp size or mount selection is inferred.

## Deliberate unknowns and checks

The reviewed FD-M730, FD-MT60, FD-M732 and FD-MT62 sheets distinguish round-chainring and Biopace capacities. Their unconditional maximum fields remain null rather than selecting the larger conditional figure. RD-MC16's conflicting period total-capacity figures also remain unresolved; another undated instruction does not resolve the dated-publication discrepancy.

The source PDFs were downloaded and their model headings and numerical tables visually checked. A before/after audit verifies identical record/specification key sets, preserved source-array prefixes and changes limited to these seven null values and appended citations. Catalogue validation/tests, generated API and page checks, relevant desktop/mobile browser checks, the production read-only suite and the Worker dry run cover publication. Modification dates and sitemap `lastmod` remain Git-derived. Deployment remains manual.
