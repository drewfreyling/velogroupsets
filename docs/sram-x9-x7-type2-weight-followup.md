# SRAM X9 and X7 ten-speed weight follow-up

Reviewed on **29 December 2026**. Fills **four missing weights** and **two 36T maximum-sprocket limits** across four existing components. No components, memberships or schema fields are added. Totals remain **eight manufacturers, 361 groupsets and 3,195 components**.

| Existing component                                                             |         Weight | Manufacturer reference                                                                                               |
| ------------------------------------------------------------------------------ | -------------: | -------------------------------------------------------------------------------------------------------------------- |
| [RD-X9-A1](../data/components/sram-x9-10-speed-rear-derailleur.json)           |          204 g | Original non-clutch ten-speed **medium carbon/alloy cage**; 2013 PDF/printed page 43                                 |
| [X9 Trigger pair](../data/components/sram-x9-10-speed-trigger-pair.json)       | 230 g per pair | Original complete ten-speed left/right set; 2013 PDF/printed page 43; weighed double/triple front option unspecified |
| [RD-X9-T2-A1](../data/components/sram-x9-10-speed-type-2-rear-derailleur.json) |          250 g | Original Type 2 **medium cage**; 2013 PDF/printed page 41, corroborated by the 2014 family page 19                   |
| [RD-X7-T2-A1](../data/components/sram-x7-10-speed-type-2-rear-derailleur.json) |          239 g | Original Type 2 **3K-carbon cage**; 2014 PDF/printed page 20; weighed cage length unspecified                        |

## Original manufacturer publications

The original [2013 Product Collections](https://www.bikecatalogs.com/download/4136) and [2014 Product Collections](https://www.bikecatalogs.com/download/4139) books were downloaded from Bike Catalogs. The cited manufacturer pages were visually reviewed rather than relying on OCR alone. Their printed page numbers match these PDF positions. These scans supply supplementary citations; the existing manufacturer-hosted service documents remain the primary technical links.

The [2013 X9 plate, page 43](https://www.bikecatalogs.com/download/4136#page=43), explicitly states **204 g for the medium carbon/alloy non-clutch rear cage**, **36T cassette compatibility** and **230 g for the original trigger set**. Its photographed left/right controls and combined 2×10/3×10 listing establish a set reference under the [shifter guidelines](weights-guidelines.md#shifters). The weight is not doubled. The weighed front option and cable/clamp inclusions remain unspecified.

This later dated publication supplies the original X9 references held open in the [preceding review](sram-original-x7-ten-speed-weights.md#x9-figures-retained-as-unresolved). The original **2011** product plate lists **204 g for the medium RD** and **232 g for the 2×10 triggers**, while its family table lists **225 g for an unidentified RD configuration** and **230 g for an unselected trigger configuration**. Those earlier figures and their dates remain in the weight descriptions and source arrays; no unknown configuration is equated with another or adjusted by guessed hardware mass.

The [2014 X9 plate, page 19](https://www.bikecatalogs.com/download/4139#page=19), explicitly calls its trigger **UPDATED**, with a **new smaller design** and **232 g per pair**. That later redesign does not override the original controls merely because it shares the X9 family name. The existing original service grouping and identity stay intact; no updated control record is added in this weight-only review.

The [2013 Type 2 plate, page 41](https://www.bikecatalogs.com/download/4136#page=41), directly gives **250 g for the X9 medium cage** and **36T support**. The [2014 X9 page 19](https://www.bikecatalogs.com/download/4139#page=19) repeats 250 g for the Type 2 family without selecting the weighed cage; it does not supply a different medium-cage figure. The 2013 statement that the clutch adds about 30 g is not used to calculate another component's weight.

The [2014 X7 page 20](https://www.bikecatalogs.com/download/4139#page=20) directly identifies the **NEW X7 TYPE 2** assembly, **239 g**, **3K-carbon cage**, **Roller Bearing Clutch**, **Cage Lock** and **36T compatibility**. It offers short, medium and long cages without identifying the weighed length. The description retains that limitation, and no `cage` or `weight_reference_cage` is invented. Its 239 g is independently printed for Type 2; it is not transferred from the separate 239 g non-clutch carbon-long reference.

The existing [2020 service catalogue page 52](https://www.sram.com/globalassets/document-hierarchy/spare-parts/spare-parts-catalog-archive/2020-sram-spare-parts-catalog.pdf#page=52) maps the original Type 2 X9/X7 assembly codes separately from the [non-clutch assemblies on page 53](https://www.sram.com/globalassets/document-hierarchy/spare-parts/spare-parts-catalog-archive/2020-sram-spare-parts-catalog.pdf#page=53). No nine-speed or Type 2.1 weight is transferred between revisions.

## Boundaries and validation

Both Type 2 records gain the independently stated **36T maximum sprocket**. Total capacity, smallest sprocket and maximum front difference stay null; no limits are calculated from gearing spreads. The existing 2×10 metadata, clutch flags, identities, memberships, primary documents and earlier citations are preserved.

Crankset figures on these pages do not identify a compliant crank-length/ring/BB-exclusion reference. Front-derailleur family figures do not identify the weighed mount and clamp configuration. They remain research leads rather than canonical weights. No fields or schemas are introduced to accommodate these sources.

A baseline archive comparison verifies exactly four null-to-known weights, two null-to-36T limits and preservation of every other curated record. Checks cover catalogue validation, the existing unit tests, documentation links and a committed site build. A generated-output audit checks HTML, API lists/details, search, comparison and Git-derived sitemap dates. Browser tests remain focused on functionality; deployment remains manual.
