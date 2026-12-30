# Shimano carbon and Ultegra road-pedal specifications

Reviewed on **24 December 2026** against original manufacturer specification tables and the PD-6620 family drawing. This pass fills **70 missing specification entries across five existing Shimano road-pedal records**, using established fields and unchanged schemas.

| Model                                                  | Entries filled | Existing pedal-pair weight, unchanged |
| ------------------------------------------------------ | -------------: | ------------------------------------: |
| [PD-7900](../data/components/shimano-pd-7900.json)     |             13 |                                 248 g |
| [PD-9000](../data/components/shimano-pd-9000.json)     |             14 |                                 248 g |
| [PD-6800](../data/components/shimano-pd-6800.json)     |             13 |                                 260 g |
| [PD-6620](../data/components/shimano-pd-6620.json)     |             15 |                                 317 g |
| [PD-6620-G](../data/components/shimano-pd-6620-g.json) |             15 |                                 317 g |

## Dated manufacturer evidence

The [2012 specification table, dated 1 February 2011, PDF page 130 / printed page 129](https://productinfo.shimano.com/pdfs/product/archive/2012_SPECIFICATION.pdf#page=130) gives PD-7900's exact single-sided SPD-SL column. It identifies a **nickel-chromoly-steel axle**, a dash for the cartridge-axle feature, sealed mechanism, adjustable cleat retention, supplied **SM-SH11** and optional **SM-SH10** cleats, **SM-PD58** reflector, painted **carbon** body, polished-special-stainless cover and **35°** road clearance. Its published pair figure agrees with the existing 248 g reference.

The [2014–2015 handbook v2.0, dated 5 December 2014, PDF page 151 / printed page 148](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=151), gives separate PD-9000 and PD-6800 columns:

- **PD-9000** has a nickel-chromoly axle, a dash for the cartridge-axle feature, sealed mechanism, adjustable retention, painted carbon body, polished-special-stainless cover and **35°** clearance. Its supplied cleat is **SM-SH12**, with **SM-SH10/SM-SH11** options and the **SM-PD63** reflector option. The note explicitly offers a **4 mm longer axle**. Existing `available_axle_types` stores that option alongside the standard axle; it does not identify the actual weighed axle or invent a pedal-centre dimension or longer-axle weight.
- **PD-6800** has a **chromoly-steel cartridge axle**, sealed mechanism, adjustable retention, painted carbon body, special-stainless cover and **32°** clearance. It supplies **SM-SH11**, with **SM-SH10/SM-SH12** options and **SM-PD63** reflector. PD-9000's longer-axle note and different supplied cleat are not transferred to this column. The existing 260 g pair reference is unchanged.

The explicit dashes in the two Dura-Ace cartridge-axle feature rows are represented as false; their separate sealed-mechanism features remain true. The manufacturer's existing average pair weights and their original descriptions are preserved.

## PD-6620 identity and finish variants

The [2009 specification table, dated 11 February 2008, PDF/printed page 140](https://productinfo.shimano.com/pdfs/product/archive/2009_SPECIFICATION.pdf#page=140) identifies PD-6620-G and PD-6620-S in separate columns. Their common specification rows establish single-sided SPD-SL binding, chromoly-steel cartridge axles, sealed mechanisms, adjustable retention, supplied **SM-SH11**, optional **SM-SH10**, **SM-PD58** reflector, polished/clear-coated aluminium bodies, special-stainless covers, **34°** clearance and **317 g per pair**. Their ice-grey and silver colour notes remain distinct.

The original [EV-PD-6620-2663A drawing](https://si.shimano.com/en/pdfs/ev/PD-6620-2663/EV-PD-6620-2663A.pdf) explicitly names **PD-6620** and **PD-6620-G Grey Version** in its header. It establishes the manufacturer's bare-code family identity rather than an assumed equivalence with another generation. Its shared right/left axle assemblies explicitly specify **BC 9/16 × 20 TPI**, and it labels SM-SH11 and optional SM-SH10 cleat sets.

These common facts fill both existing records without renaming the bare PD-6620 to a fabricated suffix, merging identities or assigning a new colour to it. PD-6620-G's existing `finish: "Ice grey"` is preserved alongside the separately sourced body-coating description. The existing published pair references and their original cleat exclusions are unchanged; supplied-cleat fields describe the package, not weighed inclusions.

## Verification

A baseline audit limits data changes to these five records and exactly 70 previously absent specification entries. Every existing value, weight description, primary technical document, identity, membership and source citation is preserved. Five manufacturer citations are appended across PD-7900 and the two older Ultegra records; the modern models reuse their existing exact handbook-page citation without duplicates. All other data files, fields, schemas and consolidated cranksets are unchanged.

Local catalogue validation, catalogue unit tests, documentation checks and the changed-file hook run before committing. The committed-history build checks generated HTML, static API/search values, existing group links and UTC Git-derived sitemap dates. Browser tests remain focused on functionality, with no catalogue snapshots or new per-model assertions.
