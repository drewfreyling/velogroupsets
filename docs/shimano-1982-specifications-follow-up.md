# Shimano 1982 specification follow-up

Reviewed on **29 November 2026** from the original [April 1982 Shimano Bicycle System Components catalogue](https://drive.google.com/file/d/17QiI_JPy9NX1NiRCOWtYQDXxmGbQAJ5N/view). This pass adds or corrects **43 specification values across 15 existing records**, including eight previously unknown rear-derailleur limit fields. No weights, identities or groupset memberships change.

## Rear-derailleur limits

| Model                                              | Newly recorded values                                                  | PDF / printed page |
| -------------------------------------------------- | ---------------------------------------------------------------------- | ------------------ |
| [RD-6101](../data/components/shimano-rd-6101.json) | 28T total capacity; 28T largest sprocket; 13T maximum front difference | **65 / 62**        |
| [RD-6210](../data/components/shimano-rd-6210.json) | 28T total capacity; 28T largest sprocket; 13T maximum front difference | 53 / 50            |
| [RD-7300](../data/components/shimano-rd-7300.json) | 26T total capacity                                                     | 28 / 25            |
| [RD-6300](../data/components/shimano-rd-6300.json) | 13T maximum front difference                                           | 37 / 34            |

Page 65 explicitly names **RD-6100 (short cage)** and **RD-6101 (long cage)** above one specification block. Page 53 likewise names **RD-6200 and RD-6210** above a common block. Both publish the three adopted limits without restricting those capacity lines to the short cage. The earlier review wrongly treated the capacity blocks as short-cage-only. These are the published **April 1982 reference limits**, with the shared-block scope retained in each long-cage record; a larger undocumented long-cage allowance is not invented.

The smallest-sprocket limits remain null: neither block states them. The 190 g weight on page 53 is explicitly marked **Short Cage Type**, so it is not assigned to RD-6210. RD-6101 also retains a null weight because this review does not establish a separately identified long-cage mass from the shared 235 g listing. Capacities are not computed from cage dimensions or cassette arithmetic.

## Other recovered details

| Records                  | Added or corrected information                                                                                                 | PDF / printed page |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------ |
| FD-7200, FD-7210         | 14T front capacity from the common model block; clamp and braze-on identities remain separate                                  | 44 / 41            |
| SL-7200                  | Clamp mounting, 1⅛-inch / 28.575 mm band, friction shifting, down-tube attachment                                              | 45 / 42            |
| SL-7210                  | Braze-on A mounting, friction shifting, down-tube attachment                                                                   | 45 / 42            |
| SL-6100                  | Friction shifting and down-tube attachment; `mount` corrected from an attachment location to Clamp                             | 65 / 62            |
| SL-DE20                  | Down-tube attachment, 1⅛-inch / 28.575 mm band, manufacturer-specified Centeron rear-derailleur requirement                    | 73 / 70            |
| SL-DE21                  | Down-tube attachment and the same explicitly specified Centeron requirement                                                    | 73 / 70            |
| HB-6110 / HB-6120, front | 36 holes, quick release, 100 mm OLD, M9 × 108 mm axle; HB-6110 small flange identified                                         | 66 / 63            |
| HB-6110 / HB-6120, rear  | 36 holes and quick release; 5-speed configuration is 120 mm OLD / M10 × 131 mm axle, 6-speed is 126 mm OLD / M10 × 137 mm axle | 66 / 63            |

The inch-to-millimetre band dimensions are exact unit conversions, not new measurements. Rear hub axle/spacing/speed combinations are described together rather than implying that all options are interchangeable. Existing hub weights remain null and retain the skewer-exclusion requirement; the catalogue's QR-unspecified weights are not imported. No pair weight is inferred for the shifters, and no shared front-derailleur mass is assigned to a mounting variant.

Every changed record cites the original model page, with PDF and printed page numbers and retrieval date. See the [whole-edition review](shimano-1982.md), [earlier inventory follow-up](shimano-early-followup-2026-11-22.md) and [catalogue contract](catalogue.md).
