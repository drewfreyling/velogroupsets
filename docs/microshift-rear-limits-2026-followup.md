# microSHIFT existing rear-derailleur limits — 19 December 2026

This review uses the original [2026 manufacturer catalogue](https://www.microshift.com/wp-content/uploads/2026/11/2026_-Microshift_Catalog_261105.pdf), retrieved on 18 December and reviewed again on 19 December. It fills five missing largest-sprocket lower limits, refreshes five dated capacity/upper-limit values and updates one weight reference across nine existing records. No models, groupsets, fields or schemas are introduced: all property names already exist in the catalogue.

## Missing largest-sprocket lower limits

These directory rows explicitly identify the exact existing model codes:

| Model                                                 | Published largest-sprocket range | Newly filled lower limit | Source                          |
| ----------------------------------------------------- | -------------------------------- | -----------------------: | ------------------------------- |
| [RD-R51M](../data/components/microshift-rd-r51m.json) | 30–34T                           |                      30T | PDF spread 43 / printed page 81 |
| [RD-R43M](../data/components/microshift-rd-r43m.json) | 30–34T                           |                      30T | PDF spread 43 / printed page 82 |
| [RD-R32](../data/components/microshift-rd-r32.json)   | 25–28T                           |                      25T | PDF spread 44 / printed page 83 |
| [RD-R47S](../data/components/microshift-rd-r47s.json) | 25–28T                           |                      25T | PDF spread 43 / printed page 81 |
| [RD-R47](../data/components/microshift-rd-r47.json)   | 25–28T                           |                      25T | PDF spread 43 / printed page 81 |

The lower endpoint fills the existing `minimum_largest_sprocket_teeth` property. It describes the smallest permitted **largest** cassette sprocket, rather than the cassette's smallest sprocket or a front-chainring difference. Existing smallest-sprocket references and all maximum front-difference unknowns remain intact.

The directory itself supplies the exact **RD-R32** and **RD-R47** codes. Differently suffixed RD-R32L/RD-R47L-BK product rows are not substituted for those identities.

## Marvo LT limits and edition differences

**PDF spread 14 / printed page 24** and **PDF spread 43 / printed page 82** both identify the exact RD-M46 models:

| Model                                                 | Selected current capacity | Selected largest-sprocket upper limit | Older 2016–2017 reference          |
| ----------------------------------------------------- | ------------------------: | ------------------------------------: | ---------------------------------- |
| [RD-M46S](../data/components/microshift-rd-m46s.json) |                       39T |                                   36T | 35T capacity; 34T largest sprocket |
| [RD-M46L](../data/components/microshift-rd-m46l.json) |            45T, unchanged |                                   36T | 34T largest sprocket               |

Both 2026 sections agree on these selected values. The older figures and citations remain in the existing `capacity_reference_note` / `maximum_sprocket_reference_note` properties. RD-M46S's older differently coded RD-M48S table option is not used.

The same 2026 publication disagrees on the **lower** largest-sprocket endpoint: the product table prints **28–36T**, while the directory prints **32–36T** for both models. Both support the selected 36T upper limit; neither establishes an unambiguous lower limit. That lower endpoint remains unknown, with both exact references retained in the note. Existing weights remain **307 g for RD-M46S** and **317 g for RD-M46L**.

## Centos limits and RD-R55S weight

The exact **RD-R55S** product row on **PDF spread 25 / printed page 45** and directory row on **PDF spread 43 / printed page 81** agree on **35T capacity** and a **25–30T largest-sprocket range**. The exact **RD-R58S** rows on **PDF spread 24 / printed page 44** and **PDF spread 42 / printed page 80** give the same range and capacity.

Both existing records now select a **30T upper limit**, with their older **32T, 2016–2017** references retained in `maximum_sprocket_reference_note`. Their already sourced 25T lower limits remain unchanged.

The 2026 RD-R55S product row also gives an unambiguous **194 g** for the complete short-cage, ten-speed, Tiagra 4700-compatible model. The selected weight becomes **194 g**, following the [dated publication rule](weights-guidelines.md#recording-a-weight). Its weight description retains both older **2016–2017** figures: **195 g in the detailed table** and **193 g in the illustrated product caption**, with their original citations. The 2026 table becomes its primary technical document. RD-R58S stays at 194 g.

## RD-R47S model-code distinction

The exact **RD-R47S** directory row on **printed page 81** states **33T capacity**, agreeing with its earlier 2016–2017 reference. The detailed R10 product table on **PDF spread 26 / printed page 48** instead names **RD-R47S-BK** and states **35T**.

This review does not establish equivalence between those model codes or transfer the 35T variant figure. RD-R47S retains its directly sourced **33T** value, with a `capacity_reference_note` documenting both codes and figures. Its new 25T lower largest-sprocket limit comes from its exact directory row. No canonical identity is changed or merged.

## Verification

The exact directory rows, Centos product weights, Marvo product ranges and detailed R10 code were checked against the original PDF. Checks verify that existing property names are reused, old source arrays remain intact as prefixes, identities/memberships are preserved and only the documented fields change. Eight weights remain unchanged; RD-R55S is the sole weight update.

Catalogue/Python validation and generated API/search/page/sitemap checks cover the data. Existing CI staging and production suites cover functionality; no per-model Playwright assertions are added. Deployment remains manual.
