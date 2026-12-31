# SRAM XX, X0 and X01 DH

The [ten-speed DH follow-up](sram-30-x01-dh-ten-speed.md) now adds that branch separately, with short/medium Exact Actuation rear derailleurs, a single X0 right-hand control and the explicitly shared DH crank/PC-1091 chain. The original counts and remaining-branch notes below describe this initial review.

Reviewed on **26 December 2026**, following the [six pre-Eagle range additions](sram-pre-eagle-mtb.md). Adds **three MTB groupsets, 19 component records and 13 weights**, using existing fields and types. Two existing chain records gain explicit memberships without changing their weights or specifications. The catalogue now contains **eight manufacturers, 347 groupsets and 3,111 components**.

| Range                                                            | Start | Components | Scope                                                                        |
| ---------------------------------------------------------------- | ----: | ---------: | ---------------------------------------------------------------------------- |
| [XX ten-speed](../data/groupsets/sram-xx-10-speed.json)          |  2009 |          7 | Original 2×10 family, distinct from XX Eagle/Transmission                    |
| [X0 ten-speed](../data/groupsets/sram-x0-10-speed.json)          |  2010 |          8 | Ten-speed generation, distinct from earlier nine-speed X0 and later X0 Eagle |
| [X01 DH seven-speed](../data/groupsets/sram-x01-dh-7-speed.json) |  2014 |          6 | Original seven-speed downhill branch, distinct from X01 eleven-speed         |

These are sourced starter inventories. Forks, shocks and partly specified brake systems are not added simply because SRAM marketed matching products alongside a drivetrain. X01 DH's separately introduced ten-speed branch remains follow-up work.

## Introduction years and sources

Contemporary launch reports establish **[XX on 27 May 2009](https://www.bikeradar.com/news/sram-unveil-new-xx-mountain-bike-groupset)**, **[the model-year 2011 X0 ten-speed generation on 16 April 2010](https://www.bikeradar.com/news/sram-x9-and-x0-components-first-look)** and **[X01 DH on 4 March 2014](https://www.bikeradar.com/news/sram-x01-dh-downhill-specific-groupset-first-look)**. X0's record uses its actual 2010 announcement, rather than the 2011 model year or the earlier introduction of the X0 name. The later catalogue does not establish that every listed configuration existed in the first year.

The original **[2016 SRAM manufacturer catalogue](https://propartes.com/wp-content/uploads/2021/06/Catalogo-SRAM.pdf)**, preserved by distributor Propartes, supplies the component facts: **PDF/printed pages 90–91 and 145–146** for XX, **92–93 and 145–146** for X0, and **78–79 and 141** for X01 DH. The original table columns on pages **79, 145 and 146** were visually checked. This is the same original file downloaded and verified during the preceding review, not distributor-authored specifications.

The locally reviewed **[2020 SRAM Spare Parts Catalog Rev J](https://www.sram.com/globalassets/document-hierarchy/spare-parts/spare-parts-catalog-archive/2020-sram-spare-parts-catalog.pdf)** provides service references on **page 51** for X01 DH, **52** for X0 Type 2/2.1, **53** for earlier non-clutch X0 and **71** for the X01 DH trigger. SRAM's live site returned HTTP 403; no fresh manufacturer download is claimed. Public manufacturer family designations identify records where an exact numeric revision cannot be tied to the period reference. Service-part stock numbers are not invented as complete-assembly model numbers. Missing matching manufacturer-hosted technical documents remain null.

## Qualified weight references

| Component                         | Weight | Actual reference                                                       |
| --------------------------------- | -----: | ---------------------------------------------------------------------- |
| XX rear derailleur                |  181 g | 2016 manufacturer family reference; weighed cage option unspecified    |
| XX front derailleur               |  116 g | Explicit direct-mount variant, 2×10                                    |
| XX Trigger                        |  183 g | Explicit left/right pair                                               |
| XX Grip Shift                     |  287 g | Catalogued 2×10 left/right set, including clamps, cable and JAWS grips |
| XG-1099                           |  208 g | Ten-sprocket 11–36T; separate 11–32T option is 185 g                   |
| X0 rear derailleur without clutch |  203 g | 2016 manufacturer family reference, cage unspecified                   |
| X0 rear derailleur with clutch    |  235 g | Explicit Roller Bearing Clutch option, cage unspecified                |
| X0 Trigger                        |  232 g | Explicit left/right pair; double/triple options listed together        |
| X0 Grip Shift                     |  287 g | Catalogued left/right set, including clamps, cable and JAWS grips      |
| PC-1091                           |  260 g | Ten-speed chain at the manufacturer's 114-link reference               |
| GXP Team                          |  106 g | Team bearing variant; weighed shell/thread configuration unspecified   |
| X01 DH Trigger                    |  125 g | Single right-hand 1×7 control                                          |
| XG-795                            |  136 g | Seven-sprocket XD cassette: 10–12–14–16–18–21–24T                      |

The new pair records follow the [weight guidelines](weights-guidelines.md#shifters): explicit per-pair figures are retained, and a catalogue per-model figure is accepted for a model catalogued as a complete left/right set. No unlabelled right-hand figure is doubled. X01 DH's genuine single seven-speed control uses the existing Single/Right/1×7 fields. Its dated 2016 manufacturer 125 g reference takes precedence over the 2014 launch report's older SRAM-attributed 91 g claim; the latter remains named in its description. Exact numeric revision equivalence is not assumed.

X0's **203 g without clutch / 235 g with clutch** references are distinct physical options, not conflicting weights for an identical assembly. The older 2010 launch report's 190 g claim does not establish the same cage/revision and does not override the dated 2016 manufacturer table. The cage of each weighed reference stays unidentified. No Shimano SS/GS code is inferred from the manufacturer's short/medium/long options.

The XX range page explicitly lists **PC-1091R** and X01 DH's seven-speed page lists **PC-XX1**. Both reuse their existing canonical chain records. Their 251 g / 252 g weights and 114-link references remain unchanged, including PC-1091R's existing dated-publication explanation. Original PC-1091 is separate from PC-1091R. No chain weight is scaled, and unspecified PowerLock inclusion is not assumed. GXP Team's X0 membership is explicit in the launch report; the 2016 manufacturer table supplies its 106 g weight independently.

## Dimensions and unresolved references

- XX's crankset has a documented **120/80 mm BCD**, 170/175 mm arms and 39/26T or 42/28T gearing. X01 DH has a **94 mm BCD**, 165/170/175 mm arms and 30/32/34/36/38T options. Chainring options stay on one record per crank model.
- XX's direct-mount front derailleur has an explicit **15T maximum front difference** and **45T maximum chainring**. Its 116 g weight is not applied to the separate 118 g low-clamp or 120 g high-clamp assemblies, whose weighed diameters remain unidentified.
- XX and X0 rear derailleurs explicitly support a **36T maximum sprocket**. Unpublished total capacities, smallest-sprocket limits and maximum front differences remain null. X01 DH's cassette tooth sequence is not used to invent absolute rear-derailleur limits.
- Three crank weights remain unknown. XX's **754 g at 175 mm / 39/26T** and X0's **774 g at 175 mm / 38/24T** include GXP bottom brackets without specifying the weighed bearing variant. The separately listed 102 g Ceramic, 106 g Team and 107 g XR references are not interchangeable deductions. X01 DH's **655 g at 165 mm / 36T** does not explicitly establish BB exclusion. No crank-only mass is estimated.
- **XG-1080 remains unknown:** range page 93 says **315 g**, while table 146 says **239 g**, both for ten-speed **11–36T** in the same 2016 publication. The contradiction and both citations are retained; a later page number is not a newer dated publication.
- Two X01 DH cage records retain unknown weights. The family table gives **257 g short / 263 g medium**, but includes separate seven-speed X-Actuation and ten-speed Exact Actuation variants without identifying the weighed speed/revision. These figures remain research leads rather than being transferred to a specific seven-speed assembly.

These six unresolved new weights remain explicit nulls. Existing schemas and catalogue identities are preserved. Catalogue checks, existing unit tests, documentation validation, a clean committed build and generated HTML/API/search/comparison/sitemap checks cover the additions. Browser tests remain focused on functionality, and website deployment stays manual.
