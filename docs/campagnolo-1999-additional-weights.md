# Additional Campagnolo 1999 weight references

Reviewed on **20 December 2026** against the original manufacturer’s _1999 Technology and Emotion_ catalogue, preserved as a [35-spread PDF](https://www.bikecatalogs.com/download/2350). This adds **eleven qualified weights**: four existing unknown headset figures and seven omitted component records. Existing positive weights, identities, memberships, primary documents and citation prefixes are preserved. All fields already exist in the catalogue.

## Qualified references

| Model                                                     | Weight | Reference configuration                                                                                            | Product PDF spread |
| --------------------------------------------------------- | -----: | ------------------------------------------------------------------------------------------------------------------ | ------------------ |
| [HS-01REHD](../data/components/campagnolo-hs-01rehd.json) |  110 g | Complete Record threadless headset, 1-inch steerer, 24.5 mm stack; listed carbon cover and 7075-alloy fixing screw | 30                 |
| [HS-01CHHD](../data/components/campagnolo-hs-01chhd.json) |  119 g | Complete Chorus threadless headset, 1-inch steerer, 24.5 mm stack                                                  | 30                 |
| [HS-21CH](../data/components/campagnolo-hs-21ch.json)     |  106 g | Complete Chorus threaded headset, BC 1 inch × 24 tpi, 36.5 mm stack                                                | 30                 |
| [HS-21AT](../data/components/campagnolo-hs-21at.json)     |  109 g | Complete Athena threaded headset, BC 1 inch × 24 tpi, 36.5 mm stack                                                | 31                 |
| [FC-31VL](../data/components/campagnolo-fc-31vl.json)     |  650 g | 170 mm, 52/39T, crankset only                                                                                      | 31                 |
| [FC-11RA3](../data/components/campagnolo-fc-11ra3.json)   |  735 g | 170 mm, 52/42/30T, crankset only                                                                                   | 31                 |
| [FC-21VL3](../data/components/campagnolo-fc-21vl3.json)   |  740 g | 170 mm, 52/42/30T, crankset only                                                                                   | 31                 |
| [EC-29RECG](../data/components/campagnolo-ec-29recg.json) |  342 g | Complete Record nine-speed Ergopower pair, listed cables/casings included, brake-housing ferrules excluded         | 30                 |
| [EC-29CHCG](../data/components/campagnolo-ec-29chcg.json) |  365 g | Complete Chorus nine-speed Ergopower pair, same published cable/casing and ferrule boundary                        | 30                 |
| [EC-19ATCG](../data/components/campagnolo-ec-19atcg.json) |  378 g | Complete Athena nine-speed Ergopower pair, same published cable/casing and ferrule boundary                        | 31                 |
| [EC-19VLCG](../data/components/campagnolo-ec-19vlcg.json) |  387 g | Complete Veloce nine-speed Ergopower pair, same published cable/casing and ferrule boundary                        | 31                 |

## Exact identities and assemblies

The [Record/Chorus table, PDF spread 30](https://www.bikecatalogs.com/download/2350#page=30), explicitly prints **HS-01REHD** and **HS-01CHHD** beside their individual weights and matching 1-inch / 24.5 mm references. These fill the actual 1998-era headset records. Their existing cup, crown-race and bearing dimensions remain sourced to the 1998 technical specifications; no later HS00 model or shared HS-01HD weight is transferred. See the [earlier headset review](campagnolo-threadless-headsets.md). The same group tables identify **HS-21CH at 106 g** and **HS-21AT at 109 g**, each with the existing **BC 1-inch × 24 tpi / 36.5 mm** reference. Enlarged scans confirm the stack digits; Athena also lists 3.96 mm upper and 4.76 mm lower balls. Their existing 1998 assembly documents and dimensional fields are preserved. See the [threaded-headset review](campagnolo-1998-threaded-headsets.md).

The [Athena/Veloce table, PDF spread 31](https://www.bikecatalogs.com/download/2350#page=31), names each crankset separately. Its starred footnotes select **170 mm, 39/52T for doubles** and **170 mm, 30/42/52T for triples**. The original [1998 spare-parts catalogue part A](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%201998%20-%20Part%20A.pdf#page=23) identifies complete FC-11RA3, FC-31VL and FC-21VL3 assemblies on PDF pages **23, 24 and 25** / printed **19, 20 and 21**. These contain both arms, rings and fixing hardware; bottom brackets are separate BB assemblies. The published crankset-only weights are used directly, following the [crank guidelines](weights-guidelines.md#cranksets). No combined weight or deduction is used. The Racing Triple model is explicitly offered in the nine-speed Athena table as well as bearing the Racing Triple assembly identity.

The original [1999 spare-parts catalogue part B](https://www.bikeschematics.com/wp-content/uploads/schematics/Campagnolo/Campagnolo%20Spare%20Parts%201999%20-%20Part%20B.pdf#page=15), PDF pages **15–18** / printed **38–41**, names each Ergopower model and identifies its right/left parts. These manufacturer-defined sets qualify under the current [pair-weight rule](weights-guidelines.md#shifters). The product rows explicitly include cables and casings and exclude brake-housing ferrules. Record, Chorus and Athena specify pre-lubricated casings; Veloce says cables and casings. These inclusions remain in each description, without estimating or subtracting accessories. Both parts publications are [exact reviewed manufacturer archives](campagnolo-component-coverage.md#exact-archived-publications-reviewed).

## Preserved boundaries

FC-31VL is separate from the earlier FC-21VL, and FC-11RA3 is separate from FC-01RA3. Newer EC-29 Record/Chorus sets are separate from the EC-19 and EC-09 identities. The exact 1999 Athena/Veloce control codes likewise retain their own records. Groupset membership follows the manufacturer group table and matching assembly plate, without changing a groupset’s start year or claiming interchangeability.

BL-22RECG’s 267 g row does not explicitly establish a pair basis, so that reference remains unresolved. Combined thread-option bottom-bracket rows are not used to override earlier thread-specific manufacturer references. QR-inclusive hubs remain ineligible. No ambiguous cassette, pedal or standalone-lever figure is converted into a qualified weight by numerical plausibility.

## Verification

Baseline checks confirm exactly seven new identities and four null-to-known weights. Every existing positive weight, specification, membership, primary document and prior citation is preserved, and all fields already exist. Catalogue validation, catalogue unit tests, documentation checks, the static API/search/page build and Git-derived sitemap dates cover the changes. Existing browser functionality tests remain unchanged; no per-model Playwright assertions are added.
