# Campagnolo 1998 threaded headsets and Athena options

**20 December follow-up:** the [additional 1999 review](campagnolo-1999-additional-weights.md) fills HS-21CH at **106 g** and HS-21AT at **109 g**, using the exact codes, BC 1-inch × 24 tpi threads and matching 36.5 mm stacks. The original review below retains its dated scope.

Reviewed on 18 December 2026. Three missing complete headset models and five missing Athena nine-speed component memberships are added using existing fields and schemas. No existing weights, model identities, technical documents or specification values change.

| Added headset                                         | Documented range   | Thread             |   Stack | Bearing-ball reference           |
| ----------------------------------------------------- | ------------------ | ------------------ | ------: | -------------------------------- |
| [HS-21CH](../data/components/campagnolo-hs-21ch.json) | Chorus nine-speed  | BC 1 inch × 24 tpi | 36.5 mm | Upper 5/32 inch; lower 3/16 inch |
| [HS-21AT](../data/components/campagnolo-hs-21at.json) | Athena nine-speed  | BC 1 inch × 24 tpi | 36.5 mm | Upper 5/32 inch; lower 3/16 inch |
| [HS-11MI](../data/components/campagnolo-hs-11mi.json) | Mirage eight-speed | BC 1 inch × 24 tpi | 40.5 mm | 3/16 inch                        |

## Exact manufacturer references

The original **1998 Spare Parts Catalogue, part A** identifies each complete assembly on its own exploded plate: [Chorus, PDF page 7 / printed page 3](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%201998%20-%20Part%20A.pdf#page=7), [Athena, PDF page 9 / printed page 5](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%201998%20-%20Part%20A.pdf#page=9), and [Mirage, PDF page 11 / printed page 7](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%201998%20-%20Part%20A.pdf#page=11). This exact publication already has [primary-document archive approval](campagnolo-component-coverage.md#exact-archived-publications-reviewed).

The [1998 technical specifications, PDF page 4 / printed page 2](https://www.campyonly.com/images/catalogs/1998/1998_tech_specs.pdf#page=4), give the exact HS-21CH and HS-21AT codes, threads, bearing-ball sizes and 36.5 mm stacks. Their drawing specifies **30.2 mm frame cups** and a **26.4 mm crown-race seat**. The table supplies no weights. The earlier HS-11CH and HS-11AT records and their 1997 weight references remain distinct.

The original **1998 product catalogue**, member **`1998CampagnoloCatalogue.pdf`** in the [CampyBike 1994–1999 archive](https://mail.prestacycle.co.uk/campybike/downloads/Campagnolo_1994_1999s.zip), **PDF spread 30**, explicitly lists the Chorus and Athena headsets as standard components of their respective nine-speed ranges. **PDF spread 31** lists HS-11MI as Mirage eight-speed's standard headset, with the 40.5 mm stack and 3/16-inch ball reference.

### Mirage model-code discrepancy

The product catalogue and matching parts plate both identify **HS-11MI**. The separate 1998 technical table instead identifies **HS-21MI**, with a **41.5 mm** stack. These codes are not equated. HS-11MI receives only the dimensions explicitly printed beside its exact code in the product catalogue. The other table's cup/crown dimensions and 41.5 mm stack are not transferred. Neither code receives an older Mirage headset's weight.

The original 1998-source review left all three weights unknown. The subsequent [1999 review](campagnolo-1999-additional-weights.md) supplies the exact HS-21CH and HS-21AT references. HS-11MI remains unknown, displays “Not yet sourced” and retains null in the static API/search data.

## Missing Athena nine-speed memberships

The same original product catalogue, **PDF spread 30**, identifies these existing canonical models within **Athena 9 Speed**:

- [FD-21SCH](../data/components/campagnolo-fd-21sch.json): standard braze-on double front derailleur.
- [FD-11FCH](../data/components/campagnolo-fd-11fch.json), [FD-12FCH](../data/components/campagnolo-fd-12fch.json) and [FD-03FCH](../data/components/campagnolo-fd-03fch.json): optional clamp-on double front derailleurs.
- [RD-09RA3](../data/components/campagnolo-rd-09ra3.json): optional nine-speed triple rear derailleur.

Each gains the explicit Athena membership and an appended original-manufacturer citation. Earlier memberships, weights and source prefixes are preserved. These are catalogue-listed options; compatibility alone is not used to assign membership.

## Provenance and checks

The previously retrieved scans were inspected from cache. The parts and technical PDFs keep their **12 December** retrieval dates. The product archive was verified on **18 December** against the exact member's **43,818,769-byte size** and **CRC32 3632448830**, as documented in the [threadless-headset review](campagnolo-threadless-headsets.md). No new archive exception or manufacturer publication date is inferred from that verification.

The reviewed 1997 seatpost table still does not identify the weighed diameter, and microSHIFT's 2026 catalogue does not resolve the earlier XLE medium-cage weight conflicts. Those unknowns are preserved.

Validation covers existing field names, unchanged old specifications/weights, appended sources, generated API/search records and Git-derived dates/sitemap entries. Existing functionality suites cover the site. No per-model Playwright tests or new schema fields are added; deployment remains manual.
