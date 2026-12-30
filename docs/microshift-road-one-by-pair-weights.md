# microSHIFT R8/R9 1× control-pair weights — 20 December 2026

The original [2026 manufacturer catalogue](https://www.microshift.com/wp-content/uploads/2026/11/2026_-Microshift_Catalog_261105.pdf), retrieved on 18 December, identifies R9 on **PDF spread 27 / printed pages 49–50** and R8 on **PDF spread 28 / printed pages 51–52**. Both range headings explicitly include **1/2/3×** configurations. Their left-hand tables list the exact brake-only left lever and right shifter codes, including separate short-reach versions.

This review adds four previously omitted complete 1× control pairs, using existing fields and schemas:

| Range and reach | Exact left/right models                                                                             | Manufacturer side figures | Calculated pair |
| --------------- | --------------------------------------------------------------------------------------------------- | ------------------------- | --------------: |
| R8, standard    | [SB-R400-L-BK / SB-R480-R-BK](../data/components/microshift-sb-r400-l-bk-sb-r480-r-bk.json)         | Left 160 g; right 230 g   |           390 g |
| R8, short       | [SB-R400(S)-L-BK / SB-R480(S)-R-BK](../data/components/microshift-sb-r400s-l-bk-sb-r480s-r-bk.json) | Left 160 g; right 230 g   |           390 g |
| R9, standard    | [SB-R400-L-BK / SB-R490-R-BK](../data/components/microshift-sb-r400-l-bk-sb-r490-r-bk.json)         | Left 160 g; right 230 g   |           390 g |
| R9, short       | [SB-R400(S)-L-BK / SB-R490(S)-R-BK](../data/components/microshift-sb-r400s-l-bk-sb-r490s-r-bk.json) | Left 160 g; right 230 g   |           390 g |

## Weight and configuration scope

Each pair contains a complete **brake-only left lever** and a complete **right shift/brake control** for eight or nine rear speeds. The catalogue explicitly places both sides within the named range; membership does not come from its Shimano compatibility text. Its 1× heading and brake-only left control establish the recorded single-chainring configuration.

The [manufacturer-side calculation rule](weights-guidelines.md#shifters) permits adding these two separately published weights. Each record retains `weight_basis: "Pair"`, both exact side models, `left_weight_g: 160`, `right_weight_g: 230`, `weight_method: "Sum of manufacturer side weights"` and **160 + 230 = 390 g** in its description. No side is doubled. The 226 g left **double/triple** shifters are not substituted, and standard/short controls are not mixed. Cable and housing inclusion remains unspecified.

These are complete drop-bar pairs, rather than the genuine single right-hand MTB controls covered by the separate 1× exception. Their recorded reach is the manufacturer's standard/short version, not an invented numerical reach measurement.

The existing SB-R482/SB-R483 eight-speed and SB-R492/SB-R493 nine-speed double/triple pair identities, weights and sources remain unchanged. The new 1× combinations do not duplicate those configurations. No old two-chainring or three-chainring weight is overwritten with a later differently coded side reference.

## Other leads checked

The 2026 Super Short table still lists CS-EH093 11–38T at 488 g. The live manufacturer ADVENT page and CS-EH093 model redirect identify the **11–42T** version, while the attempted exact 11–38T model paths return 404. They do not establish the required exact range membership for the 11–38T variant, so it remains a lead rather than a new record. Its mass is not transferred to the existing 11–42T cassette.

The reviewed 2018/2019 SRAM spare-parts books supply replacement-part references rather than qualified new chain weights. The older same-publication PC-1031/PC-1130 contradictions remain unresolved; distributor and undated web figures are not used to override those manufacturer publications. Campagnolo's reviewed older control drawings do not add qualified pair weights, and its Athena triple options do not identify which material configuration receives the catalogue's lighter-option figure.

## Verification

The original R8/R9 PDF pages were checked visually for exact model codes, range headings, left brake-only function, reach variants, speed counts and individual weights. Checks verify four unique new configurations, the arithmetic, reuse of existing property names and byte-for-byte preservation of all prior catalogue files and schemas. Catalogue validation, Python tests, generated API/search/page/sitemap checks and existing application/CI functionality suites cover delivery. No per-model Playwright assertions are added. Deployment remains manual.
