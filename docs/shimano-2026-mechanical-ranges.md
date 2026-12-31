# Shimano 2026 mechanical XT and Deore ranges

Reviewed on **31 December 2026**. Adds **three missing MTB groupsets** and **20 components**, with **22 memberships** across the three new inventories. The existing catalogue records, fields and schemas are preserved. Totals become **eight manufacturers, 385 groupsets and 3,414 components**.

## Manufacturer introductions and identities

| Range                                                                      | Start reference | Listed components | Manufacturer evidence                                                                                                                                                                                                           |
| -------------------------------------------------------------------------- | --------------: | ----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Deore XT M8200 mechanical](../data/groupsets/shimano-deore-xt-m8200.json) |        **2026** |             **9** | [Confidence Redefined with DEORE XT Mechanical](https://bike.shimano.com/en-NA/stories/article/confidence-redefined-with-deore-xt-mechanical.html), whose article body explicitly introduces the M8200 mechanical range in 2026 |
| [Deore M7200 mechanical](../data/groupsets/shimano-deore-m7200.json)       |        **2026** |             **7** | [New SHIMANO DEORE Mechanical MTB Components](https://bike.shimano.com/en-NA/stories/article/new-shimano-deore-mechanical-mtb-components.html), identifying M7200/M6200 and their different rear derailleurs and cassette tiers |
| [Deore M6200 mechanical](../data/groupsets/shimano-deore-m6200.json)       |        **2026** |             **6** | The same Deore introduction and the exact [RD-M6200-SGS product page](https://bike.shimano.com/en-NA/products/components/pdp.P-RD-M6200-SGS.html)                                                                               |

The Deore article’s own content blocks carry June 2026 modification metadata. Together with the explicit 2026 XT introduction, these establish the recorded availability year; no exact retail launch day is asserted. Unrelated related-story dates, retrieval dates and site footer changes are not treated as publication dates.

The mechanical records remain separate from the existing **M8200 Di2** and **M6200 Di2** ranges. Mechanical RD-M8200 and RD-M6200 are not RD-M8250 and RD-M6250; physical model identities and weights are not transferred between them.

## Rear derailleurs

Each model’s manufacturer product page contains an exact **Product Specification** table, also exposed in its `data-spec` attribute. The six model numbers were checked against those tables, rather than accepting an HTTP success or a generic product-page template as evidence.

| Model                                                                                      | Speeds | Cage | Total capacity | Largest sprocket, maximum/minimum | Smallest sprocket | Maximum front difference |
| ------------------------------------------------------------------------------------------ | -----: | ---- | -------------: | --------------------------------: | ----------------: | -----------------------: |
| [RD-M8200-GS](https://bike.shimano.com/en-NA/products/components/pdp.P-RD-M8200-GS.html)   |     12 | GS   |            36T |                         45T / 45T |                9T |                       0T |
| [RD-M8200-SGS](https://bike.shimano.com/en-NA/products/components/pdp.P-RD-M8200-SGS.html) |     12 | SGS  |            41T |                         51T / 51T |               10T |                       0T |
| [RD-M8230-SGS](https://bike.shimano.com/en-NA/products/components/pdp.P-RD-M8230-SGS.html) |     11 | SGS  |            39T |                         50T / 50T |               11T |                       0T |
| [RD-M7200-SGS](https://bike.shimano.com/en-NA/products/components/pdp.P-RD-M7200-SGS.html) |     12 | SGS  |            41T |                         51T / 51T |               10T |                       0T |
| [RD-M7230-SGS](https://bike.shimano.com/en-NA/products/components/pdp.P-RD-M7230-SGS.html) |     11 | SGS  |            39T |                         50T / 50T |               11T |                       0T |
| [RD-M6200-SGS](https://bike.shimano.com/en-NA/products/components/pdp.P-RD-M6200-SGS.html) |     12 | SGS  |            41T |                         51T / 51T |               10T |                       0T |

These are exact cassette-specific limits, not a general range covering every cassette between the endpoints. The eleven-speed models use LINKGLIDE; the twelve-speed models use the stated HG twelve-speed chain. All are mechanical single-chainring references. The documented **0T** front difference remains a numeric zero, not an unknown value.

RD-M6200-SGS retains the traditional **SHADOW RD+** clutch. The other five are **SHADOW ES**. Generic technology text mentioning a Di2 motor does not turn these cable-actuated products into electronic derailleurs.

## Single right-hand controls

All twelve control records use the existing single-control rule: `weight_basis: "Single"`, `control_side: "Right"`, `front_speeds: 1` and an integer rear speed. Each I-SPEC EV model and band-clamp model is a separate physical mounting variant, verified against its own manufacturer specification table.

| Family          | Exact I-SPEC EV model | Exact band-clamp model | Speeds | Maximum main-lever rear shifts per stroke | Recorded range             |
| --------------- | --------------------- | ---------------------- | -----: | ----------------------------------------: | -------------------------- |
| XT standard     | SL-M8200-IR           | SL-M8200-R             |     12 |                                         3 | M8200 mechanical           |
| XT e-MTB        | SL-M8210-IR           | SL-M8210-R             |     12 |                                         1 | M8200 mechanical           |
| XT LINKGLIDE    | SL-M8230-IR11         | SL-M8230-R11           |     11 |                                         2 | M8200 mechanical           |
| Deore standard  | SL-M6200-IR           | SL-M6200-R             |     12 |                                         3 | M6200 and M7200 mechanical |
| Deore e-MTB     | SL-M6210-IR           | SL-M6210-R             |     12 |                                         1 | M6200 mechanical           |
| Deore LINKGLIDE | SL-M6230-IR11         | SL-M6230-R11           |     11 |                                         2 | M7200 mechanical           |

The [RD-M7200-SGS product description](https://bike.shimano.com/en-NA/products/components/pdp.P-RD-M7200-SGS.html) directly names the **Deore M6200 shifter** as its partner, establishing those two shared controls. The [SL-M6230-IR11 description](https://bike.shimano.com/en-NA/products/components/pdp.P-SL-M6230-IR11.html) directly pairs that control family with **RD-M7230** and an 11–50T LINKGLIDE cassette. Prefixes alone are not used to put the eleven-speed controls in the traditional twelve-speed M6200 inventory.

Release functions, casing and maximum shifts follow the exact tables. A missing release-function row is not silently converted into a negative assertion. Compatibility with older twelve-speed equipment does not add memberships in every predecessor groupset.

## Cassettes and weights

[CS-M7200-12](https://bike.shimano.com/en-NA/products/components/pdp.P-CS-M7200-12.html) and [CS-M6200-12](https://bike.shimano.com/en-NA/products/components/pdp.P-CS-M6200-12.html) are separate twelve-speed **10–51T MICRO SPLINE** models. Both have the published **10–12–14–16–18–21–24–28–33–39–45–51T** progression and an aluminum spider. M7200 has eleven steel sprockets and one aluminum sprocket; M6200 has twelve steel sprockets. The latter’s all-steel-cog description does not mean its spider is steel.

The RD-M6200-SGS product-specific description explicitly states **360 grams** for the mechanical long-cage derailleur. That manufacturer figure is recorded unchanged for this exact model. The other **19 new weights remain null** because the reviewed product pages do not supply numeric figures. No Di2 weight, control-pair total, mount-variant weight or cassette estimate is substituted.

These are sourced starter inventories. The XT announcement names cassette sizes without identifying every cassette model, so existing XT cassette records are not assigned solely from compatibility. Additional cranks, brakes, chains, cassette options and e-MTB control associations remain source-review work.

## Verification

Checks cover the existing catalogue schema and weight rules, all 46 catalogue tests, preservation of every earlier data record and schema, exact factory model/limit/control/cassette attributes, a strict committed-input build, generated HTML/API/search/comparison data, manufacturer ordering and Git-derived sitemap dates. Functional desktop/mobile and production-disabled checks remain in CI. No per-model browser snapshots or deployment are added.
