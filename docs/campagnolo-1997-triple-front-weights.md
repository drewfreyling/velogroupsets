# Campagnolo 1997 triple front-derailleur weights

Reviewed on **26 December 2026**. The original manufacturer technical tables and matching parts plates establish **five missing weighted model records** for the existing Veloce and Avanti eight-speed inventories. These are additional 1997 component identities, rather than replacement weights for differently coded later models.

| Model                                                     | Range         | Actual weighed mount            | Weight | Technical Specifications V2 PDF / printed page |
| --------------------------------------------------------- | ------------- | ------------------------------- | -----: | ---------------------------------------------- |
| [FD-11FVL3](../data/components/campagnolo-fd-11fvl3.json) | Veloce Triple | 28.6 mm clamp                   |  114 g | 18 / 16                                        |
| [FD-12FVL3](../data/components/campagnolo-fd-12fvl3.json) | Veloce Triple | 32 mm clamp                     |  115 g | 18 / 16                                        |
| [FD-13FVL3](../data/components/campagnolo-fd-13fvl3.json) | Veloce Triple | 35 mm clamp                     |  115 g | 18 / 16                                        |
| [FDI01SAV3](../data/components/campagnolo-fdi01sav3.json) | Avanti Triple | Braze-on, without clamp adapter |  116 g | 17 / 15                                        |
| [FDI01FAV3](../data/components/campagnolo-fdi01fav3.json) | Avanti Triple | 28.6 mm clamp                   |  131 g | 18 / 16                                        |

Each exact technical row separately lists its model code, mass, mount, **triple chainrings**, **22T capacity** and **52T maximum chainring**. The capacity is recorded directly as the maximum front-chainring difference as well as in the existing capacity field. Clamp sizes identify the weighed assemblies; no availability-only clamp lists are added. Rear-speed compatibility and chainline remain unspecified.

## Sources and assembly identity

The original **1997 Technical Specifications V2**, member `1997CampagnoloTechnicalSpecificationsV2.pdf` in the [CampyBike 1994–1999 archive](https://mail.prestacycle.co.uk/campybike/downloads/Campagnolo_1994_1999s.zip), supplies the weights on **PDF pages 17–18 / printed pages 15–16**. The previously retrieved manufacturer scans were checked visually again; citations retain their original **10 November 2026** retrieval date. This review does not infer a new publication date from the cache.

The matching **1997 Spare Parts Catalogue**, archived by Disraeli Gears, supplies each primary technical document:

- [Page 35, Veloce Triple](https://www.disraeligears.co.uk/site/campagnolo_spare_parts_catalogue_-_1997_page_35.html), explicitly headed **FD-11SVL3 – FD-11/12/13FVL3**, identifies the three clamp models and the 28.6, 32 and 35 mm clamp parts.
- [Page 37, Avanti Triple](https://www.disraeligears.co.uk/site/campagnolo_spare_parts_catalogue_-_1997_page_37.html), explicitly headed **FDI01SAV3 – FDI01FAV3**, identifies both complete braze-on and 28.6 mm clamp assemblies.

Both original parts plates were retrieved and viewed on 26 December. They belong to the already [approved 1997 manufacturer spare-parts publication](campagnolo-record.md#approved-archived-manufacturer-documents); no archive exception or validator change is introduced.

The Veloce references join **Veloce eight-speed** and the Avanti references join **Avanti eight-speed**, following their named manufacturer range plates. No memberships in other groupsets are inferred from the technical table's compatibility footnotes. The existing [FD-21FVL3](../data/components/campagnolo-fd-21fvl3.json) and [FD-22FVL3](../data/components/campagnolo-fd-22fvl3.json) references remain distinct, with their existing nine-speed memberships and weights. The existing Avanti double model FDI01SAV keeps its unknown weight; neither triple mass is transferred to it.

No bare-clamp mass, adapter deduction, later-model figure or handwritten correction is used. No figure is selected for the differently coded Veloce triple braze-on assembly, whose model code differs between the reviewed technical row and the parts plate.

## Validation

Checks cover existing field names, unchanged baseline records, qualified front-derailleur weight configurations, catalogue/schema relationships, catalogue unit tests and documentation links. Generated HTML/API/search/comparison output, both affected inventories and Git-derived dates/sitemap `lastmod` are checked. Existing browser functionality suites remain unchanged; deployment stays manual.
