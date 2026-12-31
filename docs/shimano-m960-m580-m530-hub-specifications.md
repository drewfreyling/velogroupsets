# Shimano XTR, Deore LX and Deore front-hub specifications

Reviewed on **23 December 2026** against the original manufacturer table. This pass fills **34 missing specification values** across three existing records using established field names. No components, weights, identities, memberships or schemas are added or replaced.

| Model                                              | Missing values filled |  Existing weight, unchanged |
| -------------------------------------------------- | --------------------: | --------------------------: |
| [HB-M960](../data/components/shimano-hb-m960.json) |                    13 | 137 g without quick release |
| [HB-M580](../data/components/shimano-hb-m580.json) |                     7 | 158 g without quick release |
| [HB-M530](../data/components/shimano-hb-m530.json) |                    14 | 155 g without quick release |

## Manufacturer evidence

The [Shimano 2006 specification archive, PDF/printed page 74](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=74), in the table dated **14 March 2005**, provides separate columns for HB-M960, HB-M760-L/S, HB-M580 and HB-M530-L/S. This is the original front-hub specification table reviewed in the [XT hub pass](shimano-xt-six-bolt-hub-review.md).

The HB-M960 column identifies **28/32/36H options**, **100 mm OLD**, **38 mm spoke-hole PCD**, **71.6 mm flange distance**, a **133 mm quick release** and a **108 mm M10 titanium axle**. Its aluminium anodized shell, sealing, CBN cone finish and aluminium quick-release lever are also explicit. These are specifications and availability options; no weighed spoke drilling is inferred.

Both HB-M530-L/S columns identify **32/36H options** and the same stated OLD, spoke-hole PCD, flange distance and axle/quick-release lengths. Their axle material is **steel**, not the adjacent XTR model's titanium. The table separately identifies the black L and silver S versions; both remain options in the existing single model record.

HB-M580 already has the table's dimensions and spoke options from the later 2008 specifications. Those fields, including its existing `spoke_hole_options` key, remain untouched. This pass adds only the seven missing construction values: M10 axle thread, steel axle, sealing, aluminium hub shell, anodized shell finish, CBN cone finish and aluminium quick-release lever.

## Weight and identity preservation

The three existing manufacturer-listed weights and their explicit without-QR descriptions remain unchanged. So do their primary technical documents, prior citations, IDs, slugs and groupset memberships. No quick-release weight is subtracted, no model-average figure is assigned to a guessed drilling, and colour options do not become duplicate components.

A field-by-field audit preserves every pre-existing specification and every non-specification value apart from appending the exact table citation. All 34 added keys already occur in the catalogue. The existing GitHub CI workflow runs catalogue validation/tests, documentation checks and staging/production application checks.
