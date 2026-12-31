# Shimano 2006 hub specification follow-up

Reviewed on **24 December 2026** against the original manufacturer specification tables. This pass fills **134 missing specification entries across eight existing Shimano hub records**, using established fields and unchanged schemas.

| Model                                              | Entries filled | Existing without-QR weight, unchanged | Specification PDF/printed page |
| -------------------------------------------------- | -------------: | ------------------------------------: | -----------------------------: |
| [HB-M965](../data/components/shimano-hb-m965.json) |             16 |                                 150 g |                             76 |
| [HB-M765](../data/components/shimano-hb-m765.json) |             16 |                                 180 g |                             76 |
| [HB-M600](../data/components/shimano-hb-m600.json) |             15 |                                 201 g |                             77 |
| [HB-M585](../data/components/shimano-hb-m585.json) |             15 |                                 201 g |                             77 |
| [HB-M535](../data/components/shimano-hb-m535.json) |             16 |                                 200 g |                             77 |
| [FH-M585](../data/components/shimano-fh-m585.json) |             18 |                                 389 g |                             69 |
| [FH-M535](../data/components/shimano-fh-m535.json) |             19 |                                 390 g |                             69 |
| [FH-M530](../data/components/shimano-fh-m530.json) |             19 |                                 380 g |                             65 |

## Exact manufacturer columns

The Shimano **2006_SPECIFICATION** archive has tables dated **14 March 2005**:

- [PDF/printed page 76](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=76) names HB-M965 and HB-M765-L/S. Their OLD is 100 mm, with 108 mm M10 axles and 133 mm quick releases. HB-M965 has the **titanium** axle and 24/28/32/36H options; HB-M765 has **steel** axles and 32/36H options. Flange distances are respectively 60.6 and 60.4 mm, each with 5.5 mm offset. The tables explicitly identify Center Lock mounts, sealed anodized aluminium hub shells, CBN cone finishes and aluminium quick-release levers. Only HB-M965's column also marks CBN cup races.
- [PDF/printed page 77](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=77) names HB-M600, HB-M585 and HB-M535-L/S. Each has 32/36H options, 100 mm OLD, 44 mm spoke-hole PCD, 60.2 mm flange distance, 5.3 mm offset, 108 mm M10 steel axle and 133 mm quick release. Their own columns establish the Center Lock mounts, sealing, materials and finishes. The adjacent HB-M525-L column's M9 axle and different mount are not transferred.
- [PDF/printed page 69](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=69) names FH-M585 and FH-M535-L/S. These have 8/9-speed steel freehub bodies, 135 mm OLD, 32/36H options, 45 mm spoke-hole PCD, 57.4 mm flange distance and 6.65 mm dish. The same columns establish 146 mm M10 steel axles, 168/173 mm quick-release options, hub/freehub sealing, anodized aluminium shells, aluminium quick-release levers, CBN cone finishes and Center Lock mounts. The adjacent FH-M600's nut-type 186 mm axle is not used for these quick-release models.
- [PDF/printed page 65](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=65) names the rim-brake FH-M530-L/S. Its flange distance is **59.2 mm** and dish **7.6 mm**, with CBN cone and cup finishes. Its own table establishes the remaining dimensions, 8/9-speed steel body, materials, sealing and options. Disc-hub geometry or a rotor mount is not transferred.

## Options and source limitations

The HB-M965 and HB-M765-L/S tables print paired spoke-hole PCD values **44/38 mm** and **44/41 mm** without labelling flange sides. The existing `flange_geometry_note` field preserves that exact information; no left/right numerical assignment is invented. The separate non-series HB-M765-LR column is not used to broaden the existing XT model's identity or membership.

Documented L black and S silver versions remain options on their existing canonical models. Available drillings and quick-release lengths are not treated as actual weighed configurations. The prior model-average weights, explicit without-QR descriptions and primary technical documents remain unchanged; no hardware mass is estimated or subtracted.

## Verification

A baseline audit limits data changes to these eight records, appending one exact source citation per model and filling previously absent specification keys only. Every other data file, existing value, identity, membership, source and schema is preserved. Local catalogue validation, catalogue unit tests, documentation checks and the changed-file hook run before the commit. The committed-history build checks generated component HTML, static API/search entries, group links and Git-derived sitemap dates. Existing browser tests continue to cover functionality, without catalogue snapshots or new per-model assertions.
