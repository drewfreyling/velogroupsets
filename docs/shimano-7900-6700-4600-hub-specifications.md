# Shimano 7900, 6700 and 4600 hub specifications

Reviewed on **24 December 2026** against Shimano's [2012 specification handbook](https://productinfo.shimano.com/pdfs/product/archive/2012_SPECIFICATION.pdf) and [2010 handbook](https://productinfo.shimano.com/pdfs/product/archive/2010_SPECIFICATION.pdf). The exact reviewed pages are dated **1 February 2011** and **11 January 2009**, respectively. This pass fills **103 previously absent specification entries across six existing hubs** using established fields and unchanged schemas.

| Model                                              | Entries filled | Existing weight, unchanged |
| -------------------------------------------------- | -------------: | -------------------------: |
| [FH-7900](../data/components/shimano-fh-7900.json) |             21 |                      254 g |
| [HB-7900](../data/components/shimano-hb-7900.json) |             17 |                      125 g |
| [FH-6700](../data/components/shimano-fh-6700.json) |             18 |                      354 g |
| [HB-6700](../data/components/shimano-hb-6700.json) |             15 |                      156 g |
| [FH-4600](../data/components/shimano-fh-4600.json) |             17 |            Not yet sourced |
| [HB-4600](../data/components/shimano-hb-4600.json) |             15 |            Not yet sourced |

## Exact road-hub columns

The [2012 rear-hub table, PDF page 109 / printed page 108](https://productinfo.shimano.com/pdfs/product/archive/2012_SPECIFICATION.pdf#page=109) supplies the exact FH-7900, FH-6700 and FH-4600 columns. All three use **130 mm O.L.D.**, support the table's **8/9/10-speed** options and have **141 mm axles**. FH-7900 uses an **aluminum axle and titanium freehub body**; Ultegra and Tiagra use steel for both. All three columns identify labyrinth-and-contact seals, anodized aluminum hub shells, aluminum QR levers and CBN cone races. Only FH-7900 has a positive CBN cup and Easy Adjust entry. Its quick-engagement wording is retained without an invented engagement angle or ratchet count.

FH-7900's spoke-hole PCD is explicitly **44 mm left / 45 mm right**. Its standard options are **24/28/32/36H**, with **24/28H aero-spoke options**. FH-6700 and FH-4600 instead list **45 mm PCD** and **32/36H**. The Tiagra column explicitly permits **163 or 168 mm QR lengths**, stored as available lengths rather than selecting one for the unknown weight reference. Its published **57.9 mm flange distance and 8.4 mm dish** remain separate from the other columns.

The [2012 front-hub table, PDF page 110 / printed page 109](https://productinfo.shimano.com/pdfs/product/archive/2012_SPECIFICATION.pdf#page=110) supplies exact HB-7900, HB-6700 and HB-4600 columns, each with **100 mm O.L.D.**, **108 mm axle length** and **133 mm QR length**. HB-7900 uses an aluminum axle, **40 mm spoke-hole PCD**, **74 mm flange distance**, Easy Adjust and explicitly footnoted **super-finished CBN cone and cup races**. The other two front hubs use **M9 steel axles**, **38 mm PCD**, **71.6 mm flange distance** and CBN cone races.

HB-7900's standard spoke-hole row lists **24/28/32/36H**, while its separate aero row explicitly prints **18/24/28/32H**. Those lists are retained independently; 18H is not inserted into the standard row. Existing weighted drillings remain unspecified. The source does not state HB-7900's axle thread or any of the three rear hubs' axle threads, so those fields remain absent.

## Edition-specific rear-hub geometry

The [2010 table, PDF page 120 / printed page 143](https://productinfo.shimano.com/pdfs/product/archive/2010_SPECIFICATION.pdf#page=120), dated 11 January 2009, lists **FH-7900 flange distance 58.0 mm and dish 7.9 mm**. The later 2012 table lists **56.9 mm and 7.9 mm**, both marked with a conditional 28H footnote printed as **“Flange Distance:8.1, Dish:56.5”**.

These edition and conditional differences are retained verbatim in existing `flange_geometry_note`. No unconditional numeric flange distance or dish is assigned to FH-7900, no undocumented physical revision is inferred, and the footnote's labels are not silently reversed.

For **FH-6700**, the later dated table explicitly gives **8.9 mm dish**, while the older table gives **8.8 mm**. Both give **59.2 mm flange distance**. The selected 8.9 mm value cites the later exact model column; `flange_geometry_note` retains the older figure, dates and page references without inferring a drilling or physical revision.

## Weight and identity preservation

All existing model identities, groupset memberships, primary technical documents, weight figures and descriptions remain unchanged. The construction tables do not supply qualified Tiagra 4600 weights, so both remain explicit nulls. QR dimensions describe model options and do not include skewers in a weight or permit a deduction. No mass is estimated and no actual weighed drilling is selected from the option lists.

## Verification

A baseline audit requires exactly 103 new specification entries and eight appended citations in these six records, with all other data files unchanged. Every added key must already occur in the baseline catalogue. Existing sources, weights, descriptions, identities, memberships and primary links are preserved; no fields, records or schemas are introduced.

Run the changed-file hook, catalogue/schema validation, catalogue unit tests and documentation checks. After committing, check generated HTML, static API/search data, group links and UTC Git-derived sitemap dates. Existing browser tests remain focused on functionality.
