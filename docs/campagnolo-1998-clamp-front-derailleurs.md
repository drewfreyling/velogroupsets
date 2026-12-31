# Campagnolo 1998 clamp-on front derailleurs — 12 December 2026

Ten omitted double front derailleurs add **ten qualified weights and nineteen memberships across seven existing groupsets**. All specification names already occur in the catalogue. No schemas, application code, old records, model codes or groupset identities change.

| Complete model                                          | Named range | Weighed clamp reference | 1998 weight | Earlier 1997 figure for the identical reference  |
| ------------------------------------------------------- | ----------- | ----------------------: | ----------: | ------------------------------------------------ |
| [FD-31FRE](../data/components/campagnolo-fd-31fre.json) | Record      |                 28.6 mm |        98 g | 102 g                                            |
| [FD-12FRE](../data/components/campagnolo-fd-12fre.json) | Record      |                   32 mm |       103 g | 103 g                                            |
| [FD-13FRE](../data/components/campagnolo-fd-13fre.json) | Record      |                   35 mm |       104 g | 104 g                                            |
| [FD-11FCH](../data/components/campagnolo-fd-11fch.json) | Chorus      |                 28.6 mm |        98 g | 100 g                                            |
| [FD-12FCH](../data/components/campagnolo-fd-12fch.json) | Chorus      |                   32 mm |       101 g | 101 g                                            |
| [FD-03FCH](../data/components/campagnolo-fd-03fch.json) | Chorus      |                   35 mm |       102 g | 101 g                                            |
| [FD-41FVL](../data/components/campagnolo-fd-41fvl.json) | Veloce      |                 28.6 mm |        99 g | Different older model code; no transfer          |
| [FD-22FVL](../data/components/campagnolo-fd-22fvl.json) | Veloce      |                   32 mm |       101 g | Different older model code; no transfer          |
| [FD-23FVL](../data/components/campagnolo-fd-23fvl.json) | Veloce      |                   35 mm |       102 g | Different older model code; no transfer          |
| [FD-11FAV](../data/components/campagnolo-fd-11fav.json) | Avanti      |                 28.6 mm |       116 g | No unambiguous identical-code comparison adopted |

Every row independently prints **15T capacity** and a **54T maximum chainring**, under the heading **“for double chainrings”**. Those figures populate the existing front-speed, capacity, maximum-front-difference and maximum-chainring fields. No rear-speed count or chainline is inferred.

## Sources and exact identities

The original [1998 technical specifications, PDF page 14 / printed page 12](https://www.campyonly.com/images/catalogs/1998/1998_tech_specs.pdf#page=14), supplies each complete code, actual clamp reference, weight and limit. The diameter is part of each individual weighted row. The source's nominal **32 mm / 35 mm** references are retained as printed, without silently converting them to 31.8 mm / 34.9 mm. These are distinct manufacturer models, not lists of available clamp options or invented diameter suffixes.

The matching [original 1998 parts catalogue, part A](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%201998%20-%20Part%20A.pdf) confirms the actual manufacturer code families and clamp assemblies:

- **Record:** PDF page **37 / printed 33**, `FD-31/12/13FRE`.
- **Chorus:** PDF page **38 / printed 34**, `FD-11/12/03FCH`. The unusual **03** code is printed in both publications and is preserved.
- **Veloce:** PDF page **40 / printed 36**, `FD-41/22/23FVL`.
- **Avanti:** PDF page **42 / printed 38**, `FD-11FAV`.

Each primary technical-document field links its exact parts plate, using the [already approved publication path](campagnolo-component-coverage.md#exact-archived-publications-reviewed). The technical-specification PDF is a supplementary source; no new archive exception is introduced. Both 1998 PDFs were retrieved and hash-verified during the preceding same-day review. The weight table and matching complete-code headings were visually/textually reviewed for this pass.

## Edition precedence and memberships

The original **1997 Technical Specifications V2**, `1997CampagnoloTechnicalSpecificationsV2.pdf`, PDF page **16 / printed 14**, is preserved in the [CampyBike 1994–1999 archive](https://mail.prestacycle.co.uk/campybike/downloads/Campagnolo_1994_1999s.zip). The previously retrieved scan was reviewed from cache, retaining its original 10 November retrieval date. Its six identical Record/Chorus model-and-diameter references supply the older figures above. The newer dated **1998** figures are selected, with the three changed 1997 values and both editions retained in the weight descriptions/citations. No existing canonical weight is overwritten.

That 1997 table explicitly assigns the Record models to **Record eight- and nine-speed**, and the Chorus models to **Chorus eight- and nine-speed plus Athena**. Athena's reference is the existing eight-speed range in that edition; no Athena nine-speed membership is inferred. Those exact component codes therefore have shared canonical records across the documented inventories. The [1998 control table, PDF page 25](https://www.campyonly.com/images/catalogs/1998/1998_tech_specs.pdf#page=25), identifies Veloce as nine-speed and Avanti as eight-speed in that same edition; it does not assign a rear-speed compatibility limit to a front derailleur. Veloce's later **41/22/23** codes remain limited to its reviewed 1998 nine-speed reference; the old **31/12/13** Veloce codes are not treated as aliases. Avanti's 1998 parts plate resolves the exact clamp assembly without normalising the ambiguous code printed in the 1997 clamp row.

The existing braze-on models keep their own records and weights. A group inventory can include documented assemblies from multiple editions; that does not claim identical original launch equipment or simultaneous availability. No clamp diameter, optional adapter, compatibility-only membership or weight deduction is invented.

Field audits check that every new property name already exists, all old records and schemas remain unchanged, and all weights identify their actual clamp references. Catalogue/schema tests, generated API/search/pages, desktop/mobile group filtering and comparisons, Git-derived dates/sitemap and production read-only checks verify delivery. Deployment remains manual.
