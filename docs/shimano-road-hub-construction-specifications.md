# Shimano road-hub construction and dimensions

Reviewed on **24 December 2026** against original manufacturer specification tables. This pass fills **99 missing specification entries across nine existing Shimano road hubs**, using established fields and unchanged schemas.

| Model                                              | Entries filled | Existing without-QR weight, unchanged | Specification edition / PDF page |
| -------------------------------------------------- | -------------: | ------------------------------------: | -------------------------------- |
| [FH-7700](../data/components/shimano-fh-7700.json) |             20 |                                 312 g | 2006 / 115                       |
| [FH-4400](../data/components/shimano-fh-4400.json) |             17 |                                 362 g | 2006 / 115                       |
| [HB-4400](../data/components/shimano-hb-4400.json) |             15 |                                 146 g | 2006 / 118                       |
| [FH-6600](../data/components/shimano-fh-6600.json) |              8 |                                 347 g | 2008 / 124                       |
| [FH-5600](../data/components/shimano-fh-5600.json) |              8 |                                 353 g | 2008 / 124                       |
| [HB-7800](../data/components/shimano-hb-7800.json) |              8 |                                 129 g | 2008 / 126                       |
| [HB-6600](../data/components/shimano-hb-6600.json) |              8 |                                 140 g | 2008 / 126                       |
| [HB-5600](../data/components/shimano-hb-5600.json) |              8 |                                 150 g | 2008 / 127                       |
| [HB-3300](../data/components/shimano-hb-3300.json) |              7 |                                 141 g | 2008 / 127                       |

## Manufacturer evidence

The **2006 specification archive** tables are dated **14 March 2005**:

- [PDF/printed page 115](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=115) names FH-7700 and FH-4400. Both have 130 mm OLD, 141 mm steel axles, 163 mm quick releases, 8/9-speed bodies and labyrinth/contact sealing. FH-7700 has a **titanium freehub body**, 44 mm spoke-hole PCD, 58 mm flange distance, 7.9 mm dish and CBN cone/cup finishes. FH-4400 has a **steel body**, 45 mm PCD, 60 mm flange distance, 8.7 mm dish and CBN cone finish. Their own columns establish aluminium anodized shells and aluminium quick-release levers.
- [PDF/printed page 118](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=118) names HB-4400, including 32/36H options, 100 mm OLD, 38 mm spoke-hole PCD, 71.6 mm flange distance, 108 mm M9 steel axle, 133 mm quick release, labyrinth/contact sealing and its construction/finishes.

The **2008 specification archive** tables are dated **12 February 2007** and already appear in the six corresponding records' citations:

- [PDF/printed page 124](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=124) supplies FH-6600 and FH-5600's missing steel axle/body materials, labyrinth/contact sealing, anodized aluminium shells, CBN cone finishes and aluminium quick-release levers. Their existing dimensions, options and speed references are preserved.
- [PDF/printed page 126](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=126) identifies HB-7800's **aluminium axle** and **superfinished CBN cone/cup races**. Its own column also establishes sealing, shell construction and quick-release lever material. HB-6600's separate column identifies its **M9 steel axle**, labyrinth/contact sealing, anodized aluminium shell and CBN cone finish.
- [PDF/printed page 127](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=127) identifies HB-5600's **M10 steel axle**, labyrinth/contact sealing, anodized aluminium shell and CBN cone finish. The exact HB-3300 column instead specifies an **M9 steel axle**, **single-contact sealing** and a **machined aluminium shell**. Its adjacent HB-3300-B column's anodized finish is not transferred. Both exact models use aluminium quick-release levers.

## Configuration and identity boundaries

FH-7700's main spoke-hole rows list 20/24/28/32/36H; its separate aero-spoke row lists 12/16/20/24/28H. The existing option and variant-note fields retain that distinction. No available drilling becomes an actual weighed configuration.

The 2006 rear table's adjacent **FH-7801** column is not used for **FH-7800**. The later 2008 table's **FH-7850** column is not transferred to either earlier model. Likewise, HB-7800's aluminium axle is not labelled with a guessed thread size from an adjacent track hub. The existing weights, weight descriptions, primary technical documents, identities, memberships and previously populated specifications remain unchanged.

## Verification

A baseline audit limits data changes to these nine models and exactly 99 previously absent specification entries. Three exact manufacturer-page citations are appended for FH-7700, FH-4400 and HB-4400. The other six existing source lists already contain the reviewed page and are unchanged; duplicate citations are not added. All other data files, fields, schemas and consolidated cranksets are preserved.

Local catalogue validation, catalogue unit tests, documentation checks and the changed-file hook run before committing. The committed-history build checks generated HTML, static API/search values, existing group links and UTC dates from Git history in the sitemap. Browser coverage remains focused on functionality, without new catalogue assertions.
