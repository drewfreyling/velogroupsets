# SRAM nine-speed weight references

**Partly superseded by the [2010–2011 product-catalogue review](sram-2010-2011-weight-review.md).** The table below records the earlier MY2008 figures, not the current weights for redesigned 2010 assemblies. The newer review corrects the source matching, retains older figures as history and leaves conflicting cage references unknown.

Reviewed on **29 December 2026**. Fills **five previously unknown weights** on existing SRAM nine-speed records. IDs, memberships, primary technical documents, capacities and construction specifications are preserved. No records or schema fields are added. Catalogue totals remain **eight manufacturers, 361 groupsets and 3,195 components**.

| Existing reference                                                                                              | Manufacturer weight | Exact source                                      |
| --------------------------------------------------------------------------------------------------------------- | ------------------: | ------------------------------------------------- |
| [X-9 long-cage rear derailleur](../data/components/sram-x9-2010-9-speed-long-rear-derailleur.json)              |               230 g | PDF 25 / printed 23, X-9 Long column              |
| [X-9 medium-cage rear derailleur](../data/components/sram-x9-2010-9-speed-medium-rear-derailleur.json)          |               225 g | PDF 25 / printed 23, X-9 Medium column            |
| [X-7 long-cage rear derailleur](../data/components/sram-x7-2010-9-speed-long-rear-derailleur.json)              |               275 g | PDF 25 / printed 23, X-7 Long column              |
| [X-5 long-cage rear derailleur](../data/components/sram-x5-2010-9-speed-long-rear-derailleur.json)              |               309 g | PDF 25 / printed 23, X5 Long column               |
| [X-5 indexed triple/nine-speed trigger pair](../data/components/sram-x5-2010-9-speed-trigger-control-pair.json) |      260 g per pair | PDF 34 / printed 32, X-5 front/rear control table |

## Original publication and dates

The original **[SRAM New Technical Specifications 2008, Rev. A](https://nuxx.net/files/bicycle/sram/NewTechSpecifications_RoadMTB_MY08_RevA.pdf)** explicitly states **Released March 2007**, copyright 2007, publication **95.3115.003.000 E**, on PDF page 2. The model-year title is not treated as the publication date. A fresh download from the nuxx.net archive matched the previously preserved original PDF byte-for-byte. The manufacturer-authored [rear-derailleur table](https://nuxx.net/files/bicycle/sram/NewTechSpecifications_RoadMTB_MY08_RevA.pdf#page=25) and [trigger-control table](https://nuxx.net/files/bicycle/sram/NewTechSpecifications_RoadMTB_MY08_RevA.pdf#page=34) were visually reviewed for column alignment.

The existing records use the later **[2010 SRAM Technical Manual](https://www.sram.com/globalassets/document-hierarchy/user-manuals/sram-mtb/drivetrain/2010-sram-technical-manual.pdf)** for their configuration references. That newer reviewed manual has no replacement weights for these assemblies. An empty weight entry does not override an earlier dated manufacturer figure. Each new description identifies the MY2008/March 2007 weight reference; none claims a new 2010 weighing or transfers a later ten-speed mass.

The archived publication is added to `sources`. Existing manufacturer-hosted `technical_document` links are preserved, and the technical-document archive allowlist is unchanged.

## Matching the assemblies

For each selected derailleur, the original table identifies the **same named eight/nine-speed SRAM 1:1 family and individual cage** as the existing record. All four capacity limits agree with the 2010 table: 45T total capacity for the long cages, 37T for X-9 Medium, 34T maximum sprocket, 11T minimum sprocket and 22T front difference. Published springs, pulleys and cage construction were also checked; a compatible speed rating alone was not used as a model match.

X-9 retains its stamped/anodized aluminum cage plates and cartridge-bearing/bushing pulley description. X-7 Long retains its aluminum outer/steel inner cage and hardened-bushing pulley reference. X-5 Long retains its steel cage, bushing pulleys and steel hanger bolt. Weights remain the original table values, without estimates or hardware deductions.

For the X-5 trigger pair, the older and later references identify indexed three-speed front/nine-speed rear controls, SRAM 1:1 rear actuation, stainless cables, Impulse release, window indicators and indexing adjusters. The table repeats the same **260 g per-model figure** beneath the front/rear columns. Under the existing [catalogue-set shifter rule](weights-guidelines.md#shifters), that figure is recorded for the complete left/right set and **is not doubled to 520 g**. No calculation fields are added. Additional cable/housing inclusion in the weighing is not separately established, which remains explicit in the description.

## Figures left unresolved

The source explicitly labels X-7 Medium and X-5 Medium weights **N/A**; their long-cage weights are not copied into those records.

The older X.0 table has an aluminum long cage and carbon-composite medium/short inner cages, while the existing 2010 references identify different cage-material combinations. Those earlier weights are not assigned to the later assemblies just because their family names or capacities match.

The older X-7 control table specifies a Teflon-coated rear cable, unlike the selected later all-stainless reference. Its 262 g figure is not substituted without establishing the same weighing configuration. Other unresolved weights and all pre-existing known weights remain unchanged.

## Validation

Checks cover the full catalogue schema/relationships, existing catalogue unit tests, documentation links, a clean committed build and generated HTML/API/search/comparison/sitemap output. A baseline archive comparison verifies that only these five weight values, descriptions, existing provenance keys and exact source citations changed in curated data. Browser tests remain focused on functionality. Website deployment remains manual.
