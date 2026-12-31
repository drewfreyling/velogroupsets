# Campagnolo Record OR and Icarus

Reviewed on **29 December 2026**. Adds **two eight-speed MTB ranges and 35 component records**, using existing fields and types. **Eight records are shared** between the two inventories. The catalogue now contains **eight manufacturers, 355 groupsets and 3,173 components**. All pre-existing catalogue records, weights and memberships are preserved.

| Range                                                                    | Recorded start | Listed models | Source                      |
| ------------------------------------------------------------------------ | -------------: | ------------: | --------------------------- |
| [Record OR 8-speed](../data/groupsets/campagnolo-record-or-8-speed.json) |           1991 |            22 | Original brochure scans 2–3 |
| [Icarus 8-speed](../data/groupsets/campagnolo-icarus-8-speed.json)       |           1991 |            21 | Original brochure scans 4–5 |

## Publication date and provenance

The original **[1992 Off-Road Range](https://www.disraeligears.co.uk/site/campagnolo_-_1992_off-road_range.html)** brochure is printed **11/91** on its [cover, scan 1](https://www.disraeligears.co.uk/site/campagnolo_-_1992_off-road_range_scan_1.html). The recorded year follows this actual November 1991 publication rather than treating the 1992 model year as an introduction date. It establishes documented availability, not an exact first retail-sale date.

The original [Record OR group plates, scans 2–3](https://www.disraeligears.co.uk/site/campagnolo_-_1992_off-road_range_scan_2.html), and [Icarus plates, scans 4–5](https://www.disraeligears.co.uk/site/campagnolo_-_1992_off-road_range_scan_4.html), were downloaded and visually reviewed from Disraeli Gears' archive. Their manufacturer text supplies the assembly codes, component memberships, eight-speed specification and dimensions. Archive commentary was not substituted for component specifications. These named groups remain distinct from Record road, the earlier Euclid/Olympus families and later 1993 service revisions.

The [1993 manufacturer spare-parts catalogue](https://www.disraeligears.co.uk/site/campagnolo_spare_parts_catalogue_-_1993_product_range.html) was also reviewed for research leads. Its later RD-11/RD-12/RD-13 series is not equated with the brochure's original RD-01/RD-02/RD-03 assemblies. The records in this batch use the earlier brochure's actual complete-model codes. Spaces in suffixes such as **BS-02IC CG** are retained in `model_number`.

Matching manufacturer-hosted technical documents remain unavailable. The original archived manufacturer scans are cited in `sources`, while `technical_document` stays explicitly null. The existing technical-document archive allowlist and schemas are unchanged.

## Inventories and shared identities

Each range includes all three rear-derailleur cage models, fixed-clamp standard/top-pull FD options, Bullet and thumb-shifter control pairs, a standard one-inch headset, pedals, a CD crankset, cartridge BB options, brake-lever pairs for both control interfaces, a seatpost, front/rear hubs, a chain, steel/aluminum cassette references and a cantilever brake model. Additional adjustable-clamp FDs and oversize headsets remain outside this starter inventory.

The original plates explicitly share the following products:

| Shared record                                               | Manufacturer identity                                               |
| ----------------------------------------------------------- | ------------------------------------------------------------------- |
| [FD-01FOR](../data/components/campagnolo-fd-01for.json)     | Fixed 28.6 mm clip-on front derailleur                              |
| [FD-01TPOR](../data/components/campagnolo-fd-01tpor.json)   | Fixed 28.6 mm top-pull front derailleur                             |
| [BS-02IC CG](../data/components/campagnolo-bs-02ic-cg.json) | Icarus Bullet shifting-control pair                                 |
| [SL-02TB CG](../data/components/campagnolo-sl-02tb-cg.json) | Icarus thumb-shifter control pair                                   |
| [SP-IC](../data/components/campagnolo-sp-ic.json)           | Icarus seatpost, selected 325 mm × 27.2 mm steel-stem configuration |
| [CN-CA68S](../data/components/campagnolo-cn-ca68s.json)     | Contax chain, listed at 116 supplied links and 6.85 mm width        |
| [CS-8S](../data/components/campagnolo-cs-8s.json)           | Steel eight-speed cassette family                                   |
| [CS-8SR](../data/components/campagnolo-cs-8sr.json)         | Super Record aluminum cassette family                               |

Membership comes from those explicit group inventories rather than general compatibility or a family-name suffix. The separately coded Record OR/Icarus hubs, pedals, cranks and cantilever models retain their own identities. Icarus' separately catalogued brake levers carry the actual Centaur model names and codes. Those names are not used to add unreviewed memberships to the earlier January 1991 Centaur inventory.

## Rear-derailleur limits

The original [Record OR](https://www.disraeligears.co.uk/site/campagnolo_-_1992_off-road_range_scan_2.html) and [Icarus](https://www.disraeligears.co.uk/site/campagnolo_-_1992_off-road_range_scan_4.html) columns explicitly assign the same limits to their corresponding cage models:

| Cage   | Record OR | Icarus  | Total capacity | Largest sprocket |
| ------ | --------- | ------- | -------------: | ---------------: |
| Short  | RD-01OR   | RD-01IC |            32T |              30T |
| Medium | RD-02OR   | RD-02IC |            38T |              32T |
| Long   | RD-03OR   | RD-03IC |            44T |              32T |

All six records retain explicit null smallest-sprocket and maximum-front-difference fields. No missing limit is calculated from a cassette spread or from the documented total capacity. The manufacturer's short/medium/long labels are preserved without invented Shimano SS/GS codes.

## Configuration details and unresolved weights

The two FD records represent the actual fixed 28.6 mm models. Their dimensions identify those assemblies; they are not lists of available clamp diameters. The source labels FD capacity **16 teeth** but does not define the applicable ring-difference condition. The same brochure's CD ring options span **20–24T** between outer and inner rings. The literal `capacity_teeth: 16` and an explanatory note are retained, while `maximum_front_difference_teeth` remains unresolved rather than treating an ambiguous limit as unconditional.

**FC-01CSOR / FC-01CSIC** use the manufacturer's **CD cassette-type ring system**. The brochure lists 170/175 mm arms, steel inner 20/22T and middle 30/32T rings, and aluminum outer 42/44T rings. Those independent options are not expanded into invented complete combinations. No numeric BCD is provided, so none is guessed. Both genuine crank models have one canonical record regardless of their ring choices.

The cartridge BBs retain their actual complete codes, threads and **111 mm / 114 mm** spindle references. BB-04CARTTBS explicitly identifies a 73 mm shell and 114 mm spindle. Record TBS models have the source's three sealed ball bearings and aluminum cups; Icarus' CART 111 models retain the stated symmetric 111 mm spindle. The brochure's grouped 68/70 mm references are not expanded into an unprinted per-code shell-width claim.

The steel cassette reference selects the explicitly published **13–14–16–18–21–24–28–32T** combination. The aluminum reference selects **13–14–15–16–17–19–21–23T**; its recorded alternatives are restricted to listed standard combinations within the manufacturer's published 13–24T aluminum sprocket choices. These are documented selectable configurations, not assertions of a factory default. A range's cassette options do not imply compatibility with every listed cage; the short cage's explicit 30T limit remains visible.

The chain's **116 supplied links** remain a configuration note, not an asserted weighed-length reference. Control and standalone brake-lever records represent complete left/right pairs. Their matching brake and shifting units have separate manufacturer codes; no combined weight is invented. Cantilevers use one model record per code with Pair as the required future front/rear weight basis. A future numeric pair reference must include pads and mounting bolts. Hub references likewise retain the required future skewer-excluded basis while their weights remain null.

**All 35 new weights remain unknown.** The reviewed group plates provide no qualified numerical masses for these assemblies. Marketing descriptions and the aluminum cassette's relative weight claim do not establish a gram figure. No assembly deduction, side-weight division, inferred pair total or skewer adjustment is applied.

## Remaining coverage and validation

Further review can cover the unselected FD mount variants, oversized headsets, later service revisions, precise weights, unresolved front-difference limits and the period road/MTB tandem groups. The original brochure also documents further Centaur equipment and tandem components; those do not silently revise the earlier edition-specific records.

Catalogue validation, existing unit tests, documentation checks, a clean committed build and generated HTML/API/search/comparison/sitemap checks cover the two inventories, exact codes, shared identities, limits and Git-derived modification dates. Browser tests remain focused on functionality. Website deployment remains manual.
