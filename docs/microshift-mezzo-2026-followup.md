# microSHIFT Mezzo eight-speed follow-up — 18 December 2026

The [19 December seven/nine-speed follow-up](microshift-mezzo-seven-nine-weights.md) separately catalogues those exact configurations with seven additional qualified weights. This eight-speed review remains a record of the earlier batch.

The original [2026 manufacturer catalogue](https://www.microshift.com/wp-content/uploads/2026/11/2026_-Microshift_Catalog_261105.pdf), retrieved on 18 December, lists Mezzo on **PDF spread 15 / printed pages 25–26**. This review adds eight weighted components and three existing-cassette memberships, using existing fields and schemas.

## Range scope

The current manufacturer page combines seven-, eight- and nine-speed Mezzo configurations. The existing [Mezzo 8 entry](../data/groupsets/microshift-mezzo-8.json) retains its canonical ID, model number, MTB category and 2016 documented start year. Its generation note now describes eight-speed coverage across the cited editions, and a new citation records this manufacturer inventory. No new first-launch date or broader seven/nine-speed groupset identity is asserted.

Every added component supports an explicitly listed eight-speed configuration. Mechanically shared seven/eight- and eight/nine-speed derailleur models retain their documented options in the existing `rear_speed_options` field. The adjacent nine-speed-only front derailleurs and seven-speed cassettes are not assigned to the eight-speed entry merely because they share a page.

## Complete TS39 control pairs

Printed page 25 separately lists **TS39-2L** double and **TS39-L** triple left controls at **140 g**, and the **TS39-8R** eight-speed right control at **145 g**. The two complete references follow the [manufacturer-side weight rule](weights-guidelines.md#shifters):

| Exact left/right models                                                 | Configuration | Calculated pair weight |
| ----------------------------------------------------------------------- | ------------- | ---------------------: |
| [TS39-2L / TS39-8R](../data/components/microshift-ts39-2l-ts39-8r.json) | 2×8 Thumb-Tap |      140 + 145 = 285 g |
| [TS39-L / TS39-8R](../data/components/microshift-ts39-l-ts39-8r.json)   | 3×8 Thumb-Tap |      140 + 145 = 285 g |

The records retain both exact side models, individual masses, front/rear speeds, `weight_basis: "Pair"` and `weight_method: "Sum of manufacturer side weights"`. The triple left model is **TS39-L**, not an invented TS39-3L. Neither side is doubled, and cable/housing inclusion remains unspecified. The older TS71-8 identity and weight remain unchanged.

## Derailleurs

Printed page 25 lists both exact RD-M36 models; printed page 26 lists the exact band-mounted FD-M2583B:

| Model                                                     | Documented configuration                           | Weight | Sourced limits                                                      |
| --------------------------------------------------------- | -------------------------------------------------- | -----: | ------------------------------------------------------------------- |
| [RD-M36L](../data/components/microshift-rd-m36l.json)     | Long cage, eight/nine-speed                        |  306 g | 45T total capacity; 28–36T largest sprocket                         |
| [RD-M36S](../data/components/microshift-rd-m36s.json)     | Short cage, eight/nine-speed                       |  293 g | 39T total capacity; 28–36T largest sprocket                         |
| [FD-M2583B](../data/components/microshift-fd-m2583b.json) | Triple, seven/eight-speed, 34.9 mm band, dual pull |  116 g | 18T front difference; 42T maximum chainring; 66–69° chainstay angle |

For the rear derailleurs, **28T** is the smallest permitted **largest** sprocket, recorded in `minimum_largest_sprocket_teeth`; **36T** is the upper largest-sprocket limit. The publication does not establish the cassette's smallest sprocket or a maximum front-chainring difference, so those required fields remain explicitly null. Neither is inferred from total capacity or copied from the older RD-M45 models.

FD-M2583B's 18T difference is explicitly manufacturer-listed, rather than calculated from an example chainring combination. Its 116 g reference identifies the actual 34.9 mm band configuration. No direct-mount assembly, optional reducer configuration or undocumented chainline is substituted.

## Eight-speed cassette inventory

Printed page 26 explicitly lists these black-plated configurations:

| Model                                                       | Configuration | Sprockets               | Weight |
| ----------------------------------------------------------- | ------------- | ----------------------- | -----: |
| [CS-H081](../data/components/microshift-cs-h081-11-34.json) | 11–34T        | 11/13/15/18/21/24/28/34 |  344 g |
| [CS-H081](../data/components/microshift-cs-h081-11-32.json) | 11–32T        | 11/13/15/18/21/24/28/32 |  318 g |
| [CS-H081](../data/components/microshift-cs-h081-12-32.json) | 12–32T        | 12/13/15/18/21/24/28/32 |  339 g |

The same table lists the existing nickel-plated **CS-H082 11–34T, 11–32T and 12–32T** records, confirming their exact sequences and existing 344 g, 318 g and 339 g weights. Those canonical records gain Mezzo membership and a citation, preserving R8 membership and every prior weight, specification, description and technical document.

Distinct CS-H081/CS-H082 manufacturer codes and configurations remain separate identities. Lockring inclusion follows the existing cassette convention. No extra group association is inferred from compatibility, and no freehub or lockring-material claim is copied from another model.

## Verification

The original PDF tables were checked visually for exact side codes, weights, speed counts, cage labels, capacity limits, band size, cassette finishes and complete tooth sequences. Checks verify that all property names already exist, new identities/configurations are unique and older memberships/source citations remain intact. No schema, application code or per-model Playwright assertions are added.

Catalogue/Python validation and generated API/search/page/sitemap checks cover the data. Existing CI functionality suites cover staging and production behaviour. Deployment remains manual.
