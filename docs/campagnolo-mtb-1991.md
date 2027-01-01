# Campagnolo MTB ranges in the January 1991 catalogue

Reviewed on **27 December 2026**. Adds **Olympus, Centaur MTB and Euclid**, with **ten new component records** and four listed references per groupset. The named Bullet control-pair family has one shared record across all three inventories. The catalogue now contains **eight manufacturers, 353 groupsets and 3,138 components**. Existing fields, schemas, component records and memberships are preserved.

| Range                                                                        | Recorded year | Manufacturer's standard build                         | PDF / printed page |
| ---------------------------------------------------------------------------- | ------------: | ----------------------------------------------------- | ------------------ |
| [Olympus 7/8-speed](../data/groupsets/campagnolo-olympus-7-8-speed.json)     |          1991 | Seven-speed freewheel, eight-speed equipment optional | 9 / 8              |
| [Centaur MTB 8-speed](../data/groupsets/campagnolo-centaur-mtb-8-speed.json) |          1991 | Eight-speed cassette hub                              | 10 / 9             |
| [Euclid 8-speed](../data/groupsets/campagnolo-euclid-8-speed.json)           |          1991 | Eight-speed cassette hub                              | 11 / 10            |

These are the documented **January 1991 reference configurations**. The manufacturer's [cover, PDF page 1](https://www.bikecatalogs.com/download/2341#page=1), is marked **1/91** and **GB**. Accordingly, `start_year: 1991` records availability in this dated English-language edition; it does not claim that the family was first introduced that year. The generation descriptions retain that boundary, following the existing [period Campagnolo reference-year policy](campagnolo-groupsets.md#the-1980s-road-groups). Centaur MTB is distinct from the later Centaur road groupsets.

## Original source review

The [original manufacturer catalogue preserved by Bike Catalogs](https://www.bikecatalogs.com/download/2341) was freshly downloaded and its SHA-256 matched the earlier reviewed copy. The actual rendered cover and [Olympus](https://www.bikecatalogs.com/download/2341#page=9), [Centaur](https://www.bikecatalogs.com/download/2341#page=10) and [Euclid](https://www.bikecatalogs.com/download/2341#page=11) plates were visually checked. Their filled circles identify standard equipment; open circles identify options. Rear-derailleur cage choices, front mounts, standard chainrings and hub-speed columns were read from those aligned original tables rather than the unreliable OCR.

Each new inventory contains a rear derailleur, front derailleur, crankset and the explicitly named Bullet control pair. The publication supplies manufacturer family designations for these references without printing individual complete-assembly codes. Those genuine public family names remain in `model_number`; the IDs identify curated catalogue references, not invented numerical manufacturer part numbers. `reference_edition` retains their provenance in the existing specifications map.

The shared **[Bullet pair](../data/components/campagnolo-bullet-1991-control-pair.json)** is listed by that public product-family name in every range table, with the left/right controls pictured together. Its memberships therefore come from the explicit range inventories. The record describes the named 1991 control-pair family and its documented seven-/eight-speed builds, rather than claiming a particular later assembly revision or universal compatibility.

Matching manufacturer-hosted technical documents remain unavailable for these references, so `technical_document` is explicitly null. The original archived manufacturer plates remain cited in `sources`; the existing technical-document archive allowlist is unchanged.

## Recorded configurations

| Reference                   | Sourced configuration                                                                                               |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Olympus rear derailleur     | Long cage selected as standard; seven-speed reference, eight-speed suitability explicitly stated                    |
| Centaur MTB rear derailleur | Long cage selected as standard; eight-speed standard build                                                          |
| Euclid rear derailleur      | Long cage selected as standard; eight-speed standard build                                                          |
| All three front derailleurs | Standard fixed clip-on Clamp configuration, triple front gearing                                                    |
| Olympus crankset            | Standard 170 mm arms and **46/36/26T**                                                                              |
| Centaur MTB crankset        | Standard 170 mm arms and **46/36/24T**                                                                              |
| Euclid crankset             | Standard 170 mm arms and **46/36/26T**                                                                              |
| Bullet controls             | Complete left/right pair; triple-front builds, with seven-/eight-speed catalogue configurations retained as options |

The separately listed ring sizes are recorded as individual options, not expanded into an assumed set of complete compatible combinations. Each crank model retains one canonical record with its actual standard configuration and the documented 175 mm arm alternative. The Centaur 24T inner ring remains distinct from Olympus/Euclid's standard 26T. Unknown BCDs remain unspecified.

Every rear derailleur has all four required sourced-or-null limits. Total capacity, largest/smallest sprocket limits and maximum front difference remain null: a cassette's tooth range does not establish those absolute derailleur limits. Each front derailleur also has an explicit null maximum front difference. Long cage is the manufacturer's standard option, not a Shimano SS/GS code or a compatibility inference. Available clamp-diameter lists are not published.

**All ten weights remain null.** The selected manufacturer range plates supply no qualified numerical weights for these assemblies. The crank dimensions above identify catalogued configurations, not weighings. The control record uses `weight_basis: "Pair"` and represents both units even while its weight is unknown.

## Later codes and further missing ranges

The [original 1993 spare-parts catalogue](https://www.disraeligears.co.uk/site/campagnolo_spare_parts_catalogue_-_1993_product_range.html), freshly retrieved from its archive, supplies useful later research leads. Its [index, page 1](https://www.disraeligears.co.uk/site/campagnolo_spare_parts_catalogue_-_1993_product_range_page_1.html), identifies **Record OR** and **Icarus** component programmes alongside Centaur. [Page 32](https://www.disraeligears.co.uk/site/campagnolo_spare_parts_catalogue_-_1993_product_range_page_32.html) identifies later **RD-12 CE / RD-13 CE** Centaur assemblies, and [page 53](https://www.disraeligears.co.uk/site/campagnolo_spare_parts_catalogue_-_1993_product_range_page_53.html) identifies the **BS-02 IC** Bullet service assembly. Those codes remain research leads; their equivalence to the earlier 1/91 references has not been established.

The original 1991 catalogue also explicitly names a **Tandem Road Group derived from Croce d'Aune** on [PDF page 12](https://www.bikecatalogs.com/download/2341#page=12), and a **Mountain Bike Tandem group based on Centaur** on [PDF page 13](https://www.bikecatalogs.com/download/2341#page=13). The [29 December tandem follow-up](campagnolo-tandem-1991.md) adds both named ranges, their shared timing cranks and 140 mm double-threaded rear hub, while preserving unknown weights and unverified numerical assembly codes. The [Xenon/Pista/Themis follow-up](campagnolo-xenon-pista-themis.md) now adds Themis under the existing Road category for its touring/city role and explicitly shares its standard Xenon and Olympus equipment.

Bottom brackets, headsets, seatposts, hubs, pedals and brakes visible in the plates remain inventory gaps pending clearer assembly identities. Existing road components are not assigned solely from a shared Campagnolo logo or similar appearance. Earlier family introduction dates and the precise 1991 numerical assembly codes also remain open research questions.

Catalogue validation, existing unit tests, documentation checks, a clean committed build and generated HTML/API/search/comparison/sitemap checks cover the additions. Browser tests remain focused on functionality. Existing catalogue records remain unchanged, and website deployment remains manual.
