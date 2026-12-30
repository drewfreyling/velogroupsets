# Racing Triple front-derailleur follow-up — 18 December 2026

**Subsequent source review:** the [1998 product catalogue follow-up](campagnolo-threadless-headsets.md#athena-options-and-triple-chainring-limits) supplies an unannotated 52T maximum for the three clamp models and lists all four assemblies as Athena nine-speed options. Those values and memberships are now recorded. The review below retains the evidence and uncertainty at the time of the initial additions.

Three missing clamp-on models extend the existing Racing Triple eight- and nine-speed inventories. The existing braze-on model receives the newer manufacturer weight reference. All record/specification keys follow existing records; schemas and application code remain unchanged.

| Complete model                                            | Actual mount reference |                 Selected manufacturer weight | Front capacity | Maximum chainring     |
| --------------------------------------------------------- | ---------------------- | -------------------------------------------: | -------------: | --------------------- |
| [FD-11FRA3](../data/components/campagnolo-fd-11fra3.json) | 28.6 mm clamp          |                                        114 g |            22T | Unresolved            |
| [FD-12FRA3](../data/components/campagnolo-fd-12fra3.json) | 32 mm clamp            |                                        115 g |            22T | Unresolved            |
| [FD-13FRA3](../data/components/campagnolo-fd-13fra3.json) | 35 mm clamp            |                                        115 g |            22T | Unresolved            |
| [FD-11SRA3](../data/components/campagnolo-fd-11sra3.json) | Braze-on               | **100 g**, replacing the 1997 98 g reference |            22T | 52T, already recorded |

The actual nominal 32 mm and 35 mm clamp references are retained as printed. Each is a distinct complete manufacturer code, rather than a list of available clamp diameters. All four assemblies are explicitly for triple chainrings; no rear-speed compatibility limit is inferred.

## Original manufacturer evidence

The [original 1998 technical specifications, PDF page 16 / printed page 14](https://www.campyonly.com/images/catalogs/1998/1998_tech_specs.pdf#page=16), identify the three clamp models, individual diameters, weights and 22T capacities. The [matching parts catalogue, part A, PDF page 39 / printed page 35](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%201998%20-%20Part%20A.pdf#page=39) prints the complete Racing Triple family as **FD-11SRA3 / FD-11/12/13FRA3**, alongside the clamp components. This exact publication already has [primary-document archive approval](campagnolo-component-coverage.md#exact-archived-publications-reviewed).

The original **1997 Technical Specifications V2**, `1997CampagnoloTechnicalSpecificationsV2.pdf`, PDF page **18 / printed page 16**, is preserved in the [CampyBike 1994–1999 archive](https://mail.prestacycle.co.uk/campybike/downloads/Campagnolo_1994_1999s.zip). It agrees at **114 / 115 / 115 g** for the same three codes and clamp references. Together with the 1998 family plate and the already established braze-on record, the two editions establish the references in the existing eight- and nine-speed Racing Triple inventories. No new groupset or speculative membership is added.

These previously retrieved manufacturer scans were reviewed from cache on 18 December. Their original retrieval dates remain **10 November** for the 1997 archive and **12 December** for the two 1998 PDFs. Review/retrieval dates are distinct from the printed publication years.

## Weight precedence and unresolved annotation

The [1998 braze-on table, PDF page 15 / printed page 13](https://www.campyonly.com/images/catalogs/1998/1998_tech_specs.pdf#page=15), explicitly lists **FD-11SRA3: 100 g, 22T capacity, 52T maximum chainring**. Its existing 1997 source gives 98 g. Under the [dated-publication rule](weights-guidelines.md), 100 g is selected; the old 98 g value, edition and citations remain in the description/source list. Its model, memberships, primary technical document and all existing specifications are preserved.

The 1997 clamp rows print a 52T maximum. The scanned 1998 clamp table prints **54** with handwritten changes toward **52** in its largest-chainring cells. Their author and manufacturer approval are unestablished. The new clamp records therefore keep `maximum_chainring_teeth: null`, with the conflicting references explained in each existing weight-description field. No handwritten mark is presented as an official erratum, and the braze-on model's unambiguous 52T value is not transferred to the clamp variants. The weight, diameter, triple configuration and 22T capacity rows are legible and unaffected by those annotations.

Field audits verify exact template keys and changes to the old braze-on record limited to its weight, description and one appended citation. Catalogue/schema tests, generated API/search/pages, desktop/mobile filtering/comparisons, Git-derived dates/sitemap and the production read-only checks cover delivery. Deployment remains manual.
