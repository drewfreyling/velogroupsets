# Shimano M970/M975, LX and road-hub specifications

Reviewed on **24 December 2026** against the original [Shimano 2008 specification handbook](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf). The five reviewed tables are dated **12 February 2007**. This pass fills **77 previously absent specification entries across seven existing hubs**, using established fields and unchanged schemas.

| Model                                              | Entries filled | Existing weight, unchanged | PDF / printed page |
| -------------------------------------------------- | -------------: | -------------------------: | -----------------: |
| [FH-M970](../data/components/shimano-fh-m970.json) |             11 |                      270 g |                 60 |
| [HB-M970](../data/components/shimano-hb-m970.json) |              8 |                      140 g |                 67 |
| [FH-M975](../data/components/shimano-fh-m975.json) |             20 |                      270 g |                 63 |
| [HB-M975](../data/components/shimano-hb-m975.json) |             14 |                      145 g |                 69 |
| [FH-M580](../data/components/shimano-fh-m580.json) |              9 |                      376 g |                 60 |
| [FH-4500](../data/components/shimano-fh-4500.json) |              8 |            Not yet sourced |                124 |
| [FH-3300](../data/components/shimano-fh-3300.json) |              7 |                      355 g |                124 |

## XTR axle, bearing and freehub construction

The [FH-M970 table, page 60](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=60) and [FH-M975 table, page 63](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=63) explicitly identify **titanium freehub bodies**, **aluminum axles**, anodized aluminum shells, aluminum quick-release levers, separately marked hub/freewheel seals, stainless-steel bearing balls and CBN cone/cup races. The existing `engagement_reference` field retains the manufacturer's **“Quick Engagement”** wording without inventing a ratchet count or engagement angle.

FH-M970's cup-race cell carries the **super-finishing** footnote. FH-M975's cup cell has a CBN mark without that footnote. Their recorded finishes preserve this distinction.

The [HB-M970 front-hub table, page 67](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=67) supplies its aluminum axle, shell and QR lever, hub seal, stainless-steel bearing balls and CBN cone/cup races. Its axle thread is unspecified in this table, so the neighbouring LX model's M10 entry is not assigned to it. The [HB-M975 table, page 69](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=69) independently supplies its aluminum construction, seal, CBN cone finish and explicitly footnoted super-finished CBN cups. That page has no stainless-bearing-ball row; the rear hub's claim is not transferred to the front.

## Disc-hub geometry and options

FH-M975's exact column gives **135 mm O.L.D.**, **57.4 mm flange distance**, **6.6 mm dish**, explicitly labelled **44 mm left / 45 mm right spoke-hole PCD**, **146 mm axle length**, **168/173 mm QR options**, **32/36-hole options** and **8/9 speeds**. These are model specifications and available options; no weighed drilling or QR variant is selected.

HB-M975's exact column gives **100 mm O.L.D.**, **60.6 mm flange distance**, **5.4 mm offset**, **108 mm axle length**, **133 mm QR length** and **28/32/36-hole options**. Its spoke-hole PCD cell prints **44/40 mm without side labels**. Existing `flange_geometry_note` preserves that wording, while the numeric left/right PCD fields remain absent. The adjacent HB-M775 columns explicitly label their different 44/41 mm figures and do not establish HB-M975's side assignment. Its existing Center Lock identity remains unchanged.

## LX, Tiagra and Sora distinctions

The **FH-M580** column on page 60 identifies a **steel freehub body and M10 steel axle**, separate hub/freewheel seals, anodized aluminum shell, aluminum QR lever and CBN cone finish. Its material and finishing fields are taken from that column rather than XTR's adjoining titanium and super-finished-cup entries.

The [road-hub table, page 124](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=124) explicitly distinguishes:

- **FH-4500:** steel axle/freehub body, **labyrinth-and-contact sealing**, **anodized aluminum shell**, aluminum QR lever and CBN cone races.
- **FH-3300:** steel axle/freehub body, **single-contact sealing**, **machined aluminum shell** and aluminum QR lever.

All earlier dimensions, speed lists and weight references remain unchanged. These construction tables do not supply a qualified FH-4500 weight, so its canonical mass stays explicitly null.

## Verification

A baseline audit limits this pass to exactly 77 previously absent specification entries and seven appended source citations. Every existing weight, identifying description, skewer exclusion, dimension, model identity, membership, primary document and previous citation is preserved. All other data records and schemas remain unchanged. Existing field names are checked against the baseline catalogue before edits are written.

Run the changed-file hook, catalogue/schema validation, catalogue unit tests and documentation checks. After committing, verify generated component HTML, static API/search data, group links and UTC Git-derived sitemap dates. Existing browser tests remain focused on functionality.
