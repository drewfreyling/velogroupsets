# Saint and XTR control-set weights

Reviewed on **1 January 2027**. Adds two missing Shimano control-set records with manufacturer-listed weights, using the existing schema and pair-weight rule. The catalogue contains **395 groupsets and 3,495 components** after these additions.

| Model                                                | Factory range | Pair weight | Reference configuration                                                                          |
| ---------------------------------------------------- | ------------- | ----------: | ------------------------------------------------------------------------------------------------ |
| [SL-M810](../data/components/shimano-sl-m810.json)   | Saint M810    |   **237 g** | Complete left/right Rapidfire Plus set, 3-speed front and 9-speed rear SIS                       |
| [SL-M970A](../data/components/shimano-sl-m970a.json) | XTR M970      |   **215 g** | Complete left/right Rapidfire Plus set, 3-speed front and 9-speed rear SIS; exact A-suffix model |

## Manufacturer evidence

The original [2009 Trade Sales Support Manual, PDF/printed p. 206](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=206) lists both exact model numbers under **Shift Lever Set**, with separate 237 g and 215 g average-weight cells. Its front/rear rows identify the triple/nine-speed configurations. These are per-model set figures, accepted as pair weights under the [shifter guidelines](weights-guidelines.md#shifters); neither figure is doubled.

The [2009 specification handbook, PDF/printed p. 17, dated 11 February 2008](https://productinfo.shimano.com/pdfs/product/archive/2009_SPECIFICATION.pdf#page=17) independently identifies both left and right controls under each exact model through its L/R bearing rows and front/rear SIS rows. It establishes the Saint and XTR series headings, Rapidfire Plus construction, instant and two-way release, cable adjustment, SP41 sealed outer casing, aluminum brackets and absence of an optical gear display. Only SL-M970A has multi-release. Cable and housing inclusion in the weighed reference is unspecified, so neither description claims they are included or excluded.

The [2008–2009 factory line-up, PDF p. 4 / printed p. 3, dated 10 February 2008](https://productinfo.shimano.com/pdfs/product/archive/2009_LINE-UP_CHART.pdf#page=4) separately names SL-M810 in the Saint M810 range. SL-M970A is retained under its exact published code, separately from the already-catalogued [SL-M970](../data/components/shimano-sl-m970.json). The earlier model's identity, sources and 215 g weight remain unchanged; no undocumented model equivalence is introduced.

The original manufacturer PDF pages were reviewed from cached copies; no new retrieval date is assigned to those cached publications. The handbook itself is the manufacturer-hosted technical reference. No PDF bytes are committed.

## Scope and validation

Every pre-existing curated record, membership, weight and schema is preserved. Both additions reuse established specification fields. Saint M810 gains one control pair and XTR M970 gains one control pair; compatibility alone is not used to assign any other membership.

ST-M970's weight cell is blank on the reviewed page. Its figure remains unresolved and is not copied from ST-M975. Unlabelled mechanical brake-lever and V-brake figures are not doubled or treated as qualified pair weights. Older Campagnolo material reviewed alongside these controls did not establish the missing weight configurations.

Validation covers the catalogue schema and relationships, catalogue unit tests, formatting, documentation links and preservation of the existing data. A committed static build is checked for the new HTML/API records, search/comparison pair weights, source links, parent memberships and Git-derived sitemap dates. Catalogue fact assertions stay outside Playwright; deployment remains manual.
