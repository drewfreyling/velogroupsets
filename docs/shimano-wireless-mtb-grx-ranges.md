# Shimano wireless MTB and GRX range additions

Reviewed on **26 December 2026**, following the [missing-groupset audit](missing-groupsets.md). This batch adds **six groupsets, 34 component identities and 21 qualified weights**. Thirty existing component records gain documented memberships and citations; their identities, weights and specifications remain unchanged. The catalogue now contains **325 groupsets and 3,003 components across seven manufacturers**.

| Added range                                                             | Start year | Category | Components listed |
| ----------------------------------------------------------------------- | ---------: | -------- | ----------------: |
| [XTR Di2 M9200](../data/groupsets/shimano-xtr-di2-m9200.json)           |       2025 | MTB      |                13 |
| [Deore XT Di2 M8200](../data/groupsets/shimano-deore-xt-di2-m8200.json) |       2025 | MTB      |                12 |
| [Deore Di2 M6200](../data/groupsets/shimano-deore-di2-m6200.json)       |       2025 | MTB      |                13 |
| [GRX RX610](../data/groupsets/shimano-grx-rx610.json)                   |       2023 | Gravel   |                18 |
| [GRX Di2 RX827](../data/groupsets/shimano-grx-di2-rx827.json)           |       2025 | Gravel   |                 8 |
| [GRX Di2 RX717](../data/groupsets/shimano-grx-di2-rx717.json)           |       2025 | Gravel   |                 9 |

These are starter inventories, not claims that every option is represented. Shared chains, cups, cranks, cassettes and derailleurs retain one canonical component with multiple memberships. There are **77 new membership relationships**, including new BR-RX820 and CS-HG710-12 records explicitly listed for existing RX820/RX825 groupsets. No fields or schemas are added.

## Manufacturer evidence and dates

The original [2025–2026 line-up chart v3.3](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Line-up_chart_v033_en.pdf) establishes named-range membership: PDF pages **5–6** for M9200, **9–10** for M8200, **23** for M6200, **30** for RX827, **33** for RX717 and **34–35** for RX610. Exact model columns in the original [specifications v3.5, dated 15 April 2026](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf) supply dimensions, limits, model variants and weight references. Both were reviewed from the previously downloaded manufacturer PDFs; source images and PDFs are not committed.

The original manufacturer introduction pages establish the generation context:

- [XTR M9200 Di2](https://bike.shimano.com/en-NA/stories/article/shimano-xtr-m9200-di2-mountain-bike-components.html), [Deore XT M8200 Di2](https://bike.shimano.com/en-NA/stories/article/shimano-deore-xt-m8200--.html) and [GRX RX827 wireless](https://bike.shimano.com/en-NA/stories/article/shimano-gravel-goes-wireless.html) have page-level manufacturer timestamps in **June 2025**. These timestamps belong to the introduction pages, not the navigation/footer content updated in 2026.
- [GRX RX717](https://bike.shimano.com/en-NA/stories/article/shimano-expands-grx-family-with-rx717-components.html) has a **December 2025** manufacturer page-level timestamp and explicitly names the already-existing Deore M6250 Di2 battery-sharing system. The M6200 Di2 start year records that documented 2025 availability; a precise first-sale date is not claimed.
- The [2023 twelve-speed GRX introduction](https://bike.shimano.com/en-NA/stories/article/grx-12-speed-mechanical.html) explicitly covers RX610 controls and both crank formats alongside RX820.

The April 2026 handbook date is the selected specification edition, not an inferred 2026 launch year. Manufacturer page-level modification timestamps establish that announcement content was present by that year; they are not represented as exact first-sale dates or as dated weight-table editions. A source retrieval date does not override a dated publication.

## Qualified weights

| Reference                   |      Weight | Configuration                                                         | Handbook PDF page |
| --------------------------- | ----------: | --------------------------------------------------------------------- | ----------------: |
| SW-M9250-R / SW-M8250-R     |  104 g each | One right-hand band-clamp wireless control                            |                 5 |
| SW-M9250-IR / SW-M8250-IR   |   97 g each | One right-hand I-SPEC EV wireless control                             |                 5 |
| RD-M9250-GS / RD-M9250-SGS  | 389 / 391 g | Exact GS / SGS wireless derailleur models                             |                 7 |
| RD-M8250-GS / RD-M8250-SGS  | 446 / 449 g | Exact GS / SGS wireless derailleur models                             |                 8 |
| RD-RX827-SGS / RD-RX717-SGS | 449 / 494 g | Exact SGS wireless GRX models                                         |               102 |
| FC-M9200                    |       572 g | 170 mm, 32T, without bottom bracket                                   |                48 |
| FC-M9220                    |       587 g | 170 mm, 30T, without bottom bracket                                   |                48 |
| FC-RX610-1                  |       812 g | 170 mm, 40T, without bottom bracket                                   |               118 |
| FC-RX610-2                  |       811 g | 170 mm, 46/30T, without bottom bracket                                |               118 |
| CS-M9200-12, 9–45T          |       327 g | Complete twelve-speed cassette                                        |                63 |
| CS-M9200-12, 10–51T         |       369 g | Complete twelve-speed cassette                                        |                63 |
| CS-M8200-12, 9–45T          |       426 g | Complete twelve-speed cassette; existing 10–51T record stays at 463 g |                63 |
| CS-HG710-12                 |       391 g | Complete twelve-speed 11–36T cassette                                 |               173 |
| ST-RX610-L + ST-RX610-R     |       610 g | Published complete 2×12-speed control pair                            |               105 |
| BL-RX610-L + ST-RX610-R     |       543 g | Published complete 1×12-speed control pair                            |               108 |
| BL-RS717-L + ST-RX715-R     |       398 g | Calculated 1×12 pair: 188 g left + explicit 210 g per-piece right     |         108 + 101 |

The two XTR cassette assemblies retain distinct tooth sequences and sprocket materials. Crank gearing stays in `available_chainring_combinations`; there are no extra crankset records for each chainring choice. RX610 BCD is **110 mm for the single** and **110/80 mm for the double**. XTR and the added Deore crank models are direct mount, without a fabricated zero BCD.

The MTB switches use the existing single right-hand 1× exception. GRX records represent complete left/right control pairs, including a brake-only left unit where specified. The RX717 pair retains both source figures and `weight_method: "Sum of manufacturer side weights"`. No pair figure is divided, and no bare individual-side figure is arbitrarily doubled. Battery inclusion in the selected switch/derailleur average-weight rows is not independently specified or asserted.

## Limits, shared parts and unknowns

All seven new rear derailleurs have sourced rear-speed, cage and four-limit fields. The GS M9250/M8250 models specify **9–45T and 36T total capacity**; their SGS counterparts specify **10–51T and 41T**. M6250-SGS, RX827-SGS and RX717-SGS specify **10–51T and 41T**. Each explicitly has **0T maximum front difference** in the handbook; that value is not calculated from an assumed 1× drivetrain.

RX827 is the later fully wireless 1× generation. The manufacturer line-up heads it RX820/RX825 because it shares those cranks, brakes and controls; that does not make it the original RX825 2× generation. Existing ST-RX825 controls retain their documented one-/two-front-speed options and weight when shared with RX827. Likewise, the existing FC-M8200 crank gains the explicit M8200 Di2 membership while retaining its earlier documented M8100 option membership.

Thirteen new records retain unknown weights: SW-M6250-R/IR, RD-M6250-SGS, FC-M6120-1, FC-M6130-1, BB-MT501 and seven disc calipers. Blank exact-model cells are not filled from nearby columns. The calipers remain separate from complete hydraulic systems, following the [disc-brake rules](disc-brakes.md). BR-RX410-F and BR-RX410-R are distinct manufacturer model codes in the table; the shared BR-RX820 model has one record. Unqualified bare-caliper figures do not establish positional weights including pads and mounting bolts.

Hoses, batteries, chargers, every wheel/rotor option, optional brake-only RX825 controls, and all low-/high-end crank alternatives are outside this starter batch. Their omission is not a claim that the groupsets lack those parts. Unresolved SD300-port differences between the range chart and handbook are not imported as unconditional facts.

## Additional missing ranges found

Two further original manufacturer announcements, retrieved on 26 December, establish missing **mechanical** ranges beyond the earlier audit:

| Missing range             | Manufacturer evidence                                                                                                                                                             | Exact component leads                                                                                      |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Deore XT M8200 mechanical | [2026 mechanical XT introduction](https://bike.shimano.com/en-NA/stories/article/confidence-redefined-with-deore-xt-mechanical.html); the article explicitly names 2026           | SL-M8200, SL-M8210 and SL-M8230; exact rear-derailleur part codes still need review                        |
| Deore M7200 mechanical    | [New mechanical Deore introduction](https://bike.shimano.com/en-NA/stories/article/new-shimano-deore-mechanical-mtb-components.html), manufacturer page-level June 2026 timestamp | RD-M7200, RD-M7230 and CS-M7200; confirm the shared control mapping                                        |
| Deore M6200 mechanical    | Same manufacturer introduction                                                                                                                                                    | RD-M6200, SL-M6200 / SL-M6210 / SL-M6230 and CS-M6200, with their distinct HG+/HG/LINKGLIDE configurations |

These are research findings, not additional imported groupsets. The three mechanical systems are not silently assigned the Di2 groupset identities or the older handbook's electronic specifications. Ekar/Ekar GT, pre-Eagle SRAM, historical Campagnolo MTB and the other manufacturers' gaps remain in the [audit](missing-groupsets.md).

Catalogue validation, the existing catalogue unit tests and generated HTML/API/search/comparison/date checks verify delivery. Public modification dates and sitemap `lastmod` continue to derive from committed Git history. Website deployment remains manual.
