# Campagnolo tandem ranges in the January 1991 catalogue

Reviewed on **29 December 2026**. Adds **two groupsets and six component records**, with five references in each inventory. Three tandem records are shared, and the MTB range reuses the existing Bullet control-pair record. The catalogue now contains **eight manufacturers, 357 groupsets and 3,179 components**. Existing records are preserved apart from one sourced Bullet membership and citation; no fields, types or schemas change.

| Range                                                                                       | Recorded year | Category | Original PDF / printed page |
| ------------------------------------------------------------------------------------------- | ------------: | -------- | --------------------------- |
| [Croce d’Aune Tandem 7-speed](../data/groupsets/campagnolo-croce-daune-tandem-7-speed.json) |          1991 | Road     | 12 / 11                     |
| [Centaur Tandem 7-speed](../data/groupsets/campagnolo-centaur-tandem-7-speed.json)          |          1991 | MTB      | 13 / 12                     |

## Manufacturer source and date

The original **[Campagnolo English catalogue](https://www.bikecatalogs.com/download/2341#page=1)** is marked **1/91** and **GB** on its cover. A fresh download matched the previously reviewed scan. This actual January 1991 publication establishes documented availability, rather than proving the ranges’ first introduction dates.

The [Tandem Road Group plate](https://www.bikecatalogs.com/download/2341#page=12) explicitly says the range derives from Croce d’Aune and labels its build table **Tandem Croce d’Aune**. The [Mountain Bike Tandem plate](https://www.bikecatalogs.com/download/2341#page=13) explicitly identifies the Centaur basis and labels its table **Tandem Centaur**. Those manufacturer descriptions establish the road/MTB categories; neither is inferred from compatibility alone. Both tables describe an exemplifying composition supplied to customer requirements, rather than an invariant boxed kit.

The publication names these component families without printing exact individual assembly codes. Records retain those genuine public names and the existing `reference_edition` field. Curated IDs identify the edition-specific references; they are not invented manufacturer part numbers. Matching approved technical documents remain unavailable, so `technical_document` stays null and the reviewed original manufacturer plates are cited in `sources`.

## Inventories and shared records

| Component                                                                                                  | Road tandem                                                                                                                                 | MTB tandem                                                                                                                                                 |
| ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Tandem timing/drive crankset](../data/components/campagnolo-tandem-1991-crankset.json)                    | Shared; standard 170 mm, 52/40/28T drive triple                                                                                             | Shared; standard 170 mm, 50/38/28T drive triple                                                                                                            |
| [Tandem front hub](../data/components/campagnolo-tandem-1991-front-hub.json)                               | Shared illustrated front-hub reference                                                                                                      | Shared illustrated front-hub reference                                                                                                                     |
| [Tandem double-threaded rear hub](../data/components/campagnolo-tandem-1991-double-threaded-rear-hub.json) | Shared; 140 mm, 40 holes, seven-speed                                                                                                       | Shared; 140 mm, 40 holes, seven-speed                                                                                                                      |
| Shifter pair                                                                                               | [Standard bar-end controls](../data/components/campagnolo-tandem-croce-daune-1991-bar-end-control-pair.json), friction or indexed operation | Existing [Bullet pair](../data/components/campagnolo-bullet-1991-control-pair.json), explicitly selected in the table                                      |
| Brake-lever pair                                                                                           | [Power Grade](../data/components/campagnolo-power-grade-1991-tandem-brake-lever-pair.json)                                                  | [Centaur Compact](../data/components/campagnolo-centaur-compact-1991-tandem-brake-lever-pair.json), described with provision for an additional brake cable |

The crankset has **one canonical record**, with both documented drive-ring combinations as options. Both tables select **42T connecting/timing rings**; those belong to the timing transmission and do not make the drive triple four-speed. The source illustrates the complete four-arm tandem assembly and offers 175 mm arms. Separately listed ring options are not expanded into unsupported cross-combinations. BCD remains unknown.

The hub tables specify the **rear** width, drilling and seven-speed configuration. Those dimensions are not assigned to the illustrated front hub. The rear hub’s second threading accepts an additional drum or disc brake; it does not establish a modern rotor interface. The road table separately names a **Regina seven-speed freewheel**, which is not relabelled as a Campagnolo cassette. All hub references require future weights to exclude skewers; no published mass qualifies here.

The [later 1992 Off-Road Range tandem plate](https://www.disraeligears.co.uk/site/campagnolo_-_1992_off-road_range_scan_8.html), printed in November 1991, was also reviewed. It identifies **FC-01TD**, dedicated **124 mm BB-01TD/BB-03TD** bottom brackets, **HB-00TD** and an explicitly **eight-speed cassette-body FH-00TD**. Those codes are not retroactively assigned to the earlier seven-speed threaded-hub assemblies. Their exact relationship to the earlier named ranges remains open.

## Unknowns and validation

All **six new weights remain null**: these original range plates publish no numeric masses. Crank dimensions identify catalogue configurations, not weighings; any future mass needs the complete tandem arm/ring reference and must exclude both bottom brackets. Shifters and standalone brake levers represent complete left/right pairs even while unweighed. No existing weight changes.

Derailleurs, brakes, bottom brackets, headsets, seatposts, pedals and chains remain outside these starter inventories until their assembly identities can be established. Similar appearance or membership of a related solo-bike range does not establish an exact model match. No duplicate derailleur records or guessed later codes are added to fill those gaps.

Validation covers the full catalogue schema and existing unit tests, documentation links, a clean committed build, generated HTML/API/search/comparison output and Git-derived sitemap dates. A baseline comparison verifies that every prior data record remains unchanged apart from the explicit Bullet membership/citation. Browser tests remain functionality-focused, and website deployment stays manual.
