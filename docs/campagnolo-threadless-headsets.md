# Campagnolo threadless headsets — 18 December 2026

**20 December follow-up:** the [additional 1999 review](campagnolo-1999-additional-weights.md) fills HS-01REHD at **110 g** and HS-01CHHD at **119 g** from their exact manufacturer model rows and matching 1-inch / 24.5 mm configurations. The table below records the earlier review’s source findings.

Three omitted complete headset codes are added using existing fields. The original manufacturer's specifications and parts plates distinguish these assemblies from each other and from the later HS00 models.

| Model                                                     | Documented range          |       Weight | Reference dimensions                                  |
| --------------------------------------------------------- | ------------------------- | -----------: | ----------------------------------------------------- |
| [HS-01HD](../data/components/campagnolo-hs-01hd.json)     | HS-100, Record and Chorus |        117 g | 1-inch steerer, 30.2 mm cups, 26.4 mm crown-race seat |
| [HS-01REHD](../data/components/campagnolo-hs-01rehd.json) | Record nine-speed         | Not supplied | Same diameters; 24.5 mm stack                         |
| [HS-01CHHD](../data/components/campagnolo-hs-01chhd.json) | Chorus nine-speed         | Not supplied | Same diameters; 24.5 mm stack                         |

## Original manufacturer sources

The original **1997 Technical Specifications V2**, member `1997CampagnoloTechnicalSpecificationsV2.pdf` in the [CampyBike 1994–1999 archive](https://mail.prestacycle.co.uk/campybike/downloads/Campagnolo_1994_1999s.zip), PDF page **4 / printed page 2**, lists HS-100, item **HS-01HD**, at **117 g**, explicitly for Record and Chorus. It diagrams the three diameters above. Its weight row does not separately itemise the top cap or fixing screw; no inclusion claim or deduction is made. The shared Record/Chorus membership follows the original 1997 range, including the existing eight- and nine-speed inventories. This source remains a supplementary citation with its original 10 November retrieval date; the technical-document field stays null because no matching approved primary-document URL has been established.

The [1998 technical specifications, PDF page 5 / printed page 3](https://www.campyonly.com/images/catalogs/1998/1998_tech_specs.pdf#page=5), separately identify HS-01REHD and HS-01CHHD. Both have a **24.5 mm** stack, **5/32-inch upper bearing balls** and **3/16-inch lower bearing balls**, plus the documented diameters. Their exact complete assemblies appear in the original [Record parts plate, PDF page 6 / printed page 2](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%201998%20-%20Part%20A.pdf#page=6) and [Chorus plate, PDF page 8 / printed page 4](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%201998%20-%20Part%20A.pdf#page=8). The parts publication already has [primary-document archive approval](campagnolo-component-coverage.md#exact-archived-publications-reviewed). These cached PDFs retain their 12 December retrieval dates.

The original **1998 product catalogue**, archive member **`1998CampagnoloCatalogue.pdf`**, **PDF spread 30**, explicitly lists each later headset as an optional component of its respective nine-speed range. No weight is supplied in those 1998 tables. The subsequent [1999 review](campagnolo-1999-additional-weights.md) supplies the exact models’ 110 g and 119 g references; neither receives the 1997 HS-01HD weight nor a later HS00 weight.

The archive directory was fetched on 18 December. The cached product catalogue matches the exact member's **43,818,769-byte size** and **CRC32 3632448830**; the cached 1997 technical PDF also matches its archive entry. This is a review of original manufacturer publications preserved by an archive, not a newly dated manufacturer edition or a fresh download of the complete product PDF. The supplementary product citation records this verification date and the exact member name. No new primary-document archive exception is introduced.

## Athena options and triple chainring limits

The same **1998 product catalogue, PDF spread 30**, lists **FD-11SRA3, FD-11FRA3, FD-12FRA3 and FD-13FRA3** under Athena nine-speed's optional triple front derailleurs. Each existing canonical record gains that explicit membership, while retaining both Racing Triple memberships.

The header for those exact four assemblies prints **22T capacity and 52T maximum chainring**, without handwritten annotation. This independently supports filling the three clamp models' existing `maximum_chainring_teeth` nulls with **52**; the braze-on record already has that value. The 1997 technical table agrees at 52T. The separate 1998 technical scan's printed 54 and unattributed handwritten correction remain disclosed in the clamp descriptions and source lists; the handwriting is not represented as an official erratum. The chainring value is taken from the unannotated product catalogue, not copied from the braze-on variant.

The [earlier Racing Triple review](campagnolo-racing-triple-followup.md) documents why those cells were initially unknown before this additional publication was reviewed. All four weights, configurations, existing primary documents and prior citations remain unchanged.

No schema or application changes are required. Catalogue validation, generated API/search/pages, comparison/filtering browser checks and the separate production read-only checks verify delivery. Deployment remains manual.
