# SRAM pre-Eagle mountain-bike ranges

The [NX/EX1 service-page follow-up](sram-nx-ex1-service-weights.md) fills **RD-NX-1-A1 at 322 g**, **PC-1110 at 259 g / 114 links** and **XG-899 at 320 g / 11–48T**, plus NX's 42T maximum and two manufacturer technical links. The later [NX control review](sram-nx-controls-red-yaw-weights.md) fills its original **142 g trigger** and adds the **144 g Grip Shift** alternative. The counts and source limitations below describe the initial review.

Reviewed on **26 December 2026**. Adds **six groupsets, 32 component records and 19 weights**, using existing catalogue fields and types. The existing PG-1130 cassette gains a documented NX membership; its identity, weight, specifications, earlier memberships and sources are preserved. After this batch the catalogue contains **eight manufacturers, 344 groupsets and 3,092 components**.

## Ranges and introduction dates

| Range                                                        | Start | Category | Components |
| ------------------------------------------------------------ | ----: | -------- | ---------: |
| [XX1 eleven-speed](../data/groupsets/sram-xx1-11-speed.json) |  2012 | MTB      |          6 |
| [X01 eleven-speed](../data/groupsets/sram-x01-11-speed.json) |  2013 | MTB      |          6 |
| [X1 eleven-speed](../data/groupsets/sram-x1-11-speed.json)   |  2014 | MTB      |          7 |
| [GX eleven-speed](../data/groupsets/sram-gx-11-speed.json)   |  2015 | MTB      |          7 |
| [NX eleven-speed](../data/groupsets/sram-nx-11-speed.json)   |  2016 | MTB      |          5 |
| [EX1 eight-speed](../data/groupsets/sram-ex1-8-speed.json)   |  2016 | MTB      |          4 |

SRAM's [manufacturer history](https://www.sram.com/en/company/about/history) explicitly places XX1's 1×11 introduction in **2012**. Contemporary launch reports establish **[X01 on 1 August 2013](https://www.bikeradar.com/news/sram-x01-groupset-first-look)**, **[X1 on 2 May 2014](https://www.bikeradar.com/news/sram-x1-first-look)**, **[GX on 2 April 2015](https://www.bikeradar.com/news/sram-gx-groupset-first-look-2)**, **[NX on 11 February 2016](https://www.bikeradar.com/news/sram-nx-the-most-affordable-1x11-drivetrain-yet)** and **[EX1 on 3 June 2016](https://www.bikeradar.com/news/sram-gives-e-mountain-bikes-a-little-something-extra)**. Introduction dates come from the publications and article bodies, rather than retrieval dates or later service-manual editions.

These are distinct from the existing twelve-speed Eagle, AXS and Transmission generations. EX1 is the original eight-speed mid-drive e-MTB system. Later reviews add [GX's two-chainring branches](sram-gx-double-ranges.md), [seven-speed X01 DH](sram-xx-x0-and-x01-dh.md) and [ten-speed X01 DH](sram-30-x01-dh-ten-speed.md). The group introduction year does not imply that every later documented hardware revision existed at launch.

## Original publications and identities

The original **[2016 SRAM catalogue](https://propartes.com/wp-content/uploads/2021/06/Catalogo-SRAM.pdf)** was downloaded from distributor Propartes and matched to the earlier reviewed copy. It remains a manufacturer publication despite its current distributor hosting. Range pages **74–86** and the visually reviewed original specification tables on **PDF/printed pages 140–142** establish the XX1/X01/X1/GX inventories and weights below. The catalogue directly lists the shared PC-XX1 and PC-X1 chains under both relevant ranges; membership is not inferred from compatibility.

The **[2020 SRAM Spare Parts Catalog Rev J](https://www.sram.com/globalassets/document-hierarchy/spare-parts/spare-parts-catalog-archive/2020-sram-spare-parts-catalog.pdf)** supplies manufacturer-hosted service references: **page 13** covers RD-NX-1-A1, **page 51** the earlier XX1/X01/X1 and RD-EX1-A1 families, **page 59** GX 1×11, and **page 71** the earlier XX1/X01 and SL-EX1-A1 triggers. SRAM's live site returned HTTP 403 during this review; these manufacturer documents and the history page were reviewed from the existing local copies, rather than claimed as newly retrieved from SRAM.

Where a numeric assembly revision cannot be tied to the 2016 weight reference, the record retains the actual public manufacturer family designation, such as **XX1 X-HORIZON** or **GX X-ACTUATION Trigger**, instead of inventing a numeric model code or transferring a weight across revisions. The later twelve-speed **SL-GX-1-A1** record is not reused for the earlier eleven-speed trigger. Components without a verified matching manufacturer-hosted technical document retain `technical_document: null` and their reviewed source citations.

NX's original launch report supplies its component list and configurations, including **PC-1110** and the existing **PG-1130**. Its manufacturer-supplied images and attributed specifications establish those research leads, but this batch does not relabel its quoted weights as original manufacturer weight-table references. Its alternative 94 mm BCD and direct-mount crank configurations are documented as alternatives; the BCD is not assigned to a direct-mount ring.

For EX1, **[Sport Import's 2018 distributor catalogue, PDF page 75 / printed page 377](https://www.sportimport.de/downloads/SI_Kataloge/Sport_Import_Katalog_2018-Seite303_401-SRAM-Teil1-Screen.pdf#page=75)** provides the 289 g derailleur, explicit 48T maximum and 122 g rear trigger references. **[The 2019 distributor catalogue, PDF page 15 / printed page 177](https://www.sportimport.de/downloads/SI_Kataloge/2019/Sport_Import-Katalog_2019-SRAM.pdf#page=15)** independently lists the EX1 drivetrain, XG-899 11–48T cassette and PC EX1 chain. These are labelled distributor references, not direct manufacturer weight-table figures. Distributor article numbers are not treated as manufacturer model numbers.

## Weight references

| Reference      | Weight | Configuration and source                                                                 |
| -------------- | -----: | ---------------------------------------------------------------------------------------- |
| XX1 X-HORIZON  |  245 g | Original eleven-speed derailleur; 2016 manufacturer table 140                            |
| X01 X-HORIZON  |  250 g | Original eleven-speed derailleur; table 140                                              |
| X1 X-HORIZON   |  256 g | Eleven-speed derailleur; table 141                                                       |
| GX X-HORIZON   |  265 g | Eleven-speed 1× derailleur; table 142                                                    |
| XX1 Trigger    |  110 g | Single right-hand 1×11 control; table 140                                                |
| X01 Trigger    |  125 g | Single right-hand 1×11 control; table 140                                                |
| X1 Trigger     |  121 g | Single right-hand 1×11 control; table 141                                                |
| GX Trigger     |  122 g | Single right-hand 1×11 control; table 142                                                |
| XX1 Grip Shift |  140 g | Single right-hand 1×11 control, including clamps, cable and JAWS lock-on grip; table 140 |
| X01 Grip Shift |  143 g | Same explicitly included hardware; table 140                                             |
| GX Grip Shift  |  144 g | Same explicitly included hardware; table 142                                             |
| XG-1199        |  268 g | Eleven-sprocket 10–42T XD cassette; table 140 and range page 75                          |
| XG-1195        |  268 g | Eleven-sprocket 10–42T XD cassette; table 140 and range page 76                          |
| XG-1180        |  315 g | Eleven-sprocket 10–42T XD cassette; table 141 and range page 81                          |
| XG-1150        |  394 g | Eleven-sprocket 10–42T XD cassette; table 142 and range page 83                          |
| PC-XX1         |  252 g | Manufacturer's 114-link reference, shared by XX1/X01; table 140                          |
| PC-X1          |  258 g | Manufacturer's 114-link reference, shared by X1/GX; tables 141/142                       |
| RD-EX1-A1      |  289 g | Eight-speed e-MTB derailleur; 2018 distributor reference                                 |
| SL-EX1-A1      |  122 g | Single right-hand 1×8 trigger; 2018 distributor reference                                |

Genuine single controls use the existing **Single / Right / front_speeds: 1** configuration. Trigger references do not establish cable/clamp inclusion, which remains explicit in their descriptions. The Grip Shift figures explicitly include that hardware and the grip. Chain link counts identify the actual weighed references; connector inclusion is not assumed. Cassette lockring inclusion follows the existing catalogue convention.

**Thirteen new component weights remain null.** Seven 2016 cranks have published figures with an exact **24 mm spindle / 175 mm / 32T** configuration: XX1 and X01 **546 g**, X1-1400 **680 g**, X1-1200 **705 g**, X1-1000 **745 g**, GX-1400 **680 g** and GX-1000 **720 g**. However, the reviewed tables do not explicitly establish BB exclusion. Those source figures remain in their descriptions, with no assumed deduction or canonical weight. The distinct X1/GX construction models are retained, while chainring sizes remain options within each model. XX1/X01's direct-mount reference is identified explicitly and is not silently merged with an earlier bolted-spider physical assembly.

NX's four new weights remain unknown pending a qualifying original publication. The reviewed EX1 cassette and chain inventories supply no numeric weight. Its 144-link retail chain length is not misrepresented as a weighed reference. EX1 crank arms sold without a ring are not added as a complete crankset.

## Limits and validation

Every new derailleur includes all four required sourced-or-null limits. The original XX1/X01/GX tables explicitly identify 10–42T cassette compatibility; X1's range page identifies the same drivetrain range. Their supported 42T maximum is recorded. Unpublished total capacities, smallest-sprocket limits and front-chainring differences remain null rather than calculated from the cassette spread or one-chainring layout. EX1's 48T maximum comes directly from its distributor listing. No Shimano SS/GS cage codes are invented for these SRAM models.

Catalogue/schema checks, existing unit tests and documentation validation cover this batch. A clean committed build and generated HTML/API/search/comparison/sitemap audit check the six inventories, shared identities, source links, exact weights and Git-derived modification dates. Browser tests remain focused on functionality. Website deployment remains manual.
