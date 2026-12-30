# SRAM front-derailleur specification review

Reviewed on **1 December 2026**. This batch adds **150 sourced specification values across 17 existing records**, plus **two explicitly unresolved chainline fields**. It fills **15 missing rear-speed counts**; all 17 SRAM front derailleurs now record both their double front application and rear-speed count. It also supplies **two explicit 16T maximum front differences** from the original manufacturer manual.

The current manufacturer service tables were fetched directly and checked against their printed model IDs. Table headings and values were reviewed separately; a generic technology tag is not substituted for an explicit front-derailleur field. The original 2010 manual was also fetched from SRAM and its front-derailleur page visually checked. Existing IDs, memberships, primary technical documents, known weights, battery/chain-spotter inclusions and weight-reference mounts are preserved.

## Added facts

| Field or reference                  | New values |
| ----------------------------------- | ---------: |
| Rear speeds                         |         15 |
| Known chainlines                    |         13 |
| Explicit chainline discrepancies    |          2 |
| Listed chainring combinations       |         14 |
| Cable routes                        |         16 |
| Front-derailleur technology         |         17 |
| Chain technology                    |         17 |
| AXS protocol references             |          9 |
| Available mounting options          |         14 |
| Available clamp-diameter lists      |         17 |
| Chainstay-angle ranges              |         14 |
| Maximum front chainring differences |          2 |

## Model and manufacturer source audit

SRAM's **Speed (FD)** field is the rear-speed application; **Drivetrain Configuration: 2x** independently identifies the front double. The two Wide models already had 12 rear speeds and 47.5 mm chainlines, which agree with the fetched tables and are preserved.

| Existing record                                           | Rear speeds | Chainline reference              | Front-derailleur technology | Manufacturer service table                                                            |
| --------------------------------------------------------- | ----------: | -------------------------------- | --------------------------- | ------------------------------------------------------------------------------------- |
| [FD-APX-A1](../data/components/sram-fd-apx-a1.json)       |          10 | 45 mm                            | Road-Non Yaw                | [Exact FD-APX-A1 model table](https://www.sram.com/en/service/models/fd-apx-a1)       |
| [FD-FRC-A1](../data/components/sram-fd-frc-a1.json)       |          10 | Unresolved: 44.5 / 45 mm sources | Road-Non Yaw                | [Exact FD-FRC-A1 model table](https://www.sram.com/en/service/models/fd-frc-a1)       |
| [FD-FRC-B1](../data/components/sram-fd-frc-b1.json)       |          11 | 45 mm                            | Road-Yaw                    | [Exact FD-FRC-B1 model table](https://www.sram.com/en/service/models/fd-frc-b1)       |
| [FD-FRC-E-D1](../data/components/sram-fd-frc-e-d1.json)   |          12 | 45 mm                            | Road-Yaw                    | [Exact FD-FRC-E-D1 model table](https://www.sram.com/en/service/models/fd-frc-e-d1)   |
| [FD-FRC-E-D2](../data/components/sram-fd-frc-e-d2.json)   |          12 | 45 mm                            | Road-Yaw                    | [Exact FD-FRC-E-D2 model table](https://www.sram.com/en/service/models/fd-frc-e-d2)   |
| [FD-FRC-E-E1](../data/components/sram-fd-frc-e-e1.json)   |          12 | 45 mm                            | Road-Yaw                    | [Exact FD-FRC-E-E1 model table](https://www.sram.com/en/service/models/fd-frc-e-e1)   |
| [FD-FRC-EW-D1](../data/components/sram-fd-frc-ew-d1.json) |          12 | 47.5 mm                          | Road-Yaw                    | [Exact FD-FRC-EW-D1 model table](https://www.sram.com/en/service/models/fd-frc-ew-d1) |
| [FD-RED-B1](../data/components/sram-fd-red-b1.json)       |          10 | 45 mm                            | Road-Yaw                    | [Exact FD-RED-B1 model table](https://www.sram.com/en/service/models/fd-red-b1)       |
| [FD-RED-C2](../data/components/sram-fd-red-c2.json)       |          11 | 45 mm                            | Road-Yaw                    | [Exact FD-RED-C2 model table](https://www.sram.com/en/service/models/fd-red-c2)       |
| [FD-RED-E-A1](../data/components/sram-fd-red-e-a1.json)   |          11 | 45 mm                            | Road-Yaw                    | [Exact FD-RED-E-A1 model table](https://www.sram.com/en/service/models/fd-red-e-a1)   |
| [FD-RED-E-D1](../data/components/sram-fd-red-e-d1.json)   |          12 | 45 mm                            | Road-Yaw                    | [Exact FD-RED-E-D1 model table](https://www.sram.com/en/service/models/fd-red-e-d1)   |
| [FD-RED-E-E1](../data/components/sram-fd-red-e-e1.json)   |          12 | 45 mm                            | Road-Yaw                    | [Exact FD-RED-E-E1 model table](https://www.sram.com/en/service/models/fd-red-e-e1)   |
| [FD-RIV-A1](../data/components/sram-fd-riv-a1.json)       |          10 | Unresolved: 44.5 / 45 mm sources | Road-Non Yaw                | [Exact FD-RIV-A1 model table](https://www.sram.com/en/service/models/fd-riv-a1)       |
| [FD-RIV-B1](../data/components/sram-fd-riv-b1.json)       |          11 | 45 mm                            | Road-Yaw                    | [Exact FD-RIV-B1 model table](https://www.sram.com/en/service/models/fd-riv-b1)       |
| [FD-RIV-E-D1](../data/components/sram-fd-riv-e-d1.json)   |          12 | 45 mm                            | Road-Yaw                    | [Exact FD-RIV-E-D1 model table](https://www.sram.com/en/service/models/fd-riv-e-d1)   |
| [FD-RIV-E-E1](../data/components/sram-fd-riv-e-e1.json)   |          12 | 45 mm                            | Road-Yaw                    | [Exact FD-RIV-E-E1 model table](https://www.sram.com/en/service/models/fd-riv-e-e1)   |
| [FD-RIV-EW-D1](../data/components/sram-fd-riv-ew-d1.json) |          12 | 47.5 mm                          | Road-Yaw                    | [Exact FD-RIV-EW-D1 model table](https://www.sram.com/en/service/models/fd-riv-ew-d1) |

## Original ten-speed Force and Rival limits

The [SRAM 2010 Technical Manual, PDF/printed page 9](https://www.sram.com/globalassets/document-hierarchy/user-manuals/sram-mtb/drivetrain/2010-sram-technical-manual.pdf#page=9) explicitly gives **Max. Tooth Difference: 16T** for its original ten-speed Force and Rival front derailleurs. It also gives **61–66°** chainstay-angle references. These are added to [FD-FRC-A1](../data/components/sram-fd-frc-a1.json) and [FD-RIV-A1](../data/components/sram-fd-riv-a1.json), retaining the period reference and the existing braze-on weight configuration.

These numbers come from the **front-derailleur** page. They are not rear-derailleur front-difference limits or differences calculated from cranksets. The 2010 RED row is not transferred to the later FD-RED-B1 Yaw assembly, and no Force B1/Rival B1 eleven-speed limit is inferred from the A1 references.

## Chainline discrepancy

The same 2010 manual prints **44.5 mm** for Force and Rival. Their current exact-model service pages print **45.0 mm**. The evidence does not establish a distinct hardware revision or resolve the discrepancy. Both original records therefore use `chainline_mm: null` and a note citing the two references. These are conflicting source figures, not a claimed 44.5–45 mm adjustment range.

Other chainlines are retained as the cited current service-table references. The Wide FD-FRC-EW-D1 and FD-RIV-EW-D1 remain **47.5 mm**, with their existing 43/30T reference.

## Options and qualifications

- Available **31.8/34.9 mm clamps** and manufacturer mounting options do not change the selected **braze-on weight references**. Clamp-High and Direct-High remain the manufacturer's stated mounting-option names. No clamp weight or adapter mass is inferred.
- Mixed `n/a` cells do not become defaults. The five mixed chainstay-angle cells are not copied directly; the original Force/Rival angle values are independently supported by the period manual. A mixed cable-route field is also left unset.
- The explicit **Technology (FD)** values distinguish **Road-Non Yaw** from **Road-Yaw**. The Apex table also has a generic “Shift Technology: Yaw” tag that conflicts with its specific front-derailleur field. That generic tag is not promoted into the catalogue.
- **Wireless routing does not establish AXS protocol.** AXS is recorded only where the separate Communication Protocol field states it. Original eleven-speed RED eTap is not relabelled as AXS.
- Published chainring combinations remain complete pairs, such as 46/33T or 50/37T. They are current listed options, not an exhaustive historical list, and do not establish a maximum front difference. No 13T AXS capacity is calculated from those pairs.
- FD-RED-E-D1's current table lists 43/30T alongside a 45 mm chainline. That chainring list is not promoted into a wide-configuration compatibility claim without corroboration from its technical compatibility map. Its chainring-compatibility field remains unfilled.
- No new weight is assigned, and no service-table “Weight Based On” caption silently replaces a separately qualified existing weight reference.

## Remaining capacity gaps

The other **15 SRAM front derailleurs** retain explicit null maximum front differences. Current chainring-option lists are insufficient to fill those limits. Model-specific manufacturer capacity statements remain necessary. See the [catalogue contract](catalogue.md#front-derailleur-chainring-difference) and [weight-reference guidelines](weights-guidelines.md#front-derailleurs).
