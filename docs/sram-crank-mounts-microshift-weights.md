# SRAM crank mounting and microSHIFT weight follow-up

Reviewed on **29 November 2026**. Exact-model manufacturer specifications fill mounting information for **22 existing SRAM cranksets**, and original microSHIFT catalogues supply **three weight references**. Existing SRAM weights, identities, memberships and primary technical documents are preserved.

## Numeric SRAM BCDs

| Component                                                     | BCD                | Manufacturer source                                               |
| ------------------------------------------------------------- | ------------------ | ----------------------------------------------------------------- |
| [FC-FRC-W-D1](../data/components/sram-fc-frc-w-d1.json)       | 94 mm              | [Force Wide](https://www.sram.com/en/service/models/fc-frc-w-d1)  |
| [FC-RIV-W-D1](../data/components/sram-fc-riv-w-d1.json)       | 94 mm              | [Rival Wide](https://www.sram.com/en/service/models/fc-riv-w-d1)  |
| [FC-RIV-D1](../data/components/sram-fc-riv-d1.json)           | 107 mm             | [Rival D1](https://www.sram.com/en/service/models/fc-riv-d1)      |
| [FC-RIV-1-A1](../data/components/sram-fc-riv-1-a1.json)       | 110 mm             | [Rival 1](https://www.sram.com/en/service/models/fc-riv-1-a1)     |
| [FC-APX-1-A1](../data/components/sram-fc-apx-1-a1.json)       | 110 mm, four bolts | [Apex 1](https://www.sram.com/en/service/models/fc-apx-1-a1)      |
| [FC-RIV-2X11-A1](../data/components/sram-fc-riv-2x11-a1.json) | 110 mm             | [Rival 22](https://www.sram.com/en/service/models/fc-riv-2x11-a1) |

These dimensions do not establish chainring interchangeability. Models whose pages list mixed numerical/direct-mount or 110/130 mm options are not assigned a guessed single diameter or an outer/inner BCD array.

## Explicit direct mount

Each record below cites its exact SRAM service specification's **Direct Mount (DM)** field. Records use `chainring_mount: "Direct mount"`, with no zero or fabricated numerical diameter:

- [FC-FRC-E1](../data/components/sram-fc-frc-e1.json), [FC-RIV-E1](../data/components/sram-fc-riv-e1.json), [FC-RED-D1](../data/components/sram-fc-red-d1.json), [FC-FRC-D2](../data/components/sram-fc-frc-d2.json), [FC-RED-E1](../data/components/sram-fc-red-e1.json).
- [FC-FRC-1W-D1](../data/components/sram-fc-frc-1w-d1.json), [FC-FRC-1W-E1](../data/components/sram-fc-frc-1w-e1.json), [FC-RIV-1W-E1](../data/components/sram-fc-riv-1w-e1.json), [FC-RED-1W-E1](../data/components/sram-fc-red-1w-e1.json), [FC-APX-1W-D1](../data/components/sram-fc-apx-1w-d1.json).
- [FC-GX-D1](../data/components/sram-fc-gx-d1.json), [FC-X0-D1](../data/components/sram-fc-x0-d1.json), [FC-XX-D1](../data/components/sram-fc-xx-d1.json), [FC-XX-SL-D1](../data/components/sram-fc-xx-sl-d1.json), [FC-70-A1](../data/components/sram-fc-70-a1.json), [FC-90-A1](../data/components/sram-fc-90-a1.json).

Ringless options do not establish a complete-crankset weight. GX's 740 g and Force 1's 542 g references remain unused because this review does not establish their required BB exclusion. No weight is transferred between revisions.

## microSHIFT weights

| Component                                                 | Weight | Configuration and evidence                                                                                                                                 |
| --------------------------------------------------------- | -----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [SL-M860-3](../data/components/microshift-sl-m860-3.json) |  207 g | Complete left/right 3×10 Xpress+ pair; the 2018 catalogue, printed page 31, explicitly labels the combined SL-M860-2 / SL-M860-3 block **Pair**.           |
| [FD-M852D](../data/components/microshift-fd-m852d.json)   |  141 g | Direct-mount 2×10, 48.8 mm chainline; exact columns in 2017 printed page 25 and 2018 printed page 36.                                                      |
| [FD-M853D](../data/components/microshift-fd-m853d.json)   |  143 g | Direct-mount 3×10, 50 mm chainline; same technical tables. The 2017 photo caption lists 138 g, disclosed alongside the selected technical-table reference. |

The manufacturer-hosted [2016–2017 catalogue](https://microshift.com/wp-content/uploads/2021/03/microSHIFT-catalogue-2017.pdf#page=26) establishes the front models and weights. Its [XCD 10 spread](https://microshift.com/wp-content/uploads/2021/03/microSHIFT-catalogue-2017.pdf#page=19) explicitly names both direct-mount options, establishing group membership independently of compatibility. The original [2018 catalogue](https://microshift.com/wp-content/uploads/2021/03/microSHIFT-catalogue-2018.pdf) corroborates both front weights and resolves the triple shifter's pair basis. The shifter total is directly published; cable/housing inclusion remains unspecified.

The 2018 PDF download currently returns a browser challenge here. Its indexed text was cross-checked visually against original printed pages preserved by Disraeli Gears: [page 31](https://www.disraeligears.co.uk/site/microshift_2018_-_page_31.html) and [page 36](https://www.disraeligears.co.uk/site/microshift_2018_-_page_36.html). These exact manufacturer scans were reviewed, rather than archive commentary. Citations retain the manufacturer PDF and printed pages; an unverified PDF-page offset is not invented.

FD-M853D follows the existing [technical-table selection policy](microshift.md#conflicting-captions-and-table-rows), preserving the 138 g caption conflict. Both front derailleurs use the manufacturer's Direct mount designation, without invented clamp sizes or braze-on labels. Existing band-mounted models retain their own identities and weights.
