# Shimano 2005 hub weight references

**20 December follow-up:** the owner's [hub-weight clarification](shimano-hub-weight-exclusion-followup.md) accepts axle-excluded figures with an applicable without-QR footnote. FH-M800 is now filled at 482 g, repeated in the newer 2006 manual. The original review counts below remain a historical snapshot.

Reviewed on **5 December 2026** against the original Shimano 2005 Trade Sales Support Manual. Table columns, suffixes, weights and the hub-weight legend were checked visually in the scan. This pass fills **two existing hub weights**, adds **one distinct weighted hub model**, and resolves **two brake/bottom-bracket weights** from the preceding audit. Existing positive weights, identities, memberships, primary documents, specifications and source prefixes are preserved.

## Weights added

Page numbers below are **PDF pages**, not the printed page numbers. In this scan, these printed pages are 12 higher than their PDF indices.

| Component                                            | Manufacturer reference                                                                 | Weight | Source                                                                                                                                                                                                                                                                                                                              |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------- | -----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [HB-M510](../data/components/shimano-hb-m510.json)   | 100 mm O.L.D. front hub, L/S reference; without QR                                     |  171 g | [PDF p. 171 / printed 183](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2005_Trade_Sales_Support_Manual.pdf#page=171)                                                                                                                                                                          |
| [FH-M510](../data/components/shimano-fh-m510.json)   | 135 mm O.L.D. rear freehub, L/S reference; without QR                                  |  396 g | Same page                                                                                                                                                                                                                                                                                                                           |
| [HB-M800A](../data/components/shimano-hb-m800a.json) | Saint front hub, 20 mm through axle, 110 mm O.L.D.; without QR                         |  295 g | [PDF p. 170 / printed 182](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2005_Trade_Sales_Support_Manual.pdf#page=170), corroborated by [PDF p. 73 / printed 85](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2005_Trade_Sales_Support_Manual.pdf#page=73) |
| [BB-7703](../data/components/shimano-bb-7703.json)   | Complete Octalink triple BB, 118.5 mm spindle                                          |  217 g | [PDF p. 176 / printed 188](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2005_Trade_Sales_Support_Manual.pdf#page=176)                                                                                                                                                                          |
| [BR-R600](../data/components/shimano-br-r600.json)   | Complete 57-type front/rear pair with standard R55C +1 pads and factory mounting bolts |  380 g | Same page, explicitly labelled F&R                                                                                                                                                                                                                                                                                                  |

## Hub assembly boundaries

The four-star footnote on PDF page 170 states **“Average Weight of FH/HB: without QR (QR weight)”**. The weight rows on both pages 170 and 171 carry that four-star marker. HB-M510's **171 (59) g** therefore means a 171 g hub and a separately listed 59 g QR, not a 230 g hub-only reference. FH-M510's **396 (64) g** similarly means 396 g without the QR. No weight is calculated by subtraction.

The figures are the manufacturer's 2005 references. Existing geometry from older service tables remains attributed to those sources; it is not silently replaced by the 2005 table's flange dimensions. The L/S table entries cover finishes without selecting one weighed finish or spoke-hole variant. Available holes are not treated as weighed hole counts.

### Exact Saint model

Both the product page and specification column explicitly say **HB-M800A**, not HB-M800. The new record joins the documented Saint M800 family under its actual code and retains 32/36-hole options. The earlier [HB-M800 record](../data/components/shimano-hb-m800.json) remains unchanged and unweighted; no equivalence or alias between the codes is invented.

The front hub's 295 g is not the rear FH-M800 figure. The latter's **482 g is explicitly without axle**, with the applicable four-star footnote excluding quick release. This now qualifies under the [clarified hub guidelines](weights-guidelines.md#hubs), and the existing FH-M800 record uses the unchanged 482 g reference repeated on 2006 PDF/printed page 186. The same 2005 table's FH-M805 figure also excludes its axle; it is a distinct model, not a substitute for FH-M800. No missing axle mass is estimated or added, and neither rear value is transferred to the front hub.

## Follow-up to the brake/BB audit

The preceding [brake and bottom-bracket audit](shimano-brake-bottom-bracket-weight-audit.md) records the baseline at revision `d8c03d8`. This additional 2005 table resolves BB-7703 and BR-R600 after that targeted source pass.

BB-7703 has its own complete-assembly weight row beneath the FC-7703 crankset, with one **118.5 mm spindle** reference. The 217 g is not a crank/BB total or a deduction. The shell row lists **68/70 mm** without selecting a weighed shell or thread, which remains explicit in the description. The [product spread, PDF p. 119 / printed 131](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2005_Trade_Sales_Support_Manual.pdf#page=119), independently identifies BB-7703 and OCTALINK.

BR-R600's exact column specifies **57 mm type**, **R55C +1** pads and **380 g (F&R)** for the factory brake pair. Its complete factory assemblies include their standard pads and mounting bolts under the [weight guidelines](weights-guidelines.md#brake-calipers). The source does not select a pivot-nut length. No front/rear split, inferred sum, reach-variant transfer or standalone shoe weight is used.

## Remaining hub gaps

The baseline had **46 of 77 front hubs** and **59 of 102 rear hubs** without weights. At the 5 December review, filling HB-M510 and FH-M510 and adding the separate weighted HB-M800A left **45 of 78 front hubs** and **58 of 102 rear hubs** unweighted. Later resolutions are recorded in the follow-up above. Older QR-inclusive figures and neighbouring-model weights remain ineligible; axle exclusions follow the clarified acceptance convention. Every hub still requires `weight_excludes_skewers: true`; see the [weight guidelines](weights-guidelines.md#hubs).
