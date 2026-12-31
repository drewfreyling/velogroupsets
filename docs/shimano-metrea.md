# Shimano Metrea U5000

Reviewed on **30 December 2026**. Adds the missing **Metrea U5000** range, **13 component records**, **eight qualified weights** and **five shared memberships**, using the existing schema. The range has **18 listed component references**. The catalogue now contains **eight manufacturers, 370 groupsets and 3,272 components**.

## Range, year and category

Shimano's original **[2016–2017 line-up chart v1.7, dated 7 June 2016](https://productinfo.shimano.com/pdfs/product/archive/2016-2017_Line-up_chart_v017_en.pdf#page=75)** documents Metrea under **Urban Sport**, with new-model markers and separate systems on PDF pages 75–78 / printed pages 73–76. The recorded 2016 start follows that dated availability evidence; an exact first retail launch date is not asserted.

The existing **Road** category covers this paved urban-sport range. That classification retains the manufacturer's Urban Sport description and does not introduce a new category or imply drop-bar-only equipment.

| Documented system                                                                                                            | Complete controls                                                   | Crankset           |
| ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------ |
| [H-type 2×11, PDF p. 75](https://productinfo.shimano.com/pdfs/product/archive/2016-2017_Line-up_chart_v017_en.pdf#page=75)   | ST-U5060-L / ST-U5060-R shift/brake pair                            | FC-U5000-2, 46/32T |
| [H-type 1×11, PDF p. 76](https://productinfo.shimano.com/pdfs/product/archive/2016-2017_Line-up_chart_v017_en.pdf#page=76)   | ST-U5060-R with BL-U5010-L brake-only left lever                    | FC-U5000-1, 42T    |
| [Flat-bar 2×11, PDF p. 77](https://productinfo.shimano.com/pdfs/product/archive/2016-2017_Line-up_chart_v017_en.pdf#page=77) | SL-U5000 left/right shifter set, separate BL-U5000 brake-lever pair | FC-U5000-2, 46/32T |
| [Flat-bar 1×11, PDF p. 78](https://productinfo.shimano.com/pdfs/product/archive/2016-2017_Line-up_chart_v017_en.pdf#page=78) | Single right-hand SL-U5000-R, separate BL-U5000 brake-lever pair    | FC-U5000-1, 42T    |

These are configurations within one manufacturer range, not four invented groupsets. The single right-hand control follows the existing 1× exception; no left shifter is invented. The different FC-U5000-1 / FC-U5000-2 model codes and single/double hardware remain separate, rather than creating extra crank records for gearing options.

## Qualified weights and specifications

The **[2017–2018 specification handbook v2.8](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf)** is explicitly dated **6 February 2018**. Its later configuration and weight references do not change the 2016 range year. The original manufacturer PDFs were reviewed from the locally preserved copies; no fresh download date or scan bytes are added to the repository.

| Component                                                      |      Weight | Qualified reference and exact PDF page                                                                                     |
| -------------------------------------------------------------- | ----------: | -------------------------------------------------------------------------------------------------------------------------- |
| [FC-U5000-2](../data/components/shimano-fc-u5000-2.json)       | **1,036 g** | 170 mm, 46/32T, chain guard and fixing bolt, explicitly without BB; 96 mm BCD; p. 198                                      |
| [FC-U5000-1](../data/components/shimano-fc-u5000-1.json)       |   **912 g** | 170 mm, 42T, chain guard and fixing bolt, explicitly without BB; 96 mm BCD; p. 198                                         |
| [FD-U5000-F](../data/components/shimano-fd-u5000-f.json)       |    **94 g** | Braze-on double/eleven-speed front derailleur, without an added clamp adapter; p. 198                                      |
| [RD-U5000-SS](../data/components/shimano-rd-u5000-ss.json)     | **280.5 g** | Exact SS model, eleven speeds; p. 199                                                                                      |
| [ST-U5060](../data/components/shimano-st-u5060.json)           |   **743 g** | Explicit H-type left/right 2×11 control pair, repeated as g/pair in both side columns; p. 195                              |
| [SL-U5000](../data/components/shimano-sl-u5000.json)           |   **220 g** | Explicit flat-bar left/right 2×11 set, repeated as g/pair; p. 197                                                          |
| [SM-RT500-SS](../data/components/shimano-sm-rt500-ss-140.json) | **102.9 g** | One 140 mm Center Lock rotor, explicitly without lockring; p. 204                                                          |
| [HB-RS505](../data/components/shimano-hb-rs505.json)           |   **185 g** | Front hub, manufacturer heading “w/o axle and lock ring”; 100 mm OLD, 9 mm QR fixing; weighed drilling unspecified; p. 183 |

Crank chainlines remain distinct: **43.5 mm double** and **46.6 mm single**. Both have a **158 mm Q-factor** and actual **170/175 mm arm options**; only 170 mm is assigned the published weight. The table describes **2-piece** construction and marks HOLLOWTECH II unavailable, so the records do not relabel these as hollow-arm cranks.

FD-U5000-F has **two front / eleven rear speeds, 14T front difference, 46T maximum chainring, 43.5 mm chainline and 63–66° chainstay angle**. Its only marked mount is braze-on; no clamp-option list is imported. The exact RD-U5000-SS column establishes **35T total capacity, 32T largest / 11T smallest sprocket, 28T minimum largest sprocket and 14T front difference**. SS is printed in the manufacturer's model and cage rows.

The HB-RS505 heading is accepted under the existing [hub-weight convention](weights-guidelines.md#hubs). Its description preserves the axle and rotor-lockring exclusions without asserting that “axle” physically means only a skewer. No hardware mass is added or estimated, and 28/32/36-hole availability does not select the weighed drilling.

The two control-pair figures are published pair totals, not sums of identical per-side cells. Hose, cable and fluid inclusion are not itemised by their weight rows; no complete hydraulic-system weight, divided single-control weight or inferred deduction is introduced.

## Shared equipment and unresolved weights

The line-up explicitly names **SM-BBR60**, **SM-BB72-41B**, **CN-HG601-11** and **CS-5800 in 11–28T / 11–32T**. Their five existing component records gain only the Metrea membership and supporting citation. Earlier weights, configurations, identities, primary documents and source prefixes are preserved. The existing 12–25T cassette is not assigned membership merely because it is compatible.

Five new records retain unknown weights:

- The **ST-U5060-R / BL-U5010-L H-type 1×11 pair** has a different left lever from the double-shifting pair. The 743 g double pair is not transferred or divided to invent the missing right-side figure.
- The **single SL-U5000-R** does not inherit half of the 220 g pair total.
- The **BL-U5000 brake-lever pair** remains unknown: the table gives 133 g/pc for each side, which the standalone-brake-lever rule does not permit doubling.
- **BR-U5000** is recorded as an unpositioned two-piston flat-mount caliper. Its 161 g/pc figure does not identify the required front/rear and fixing configuration for a qualified weight.
- **FH-RS505** has a blank weight cell. Its 135 mm QR Center Lock assembly and eleven/ten-speed options do not inherit the neighboring FH-RS770 figure or the front hub's weight.

WH-U5000 complete wheelsets, hoses, adapters and small parts appear in the source charts but are outside the existing complete-component types or kept as fitting references. No schema expansion is needed for this range. Starter coverage does not claim that every separately available accessory has been catalogued.

Validation checks model uniqueness, preserved earlier data, exact shared memberships, required derailleur limits and weight configurations. The committed build is checked across HTML, static API, search, comparison, manufacturer ordering and Git-derived sitemap dates. Per-model data assertions stay outside Playwright. Deployment remains manual.
