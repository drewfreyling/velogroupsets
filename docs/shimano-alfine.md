# Shimano Alfine mechanical ranges

Reviewed on **30 December 2026**. Adds **Alfine 8-speed** and **Alfine 11-speed**, **14 component records**, **three qualified hub weights** and **six shared memberships**, using the existing schema. The eight-speed inventory contains **15 references**; the eleven-speed inventory contains **12**. The catalogue now contains **eight manufacturers, 372 groupsets and 3,286 components**.

## Ranges and dates

| Range                                                             | Start reference | Original manufacturer evidence                                                                                                                                                                                                                                           |
| ----------------------------------------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Alfine 8-speed](../data/groupsets/shimano-alfine-8-speed.json)   | **2006**        | [2006–2007 line-up, PDF p. 27 / printed p. 26](https://productinfo.shimano.com/pdfs/product/archive/2007_LINE-UP_CHART.pdf#page=27), explicitly updated **20 February 2006**: new SG-S500, SL-S500 and associated Alfine equipment                                       |
| [Alfine 11-speed](../data/groupsets/shimano-alfine-11-speed.json) | **2010**        | [2011 line-up, PDF p. 30 / printed p. 29](https://productinfo.shimano.com/pdfs/product/archive/2011_LINE-UP_CHART.pdf#page=30), explicitly updated **1 February 2010**: new SG-S700 / SL-S700 eleven-speed path alongside the revised SG-S501 / SL-S500 eight-speed path |

These are dated availability references, not exact first retail launch dates. The marketing-year cover is not substituted for the explicit publication date. The existing **Road** category covers this paved urban/comfort equipment, retaining Shimano's description in the generation note. Alfine Di2 remains separate; electronic ranges are not inferred from compatibility.

## Component inventory

| Component         | Eight-speed | Eleven-speed | Reference                                                                                 |
| ----------------- | ----------- | ------------ | ----------------------------------------------------------------------------------------- |
| SG-S500           | Yes         | —            | Original eight-speed internal hub; separate from SG-S501                                  |
| SG-S501           | Yes         | —            | Revised eight-speed hub in the 2010-dated line-up                                         |
| SG-S700           | —           | Yes          | Eleven-speed internal hub; not the later SG-S7000-8 or SG-S7001 revisions                 |
| SL-S500           | Yes         | —            | Single right-hand rear hub-gear control; exploded view explicitly says **For Right Hand** |
| SL-S700           | —           | Yes          | Single right-hand eleven-speed rear hub-gear control                                      |
| FC-S500 / FC-S400 | Yes         | Yes          | Single 45T or 39T chainring; one record per actual model, with gearing options            |
| BL-S500 / BL-S502 | Yes         | Yes          | Separate hydraulic brake-lever models, each represented as a left/right pair              |
| BR-S500           | Yes         | —            | Original two-piston hydraulic disc caliper                                                |
| BR-S501           | Yes         | Yes          | Shared later caliper in the 2010-dated line-up                                            |
| DH-S500           | Yes         | —            | Original 6 V / 3 W Center Lock dynamo front hub                                           |
| DH-S501           | Yes         | Yes          | Later shared dynamo front hub                                                             |
| BB-ES25           | Yes         | Yes          | Exact FC-S400 bottom bracket named in the factory specification                           |
| SM-FC4500         | Yes         | Yes          | Existing canonical BB, named in the FC-S500 specification                                 |
| CN-HG53           | Yes         | Yes          | Existing canonical chain, explicitly named in both line-ups                               |
| PD-A530           | Yes         | Yes          | Existing canonical pedal pair, shown as a shared option in the later line-up              |

The eight-speed range includes documented later revisions and shared options; listing them does not claim they were all sold at its 2006 introduction. Shared records retain their previous memberships, weights, specifications, technical documents and source citations.

## Weights and configurations

| Hub                                                |      Weight | Dated factory reference                                                                                                                                                                                                                                                                |
| -------------------------------------------------- | ----------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [SG-S500](../data/components/shimano-sg-s500.json) | **1,590 g** | [2008 specifications p. 167, dated 12 February 2007](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=167): 135 mm OLD and original 185 mm axle; 32/36-hole options without selected weighed drilling                                                  |
| [SG-S501](../data/components/shimano-sg-s501.json) | **1,680 g** | [2012–2013 specifications v1.8, dated 29 November 2012, PDF p. 210 / printed p. 209](https://productinfo.shimano.com/pdfs/product/archive/2012-2013_Specifications_v018_public_en.pdf#page=210): 135 mm OLD / 187 mm axle; same figure as the 1 February 2010 handbook                 |
| [SG-S700](../data/components/shimano-sg-s700.json) | **1,665 g** | [2014–2015 specifications v2.0, dated 5 December 2014, PDF p. 153 / printed p. 150](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=153): 135 mm OLD / 187 mm axle; supersedes the 2010 handbook's 1,590 g for that model/configuration |

The exact factory exploded views show threaded axles, cap nuts and non-turn washers with no quick-release skewers: [SG-S500](https://si.shimano.com/en/pdfs/ev/SG-S500-2637/EV-SG-S500-2637C.pdf), [SG-S501](https://si.shimano.com/en/pdfs/ev/SG-S501-2788/EV-SG-S501-2788C.pdf) and [SG-S700](https://si.shimano.com/en/pdfs/ev/SG-S700-3092/EV-SG-S700-3092A.pdf). These qualify as without-skewer references without hardware subtraction. Weight notes retain uncertainty about sprocket, cassette-joint and loose fitting-kit inclusion. The later SG-S500 service drawing supplies a 187 mm replacement axle; that does not change the period 185 mm weight reference.

The [2011 specifications p. 133, dated 1 February 2010](https://productinfo.shimano.com/pdfs/product/archive/2011_SPECIFICATION.pdf#page=133) supply the 170 mm crank references, 45T / 39T options, construction, materials, bottom brackets and guard-dependent chainlines. The single-guard reference has **42.7 mm** chainline; the double-guard option has **49.2 mm**. A double guard is not a double chainring. Crank, control, lever, caliper and dynamo weights remain unknown where a qualified configuration or without-skewer reference is unavailable. No bundle deduction, doubled brake-lever mass or complete hydraulic-system weight is invented.

## Existing schema boundaries

- Internal-gear hubs use the existing `rear-hub` type, with `construction` and an explicit reference note. Their `rear_speeds` values count internal ratios, not cassette sprockets.
- SL-S500 and SL-S700 use the existing genuine single right-hand 1× shifter exception. The factory single-chainring systems do not require a fabricated left shifter. The optional SL-S500-L front control is not folded into either reference.
- CN-HG53 retains its existing **nine-speed chain rating and 114-link weight reference**. An eight- or eleven-ratio internal hub does not change the chain's manufacturer rating.
- CS-S500 and SM-GEAR are individual hub sprockets, not cassettes. CT-S500 / CT-S510 are chain tensioners, not rear derailleurs. These accessories, lamps and complete wheelsets are outside the current component types. The line-ups identify SM-RT63 / SM-RT64 but do not select diameter-specific rotor records.
- No schema fields, component types, categories or API contracts change. Original manufacturer PDFs were reviewed from the local research cache; scan bytes are not committed and no fresh retrieval date is claimed for cached books.

## Verification

Run the formatter/post-edit check, catalogue validation and unit tests, documentation checks, and a clean committed-input build. Check generated pages, static API detail/list assets, search, comparisons and Git-derived sitemap dates against curated records. Catalogue facts stay out of Playwright tests. Website deployment stays manual.
