# Shimano DX flat pedal and pedal specification follow-up

Reviewed on **24 December 2026** against original manufacturer tables, factory drawings, service instructions and lineup charts. This pass adds **PD-MX30 at 492 g per pair** and fills **58 missing specifications across five existing pedal models**, using established fields and unchanged schemas.

| Model                                              | Missing specification entries filled |     Existing weight, unchanged |
| -------------------------------------------------- | -----------------------------------: | -----------------------------: |
| [PD-7810](../data/components/shimano-pd-7810.json) |                                   13 | 278 g per pair, without cleats |
| [PD-5610](../data/components/shimano-pd-5610.json) |                                   13 | 322 g per pair, without cleats |
| [PD-M970](../data/components/shimano-pd-m970.json) |                                    9 |                 325 g per pair |
| [PD-M770](../data/components/shimano-pd-m770.json) |                                    9 |                 350 g per pair |
| [PD-6700](../data/components/shimano-pd-6700.json) |                                   14 | 314 g per pair, without cleats |

## PD-MX30 weight, identity and membership

The [2012 specification table, PDF page 132 / printed page 131, dated 1 February 2011](https://productinfo.shimano.com/pdfs/product/archive/2012_SPECIFICATION.pdf#page=132) explicitly lists **PD-MX30** at **492 g** under **“Weight (pair)”**. It identifies the flat-pedal system, chromoly-steel axle, cartridge/sealed mechanism, painted aluminium body and reflector option **Y41B98010**. The [earlier 2010 table, PDF page 143 / printed page 188, dated 11 January 2009](https://productinfo.shimano.com/pdfs/product/archive/2010_SPECIFICATION.pdf#page=143) independently lists the same 492 g pair reference. No single-pedal figure is doubled and no hardware mass is estimated.

The [DX PD-MX30 factory drawing EV-1840C](https://si.shimano.com/en/pdfs/ev/PD-MX30-1840/EV-PD-MX30-1840C.pdf) establishes the exact model, separate left/right **BC 9/16 × 20 TPI** axle assemblies, S-size/L-size replacement pins and optional reflector unit. The [December 2008 service instructions](https://si.shimano.com/en/pdfs/si/MX30B/SI-MX30B-001-ENG.pdf) independently identify the pedal, replaceable pins and optional reflectors. Neither source identifies the weighed pin size or reflector inclusion. These remain explicit limitations in the weight description; no numeric pin length or adjusted mass is invented.

The 2007 manufacturer lineup explicitly lists PD-MX30 with both [Saint M800, PDF page 4 / printed page 3](https://productinfo.shimano.com/pdfs/product/archive/2007_LINE-UP_CHART.pdf#page=4) and [Hone M600, PDF page 6 / printed page 5](https://productinfo.shimano.com/pdfs/product/archive/2007_LINE-UP_CHART.pdf#page=6). One canonical DX model serves those two documented memberships. Its identity or weight is not transferred from the later PD-MX80 Saint pedal.

## Existing pedal specifications

The [2012 road table, PDF page 130 / printed page 129](https://productinfo.shimano.com/pdfs/product/archive/2012_SPECIFICATION.pdf#page=130), dated 1 February 2011, supplies the exact PD-7810 and regular PD-6700 columns. Both are single-sided SPD-SL pedals with sealed mechanisms, adjustable cleat retention, supplied SM-SH11 cleats, optional SM-SH10 cleats and SM-PD58 reflector options. PD-7810 has a **nickel-chromoly-steel axle**, **35° road clearance**, polished/clear-coated aluminium body and special-stainless body cover; its cartridge-axle row explicitly has a dash. PD-6700 has a **chromoly-steel cartridge axle**, **34° clearance**, painted aluminium body and polished-special-stainless cover. Adjacent PD-6700 G/C columns are not transferred to the regular model.

The [2010 road table, PDF page 142 / printed page 186](https://productinfo.shimano.com/pdfs/product/archive/2010_SPECIFICATION.pdf#page=142), dated 11 January 2009, provides PD-5610's exact single-sided SPD-SL configuration: chromoly-steel cartridge axle, sealed mechanism, adjustable retention, SM-SH11/SM-SH10 cleats, SM-PD58 reflector option, polished/clear-coated aluminium body, stainless cover and 34° clearance. No later PD-5700 configuration is substituted.

The exact [PD-M970 / PD-M770 columns in the 2010 MTB table, PDF page 143 / printed page 188](https://productinfo.shimano.com/pdfs/product/archive/2010_SPECIFICATION.pdf#page=143), establish chromoly-steel cartridge axles, sealed mechanisms, adjustable retention, supplied SM-SH51 and optional SM-SH56 cleats, SM-PD22 reflector options and aluminium bodies. PD-M970's body is **painted**; PD-M770's is **anodized**. Their existing dual-sided SPD identities and weights are unchanged. Existing exact-page citations are reused without duplication.

Supplied-cleat model fields describe the manufacturer's package, not what was included in a weighed reference. Existing without-cleat descriptions and inclusion flags are preserved. The PD-7810 cartridge-axle feature is stored as false from the explicit feature-table dash; its sealed mechanism remains true.

## PD-6700 dated weight provenance

The later table dated **1 February 2011** explicitly gives the regular **PD-6700 a 314 g pair weight**, corroborating its existing 2010 dealer-catalogue reference. The earlier table dated **11 January 2009** gives **317 g per pair**. Under the [dated-publication rule](weights-guidelines.md), the canonical value stays **314 g**, and its description now names both dated figures. The primary technical document is updated to the newer table, while the previous technical-document citation is retained in sources. No separately listed cleat mass is deducted.

## Verification

A baseline audit limits existing data edits to these five models and exactly 58 absent specification entries. All prior specifications, identities, memberships and weight numbers remain unchanged. Only PD-6700's weight explanation and primary document are deliberately updated to resolve the dated references; all prior citations remain available. Exactly one new record is added, using nine already established specification names. All other data files, schemas and consolidated cranksets are preserved.

Local catalogue validation, catalogue unit tests, documentation checks and the changed-file hook run before committing. The committed-history build checks generated component HTML, static API/search data, documented group inventories and UTC Git-derived sitemap dates. Browser tests remain focused on functionality.
