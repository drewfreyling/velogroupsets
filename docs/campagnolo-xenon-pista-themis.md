# Original Xenon, Record Pista and Themis

Reviewed on **1 January 2027**. Adds three missing Campagnolo groupsets and **26 component records**, using the existing schema and specification fields. Six of the new records have explicit shared memberships. Every earlier data record and schema remains unchanged; totals become **eight manufacturers, 392 groupsets and 3,461 components**.

## Manufacturer publication and dates

The original [Campagnolo English catalogue preserved by Bike Catalogs](https://www.bikecatalogs.com/download/2341) was retrieved again. Its SHA-256 matches the earlier reviewed copy. The actual cover and Xenon, Record Pista, Themis and Olympus plates were visually checked, including the aligned standard/optional markers. The [cover, PDF page 1](https://www.bikecatalogs.com/download/2341#page=1), is marked **1/91** and **GB**.

All three `start_year: 1991` values record availability in that dated publication, following the existing [period Campagnolo reference-year policy](campagnolo-groupsets.md#the-1980s-road-groups). They are not claims that these families first reached shops in 1991. The records retain the source's public family names rather than assigning later numerical assembly codes to earlier equipment. Manufacturer-hosted matching technical documents were not established; every new `technical_document` is explicitly null, while the original manufacturer source citations remain available. The technical-document archive allowlist is unchanged.

| Groupset                                                                       | Category | PDF / printed page                                         | Component references |
| ------------------------------------------------------------------------------ | -------- | ---------------------------------------------------------- | -------------------: |
| [Xenon seven-speed](../data/groupsets/campagnolo-xenon-7-speed.json)           | Road     | [2 / 1](https://www.bikecatalogs.com/download/2341#page=2) |                   12 |
| [Record Pista](../data/groupsets/campagnolo-record-pista-1991.json)            | Track    | [7 / 6](https://www.bikecatalogs.com/download/2341#page=7) |                    7 |
| [Themis seven/eight-speed](../data/groupsets/campagnolo-themis-7-8-speed.json) | Road     | [8 / 7](https://www.bikecatalogs.com/download/2341#page=8) |                   11 |

Themis is explicitly described as a **touring, city and hybrid** range. It uses the existing Road category for that role, following the urban [Alfine](shimano-alfine.md) and small-wheel [Capreo](capreo-sram-decimal-ranges.md) precedents. The generation text retains the manufacturer's actual description; this is not an assertion that Campagnolo called Themis a road-racing or MTB groupset. No new category is introduced.

## Xenon seven-speed

This original mechanical generation is separate from the existing nine- and ten-speed Xenon records. Its twelve references cover the rear derailleur, standard braze-on front derailleur, double crankset, Syncro downtube pair, front hub, threaded rear hub, rim-caliper pair, drop-bar lever pair, bottom bracket, headset, seatpost and pedal pair.

The standard crank is **170 mm, 52/42T**, with 172.5 mm arms optional. Other individual ring sizes remain in `chainring_options`; they are not expanded into invented complete combinations or additional components. BCD remains unknown. The Syncro record describes the complete left/right standard braze-on pair for the double/seven-speed build. The caliper record combines the front and rear as one model, and the manufacturer explicitly locates the brake quick release on the levers.

The publication also describes an optional touring conversion using Olympus front/rear derailleurs and a triple crankset. It does not establish which exact Olympus cage/mount assembly should be attached to that conversion, so those existing records are not assigned by appearance alone. The optional cassette hub is a different assembly from the new standard threaded rear-hub reference. Neither an external freewheel nor an unidentified illustrated chain is relabelled as a Campagnolo cassette/chain.

## Shared equipment in Themis

The Themis table explicitly selects **Xenon hubs, the Xenon headset and the 180 mm Xenon seatpost** as standard. Those four models each have one record shared with Xenon. It selects the **Olympus cantilever brakes and Olympus flat-bar levers** separately from its optional brakes/levers; their two new records are shared with the existing Olympus groupset and cite both original plates. The Olympus plate is [PDF page 9 / printed page 8](https://www.bikecatalogs.com/download/2341#page=9).

These six shared records produce **32 component memberships across 26 distinct new components**: 30 in the new ranges and two additions to Olympus. Existing components are neither duplicated nor modified.

Themis adds its own documented **Long** standard and **Medium** optional rear-derailleur references, a standard fixed clip-on front derailleur, **170 mm, 46/36/26T** crankset and a complete **Bullet Themis triple/seven-speed control pair**. Long and Medium remain the manufacturer's descriptions; no Shimano SS/GS code is imposed. The control table distinguishes Bullet Themis from the optional Bullet ATB, bar-end and Syncro seven/eight-speed controls; these are not merged into a universal control set.

The explicit Themis table establishes the selected Xenon threaded rear hub as **126.5 mm, 36 holes, seven-speed**, with a separately supplied **Regina** freewheel. Those rear dimensions are not assigned to the front hub. The shared seatpost reference is **180 mm × 27.2 mm**, described as fluted. Available frame-clamp diameter lists are not published. The text's alternative Olympus headset sizes are not attributed to the standard Xenon headset.

## Record Pista and the Keirin boundary

The seven new standard Record Pista references cover the crankset, bottom bracket, front/rear hubs, headset, seatpost and pedal pair. The right-hand standard Pista table selects **170 mm arms, 48T**, a **120 mm, 36-hole large-flange rear hub**, a **70 mm bottom-bracket shell** and **180 mm × 27.2 mm** seatpost. Documented arm and shell alternatives remain options on these records. The **42–70T** ring range is preserved as a range, without assuming that every integer size was supplied. Rear hub dimensions are not copied to the front assembly.

The same page separately describes **NJS-approved Keirin** equipment with special threadings for hubs, bottom bracket, crankarms, pedals and headsets. Its table has a different ring selection and 68 mm bottom-bracket reference. That hardware is not merged into the standard Pista components, assigned guessed thread standards or advertised as interchangeable. Exact Keirin assembly identities remain a follow-up gap, rather than an extra groupset invented for certification alone.

## Weights, unknowns and checks

**All 26 new weights remain null.** These reviewed plates do not publish qualified numeric component weights. Crank dimensions and standard drilling identify catalogue configurations, not actual weighings. Future crank weights must exclude the bottom bracket; square-taper bottom-bracket weights need a spindle length; hub weights must exclude skewers; and brake weights need the complete pads/bolts configuration. Shifters and standalone brake levers represent complete pairs even while unweighed. No later-model weight or inferred hardware subtraction is used.

All three new rear-derailleur records retain the four required null limits. Neither a standard chainring combination nor a pictured freewheel establishes an absolute derailleur limit. Both front-derailleur records also retain explicit null maximum front differences; Xenon's standard mount is Braze-on and Themis uses Clamp without an invented weighed diameter. No BCD, chain length, pedal mass or gear capacity is guessed.

Validation covers schema/relationships, existing catalogue unit tests, formatting, documentation links, preservation of earlier records and fields, and a strict committed-input build. Generated HTML, static API, search, comparison, manufacturer ordering and Git-derived sitemap dates are checked outside Playwright. Browser tests remain focused on functionality, and website deployment remains manual.
