# Shimano published sample weights

Reviewed on **1 January 2027**. Fills nine existing unknown weights from independently submitted Weight Weenies measurements, as permitted by the [weight guidelines](weights-guidelines.md#recording-a-weight). These are **published sample measurements**, not Shimano manufacturer-average claims. No components, groupsets or schema fields are added.

| Component                                                | Measured weight | Identifying configuration                                         | Listing ID; Year label |
| -------------------------------------------------------- | --------------: | ----------------------------------------------------------------- | ---------------------- |
| [RD-4500-SS](../data/components/shimano-rd-4500-ss.json) |       **257 g** | Exact SS short-cage model                                         | 9110; 2007             |
| [RD-6500-GS](../data/components/shimano-rd-6500-gs.json) |       **225 g** | Exact GS long-cage model                                          | 4473; 2004             |
| [FH-MC38](../data/components/shimano-fh-mc38.json)       |       **390 g** | 36 holes, 135 mm rear hub, eight-speed freehub, without QR skewer | 7969; 1997             |
| [FH-M900](../data/components/shimano-fh-m900.json)       |       **372 g** | 32-hole rear hub, without QR skewer                               | 9886; 1992             |
| [HB-M756](../data/components/shimano-hb-m756.json)       |       **243 g** | 32-hole front disc hub, without QR skewer                         | 3023; 2003             |
| [HB-M563](../data/components/shimano-hb-m563.json)       |       **149 g** | 32-hole front hub, without QR skewer                              | 3184; 1998             |
| [HB-5501](../data/components/shimano-hb-5501.json)       |       **149 g** | 32-hole front hub, without QR skewer; unsuffixed model            | 3102; 2004             |
| [DH-S500](../data/components/shimano-dh-s500.json)       |       **678 g** | 36-hole dynamo hub, without QR skewer, including Center Lock cap  | 9799; 2007             |
| [FC-7950](../data/components/shimano-fc-7950.json)       |       **655 g** | 170 mm, 50/34T, explicitly without bottom bracket                 | 10419; 2011            |

## Reading the source tables

The original public listings were retrieved and their exact rows reviewed:

- [Rear derailleurs](https://weightweenies.starbike.com/listings/components.php?type=rearderailleurs): the **Real** column gives 257 g for “Tiagra RD-4500-SS” and 225 g for “Ultegra RD-6500-GS”. The latter separately has a 221 g **Claimed** value; that second-hand claim is not presented as a verified Shimano figure.
- [Hubs](https://weightweenies.starbike.com/listings/components.php?type=hubs): all six selected rows explicitly say “w/out QR”, “excl. QR”, “w/out skewer” or “excl. skewer”. Their actual 32H/36H drillings are retained. The DH-S500 row includes its Center Lock cap and separately reports a 4 g cap and +57 g skewer; the published 678 g is used unchanged.
- [Cranksets](https://weightweenies.starbike.com/listings/components.php?type=cranksets): the selected FC-7950 row says **170 mm 50/34**, **655 g Real** and **w/o bb**. A separate 180 mm, 687 g sample is not relabelled as the preferred 170 mm reference. No bottom-bracket subtraction is performed.

The listing IDs identify the exact rows within these tables; the source does not provide stable per-row read-only links. **Year is retained as the source's Year label**; it does not establish a publication, submission or weighing date. The rows do not provide a weighing date or scale resolution. Their measured values describe the submitted samples; they do not establish a production tolerance or a manufacturer average. `specifications.weight_source_type` uses the existing **Published measurement** value.

## Preserved distinctions

All previous positive weights, manufacturer citations, primary technical-document links, model identities and groupset memberships are preserved. RD-6500's SS weight is not copied to GS. The separately catalogued HB-5501-A revision does not supply HB-5501's weight. FH-M900's old skewer-inclusive manufacturer figure is not reduced by an assumed hardware mass. HB-M756's unqualified 239 g manufacturer average from the 16 December 2022 table still does not establish a skewer-free reference; the new 243 g entry identifies an independently measured 32-hole sample instead.

The six hubs gain explicit skewer exclusion and actual weighed drilling. The older HB-M756 drilling note is updated to distinguish this measured sample from the manufacturer's available options. All other existing specifications remain unchanged. FC-7950 gains its actual 170 mm, 50/34T and bottom-bracket-excluded weight reference without changing its existing 110 mm BCD.

Ambiguous, tuned, skewer-inclusive and bottom-bracket-inclusive samples are excluded. No claimed mass, average calculated by this project, assembly deduction, neighbouring-model weight or equivalence inferred from a year label fills another record.

## Validation

Catalogue/schema checks, the catalogue unit tests, formatting and documentation checks cover these changes. A baseline comparison permits only these nine unknown-to-known weights, their identifying references and appended source citations. Static HTML, API, search and comparison output are checked against the curated records, with Git-derived component/parent dates and sitemap `lastmod`. Data assertions remain outside Playwright; website deployment stays manual.

Totals remain **eight manufacturers, 395 groupsets and 3,495 components**.
