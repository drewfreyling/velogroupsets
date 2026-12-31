# microSHIFT Estes catalogue review — 18 December 2026

The [19 December weight follow-up](microshift-estes-triple-pair-weights.md) adds three triple-chainring control-pair references from the exact TS200-3L and seven/eight/nine-speed right-control rows. The initial inventory below remains a historical snapshot.

The original [2026 manufacturer catalogue](https://www.microshift.com/wp-content/uploads/2026/11/2026_-Microshift_Catalog_261105.pdf) identifies **Estes** as a combined seven-, eight- and nine-speed range. This batch adds one groupset and eight components, with seven qualified weights, using existing record and specification fields. No existing catalogue record or schema changes.

## Range, category and date

The contents on **PDF spread 2** explicitly put Estes within **Mountain**, at printed page 22. The range's **MTB** section tab is also visible beside its component tables. Its category is therefore `mtb`, following the manufacturer's classification.

The introduction on **PDF spread 4 / printed pages 3–4** identifies both one-by and two-by options, with seven-, eight- and nine-speed configurations. The component tables are on **PDF spreads 13–14 / printed pages 22–23**. The groupset uses `model_number: "7/8/9-speed"` and `start_year: 2026` for this documented catalogue availability; this does not assert an independently established first-launch date. No end year is collected.

## Control pairs

**PDF spread 13 / printed page 22** individually lists the double-chainring **TS200-2L** left shifter at **126 g** and each seven-, eight- or nine-speed right control at **123 g**. These exact sides form the following double-chainring references within the documented Estes two-by range:

| Pair                                                                        | Configuration                       |     Calculated weight |
| --------------------------------------------------------------------------- | ----------------------------------- | --------------------: |
| [TS200-2L / TS200-7R](../data/components/microshift-ts200-2l-ts200-7r.json) | 2×7 Thumb Tap pair, with indicators | 126 + 123 = **249 g** |
| [TS200-2L / TS200-8R](../data/components/microshift-ts200-2l-ts200-8r.json) | 2×8 Thumb Tap pair, with indicators | 126 + 123 = **249 g** |
| [TS200-2L / TS200-9R](../data/components/microshift-ts200-2l-ts200-9r.json) | 2×9 Thumb Tap pair, with indicators | 126 + 123 = **249 g** |

Each record follows the [manufacturer side-weight rule](weights-guidelines.md#shifters), retaining both exact side models, the 126 g and 123 g inputs, `weight_basis: "Pair"`, `weight_method: "Sum of manufacturer side weights"`, the actual front/rear speed configuration and the arithmetic. An individual side is never doubled. Cable and housing inclusion remains unspecified. The common left model is repeated only as a documented input to each distinct complete control-pair reference.

## Rear derailleurs and cassette

The continuation table on **PDF spread 14 / printed page 23** identifies these exact models:

| Model                                                              | Manufacturer configuration                      |                         Weight | Documented largest-sprocket range |
| ------------------------------------------------------------------ | ----------------------------------------------- | -----------------------------: | --------------------------------- |
| [RD-M220M](../data/components/microshift-rd-m220m.json)            | 1×, medium cage, 7/8/9-speed                    |                      **265 g** | Not given in this row             |
| [RD-M200SS](../data/components/microshift-rd-m200ss.json)          | 1×, super-short cage, 7/8/9-speed               |                      **265 g** | Not given in this row             |
| [RD-M200L](../data/components/microshift-rd-m200l.json)            | Long cage, 7/8/9-speed                          | **Unknown: blank weight cell** | **28–32T**                        |
| [RD-M220L](../data/components/microshift-rd-m220l.json)            | Long cage, 7/8/9-speed                          |                      **310 g** | **34–40T**                        |
| [CS-H074 12–40T](../data/components/microshift-cs-h074-12-40.json) | Seven-speed cassette, **12/15/18/22/28/34/40T** |                      **384 g** | Not applicable                    |

All four rear derailleurs retain explicit sourced-or-null values for the four required limits. The long-cage ranges describe the permitted **largest** sprocket: their upper values populate `maximum_sprocket_teeth`, while the lower values populate the existing `minimum_largest_sprocket_teeth` field. They do not establish a smallest sprocket, total capacity or maximum front-chainring difference. The one-by designation is recorded only for the two rows that explicitly print it; no front-speed count is inferred for the long-cage models.

RD-M200L's weight cell is empty. The adjacent **310 g** belongs to RD-M220L and is not copied across; RD-M200L remains available with `weight_g: null`. Cassette lockring inclusion follows the [existing convention](weights-guidelines.md#cassettes), and its full seven-sprocket sequence identifies the weighed reference.

## Provenance and verification

The manufacturer-hosted PDF was retrieved on 18 December and the exact Estes identity, side weights, complete model codes, cage descriptions, cassette sequence and blank cell were checked visually. Catalogue-listed membership establishes each component's range; the nearby generic “Compatible with Shimano” wording does not create memberships in Shimano groupsets or a broader compatibility promise.

All property names already exist in the catalogue. Older component/group records remain unchanged. Catalogue/schema and Python tests, generated page/API/search checks, Git-derived dates/sitemap parity and the existing CI functionality suites verify delivery. No per-model Playwright tests are added. Deployment remains manual.
