# microSHIFT Mezzo seven- and nine-speed weights — 19 December 2026

The original [2026 manufacturer catalogue](https://www.microshift.com/wp-content/uploads/2026/11/2026_-Microshift_Catalog_261105.pdf#page=15), retrieved on 18 December, lists Mezzo as **2/3×7/8/9-speed** in its MTB section on **PDF spread 15 / printed pages 25–26**. The tables provide seven missing weighted configurations using existing fields and schemas.

## Range identities

The new [Mezzo 7](../data/groupsets/microshift-mezzo-7.json) and [Mezzo 9](../data/groupsets/microshift-mezzo-9.json) entries describe the exact seven- and nine-speed offerings in this publication. Their 2026 start years identify documented availability, not the first introduction of either configuration. The historical eight-speed entry, its 2016 start year and all existing memberships remain unchanged.

The existing RD-M36L and RD-M36S records gain nine-speed Mezzo membership from their explicit eight/nine-speed rows within this range. Their weights, specifications, earlier sources and technical documents are preserved. Membership does not come from a general compatibility claim, and no rear derailleur is assigned to the seven-speed entry without an explicit range reference.

## Qualified weights

| Exact model or pair                                                     | Weighed configuration              |            Weight |
| ----------------------------------------------------------------------- | ---------------------------------- | ----------------: |
| [TS39-2L / TS39-7R](../data/components/microshift-ts39-2l-ts39-7r.json) | 2×7 Thumb-Tap pair                 | 140 + 145 = 285 g |
| [TS39-L / TS39-7R](../data/components/microshift-ts39-l-ts39-7r.json)   | 3×7 Thumb-Tap pair                 | 140 + 145 = 285 g |
| [TS39-2L / TS39-9R](../data/components/microshift-ts39-2l-ts39-9r.json) | 2×9 Thumb-Tap pair                 | 140 + 145 = 285 g |
| [TS39-L / TS39-9R](../data/components/microshift-ts39-l-ts39-9r.json)   | 3×9 Thumb-Tap pair                 | 140 + 145 = 285 g |
| [CS-H072](../data/components/microshift-cs-h072-12-28.json)             | Seven-speed 12–28T, nickel plated  |             261 g |
| [CS-H071](../data/components/microshift-cs-h071-12-28.json)             | Seven-speed 12–28T, black plated   |             261 g |
| [FD-M292](../data/components/microshift-fd-m292.json)                   | 2×9, 34.9 mm band clamp, dual pull |             141 g |

The four complete control pairs follow the [manufacturer-side weight rule](weights-guidelines.md#shifters). Printed page 25 gives each exact left model at 140 g and each exact right model at 145 g. The records retain the calculation, both model numbers, individual figures, front/rear speeds and pair basis. The triple left code is TS39-L; no TS39-3L model is invented. Cable and housing inclusion remains unspecified.

Printed page 26 gives both seven-speed cassettes the sequence **12/13/15/18/21/24/28T** and a complete 261 g figure. Distinct finishes have distinct manufacturer model codes. Lockring inclusion is assumed under the contribution guidelines. The adjacent eight-speed cassettes are not substituted, and no cassette is assigned to the nine-speed entry from another range's table.

FD-M292's actual weighed clamp is specified in its row. The same row directly supplies two front speeds, nine rear speeds, 34–38T largest-chainring range and 64–69° chainstay angle. Its printed **10–14T capacity** is not mapped to particular chainring combinations, so `maximum_front_difference_teeth` remains null with a source note. Neither an unconditional 14T capacity nor an undocumented chainline is inferred. The exact model code has no added B suffix.

## Verification

The original PDF tables were checked visually for the MTB range heading, exact model codes, side weights, speed counts, clamp size, cassette finishes and tooth sequences. Data checks cover unique identities/configurations, existing property names, unchanged prior weights and preservation of the original eight-speed records. Catalogue validation, Python tests and generated API/search/page/sitemap checks cover the data; existing CI browser suites cover functionality. No schemas, application code or per-model Playwright assertions are added. Deployment remains manual.
