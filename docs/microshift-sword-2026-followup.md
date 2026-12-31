# microSHIFT Sword catalogue follow-up — 18 December 2026

The [20 December additional-control review](microshift-sword-extra-control-weights.md) adds the missing brake/dropper control pair and single right-hand BS-G10-R from the same manufacturer product table. The existing control weights remain unchanged.

The original [2026 manufacturer catalogue](https://www.microshift.com/wp-content/uploads/2026/11/2026_-Microshift_Catalog_261105.pdf) supplies four missing component references, a newer rear-derailleur weight and a conflicting capacity that must remain unresolved. Existing record and specification field names are reused; no schemas or application code change.

## Added cassettes

**PDF spread 20 / printed page 35**, within the Sword range, lists both exact configurations:

| Model                                                       | Speeds | Tooth range | Manufacturer weight |
| ----------------------------------------------------------- | -----: | ----------- | ------------------: |
| [CS-G105](../data/components/microshift-cs-g105-11-38.json) |     10 | 11–38T      |               336 g |
| [CS-H105](../data/components/microshift-cs-h105-11-38.json) |     10 | 11–38T      |               453 g |

Both rows explicitly print **11/13/15/17/19/21/24/28/32/38T**. Each gets its own canonical configuration record with the full sequence and the complete-cassette reference. Lockring inclusion follows the [existing cassette convention](weights-guidelines.md#cassettes). Membership is assigned only to Sword, where the models are inventoried; no other groupset is inferred from compatibility.

## Exact control-pair references

**PDF spread 19 / printed page 34** lists these separate side codes under Sword:

| Complete pair                                                                                 | Configuration         | Published left | Published right | Calculated pair |
| --------------------------------------------------------------------------------------------- | --------------------- | -------------: | --------------: | --------------: |
| [SB-G7000-R-B / SB-G7000-L](../data/components/microshift-sb-g7000-r-b-sb-g7000-l.json)       | 1×10; brake-only left |          176 g |           256 g |       **432 g** |
| [SB-G7000-R-B / SB-G7020-2L-B](../data/components/microshift-sb-g7000-r-b-sb-g7020-2l-b.json) | 2×10; shifting left   |          252 g |           256 g |       **508 g** |

These sums use the [manufacturer side-weight rule](weights-guidelines.md#shifters). Each record retains both exact side model numbers, the original side figures, `weight_basis: "Pair"`, `weight_method: "Sum of manufacturer side weights"` and the arithmetic in its weight description. Cable/housing inclusion is unspecified.

The earlier [SB-G7000](../data/components/microshift-sb-g7000.json) and [SB-G7020](../data/components/microshift-sb-g7020.json) references remain unchanged at 466 g and 552 g. Their earlier source does not select the catalogue's exact `-R-B` / `-2L-B` codes, so those identities are not silently equated or overwritten. The 2026 models are manufacturer-listed together within Sword; compatibility wording alone is not used to add them to ADVENT X.

## Newest dated rear-derailleur weight

The same **PDF spread 19 / printed page 34** gives [RD-G7005M](../data/components/microshift-rd-g7005m.json) at **308 g** for the complete medium-cage, clutch-equipped 1×10 assembly, with 37T capacity and a 42–48T largest-sprocket range. This supersedes the **305 g** figure from its earlier undated manufacturer product page under the [dated-publication rule](weights-guidelines.md#recording-a-weight). The old figure, its undated status, primary document and source citation are retained. No specification keys or values change in this record, and the lower end of the largest-sprocket range is not presented as a smallest-sprocket limit.

## Same-publication capacity conflict

[RD-G7025L](../data/components/microshift-rd-g7025l.json) appears at **45T total capacity** on the Sword range table, **PDF spread 19 / printed page 34**. The same exact model appears at **44T** in the rear-derailleur directory, **PDF spread 42, right-hand page**. Both source rows were checked visually. Neither row distinguishes another cage or configuration, so the existing `total_capacity_teeth` becomes explicit null rather than selecting one value. Both citations and the earlier undated 44T reference are retained and the discrepancy is explained in the existing description field. Its **329 g** weight and all other specifications remain unchanged.

## Verification and remaining limits

The manufacturer-hosted PDF was retrieved on 18 December and reviewed as original manufacturer material. New records reuse the complete existing cassette and calculated-pair templates. Before/after checks preserve older records and source prefixes; only the two documented rear-derailleur corrections and their descriptions/citations change.

The crankset rows still do not explicitly establish bottom-bracket exclusion. No crankset weight or adapter-dependent front-derailleur weight is assigned from this review. Catalogue validation, existing Python/Node checks, generated API/search/pages and Git-derived sitemap dates verify the data. Existing Playwright functionality suites cover the site; no per-model browser tests are added. Deployment remains manual.
