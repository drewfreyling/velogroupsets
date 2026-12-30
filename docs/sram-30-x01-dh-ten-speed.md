# SRAM 3.0 and X01 DH ten-speed

Reviewed on **30 December 2026**. Adds **two missing MTB ranges**, **seven new component records** and **three sourced memberships on existing shared parts**, using existing fields and schemas. Each new range has **five listed components**. Existing weights, specifications, identities, primary documents and earlier citations are preserved. Totals become **eight manufacturers, 365 groupsets and 3,214 components**.

| Range                                                           |     Recorded year | Inventory                                                                                                                   |
| --------------------------------------------------------------- | ----------------: | --------------------------------------------------------------------------------------------------------------------------- |
| [3.0 eight-speed](../data/groupsets/sram-3-0-8-speed.json)      |    2010 reference | Long rear derailleur; Comp Shorty, standard Shorty and Plus Half Pipe control pairs; shared high-clamp 3.0 front derailleur |
| [X01 DH ten-speed](../data/groupsets/sram-x01-dh-10-speed.json) | 2014 introduction | Short/medium Exact Actuation rear derailleurs; one X0 right-hand ten-speed trigger; shared X01 DH crank and PC-1091 chain   |

## Manufacturer sources and range boundaries

The original **[2010 Technical Manual](https://www.sram.com/globalassets/document-hierarchy/user-manuals/sram-mtb/drivetrain/2010-sram-technical-manual.pdf)** explicitly names the **3.0** rear derailleur on **page 40**, front derailleur on **46**, **3.0 Comp** controls on **64**, and **3.0 / 3.0 Plus** controls on **66**. Those original pages were visually reviewed from the preserved manufacturer PDF. The 2010 year records this dated reference edition, not a confirmed first introduction. Comp and Plus identify documented control variants within the 3.0 inventory, rather than three groupsets with duplicated derailleurs.

The **[4 March 2014 launch report](https://www.bikeradar.com/news/sram-x01-dh-downhill-specific-groupset-first-look)** explicitly introduces both seven- and ten-speed X01 DH branches, with availability that April. It separately identifies the ten-speed branch's **X0 trigger**, **PC-1091 chain** and shared DH crank. These selections are attributed to that contemporary report rather than described as a directly downloaded manufacturer component table.

The original **[2016 manufacturer range page 79](https://propartes.com/wp-content/uploads/2021/06/Catalogo-SRAM.pdf#page=79)** and **[technical table 141](https://propartes.com/wp-content/uploads/2021/06/Catalogo-SRAM.pdf#page=141)** independently distinguish **ten-speed Exact Actuation** from **seven-speed X-Actuation**, and explicitly give the crank seven-/ten-speed support. These preserved manufacturer pages were visually reviewed. The [2020 spare-parts catalogue page 51](https://www.sram.com/globalassets/document-hierarchy/spare-parts/spare-parts-catalog-archive/2020-sram-spare-parts-catalog.pdf#page=51) supplies the rear-family service reference without asserting an unverified numeric revision. No fresh successful manufacturer PDF download is claimed for these locally preserved sources.

## 3.0 components and specifications

| Component                                                                                      | Selected reference                                                                      |                  Weight |
| ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ----------------------: |
| [3.0 Long rear derailleur](../data/components/sram-3-0-2010-8-speed-long-rear-derailleur.json) | Eight-speed SRAM 1:1; **45T total / 34T largest / 11T smallest / 22T front difference** |                 Unknown |
| [3.0 Comp Shorty pair](../data/components/sram-3-0-comp-2010-3x8-twist-pair.json)              | Indexed **3×8**, **67 mm per control**, SRS release and standard steel cables           |                 Unknown |
| [3.0 Shorty pair](../data/components/sram-3-0-shorty-2010-3x8-twist-pair.json)                 | Indexed **3×8**, **64 mm per control**, die-drawn steel cables                          | 162 g per catalogue set |
| [3.0 Plus Half Pipe pair](../data/components/sram-3-0-plus-2010-3x8-twist-pair.json)           | Indexed **3×8**, **96 mm per control**, die-drawn steel cables                          |                 Unknown |
| [Shared 3.0 front derailleur](../data/components/sram-3-0-high-clamp-front-derailleur.json)    | Existing high-clamp triple assembly, now shared with X4, X3 and this 3.0 range          |       Unchanged unknown |

The long-cage 3.0 rear derailleur's **45T** total is printed directly in its own column; it is not copied from X4 or inferred from gearing. Other limits span the named 3.0 column explicitly. Seven-/eight-speed rear compatibility, composite inner cage, steel outer cage, steel spring and bushing pulleys remain source-specific details.

The manual separately catalogs front indexed and micro-adjust controls. The new records select matching **indexed triple-front / eight-speed rear** sets and retain the documented alternative rear-speed options. Their actual 22.1–22.3 mm handlebar clamp range is an adjustment range, not a list of alternative FD bands. Length fields describe each control rather than a combined pair length. MRX controls on the same pages use different rear actuation and are not added as 3.0 equipment.

The original **[2010 Product Collections, PDF page 80](https://www.bikecatalogs.com/download/4129#page=80)**, gives the standard **3.0 indexed seven-/eight-speed twist model as 162 g**. The technical manual establishes the model's complete left/right set, so the existing [catalogue-set weight rule](weights-guidelines.md#shifters) accepts the per-model figure as the pair reference. The table itself does **not** explicitly label it per pair or assign separate masses to seven-/eight-speed options, and cable/grip inclusion remains unspecified. The description retains those limits. The number is not doubled, divided or transferred to the physically different Comp/Plus controls.

## X01 DH ten-speed and shared records

The two new rear records retain the manufacturer's public **X01 DH X-HORIZON** name and separate short/medium cages. Both are **1×10 Exact Actuation**, with the documented clutch and aluminum cage; no seven-speed X-Actuation control or eleven-speed X01 variant is substituted. All four absolute capacity/sprocket/front-difference limits remain explicit nulls because the reviewed references do not resolve them for the exact selected assemblies.

The **[X0 right-hand ten-speed trigger](../data/components/sram-x0-10-speed-right-trigger.json)** is a genuine single rear control for the documented 1×10 DH configuration. It uses the existing **Single / Right / front_speeds: 1 / rear_speeds: 10** exception. The complete X0 pair's **232 g** is not divided to invent a single-control weight, and the dedicated seven-speed DH trigger's mass is not transferred. No new complete-assembly manufacturer code is invented from the family name or a service-part stock number.

The existing **[X01 DH crank](../data/components/sram-x01-dh-crankset.json)** already documents seven-/ten-speed availability, 94 mm BCD and its actual options. It gains only the new membership. Its unresolved 655 g / BB-exclusion reference remains unchanged. The existing **[PC-1091 chain](../data/components/sram-pc-1091.json)** gains the explicitly documented membership and launch citation, preserving its manufacturer **260 g / 114-link** reference and all prior sources. No chain is added merely because its speed rating is compatible.

The shared 3.0 FD likewise gains only its new 3.0 membership. All three shared parts keep one canonical identity, URL and comparison entry; no duplicate component records or overlapping crank gearing records are added.

## Unresolved configurations and validation

The 2016 X01 DH table gives **257 g short / 263 g medium** alongside the separate seven-/ten-speed actuation versions without identifying which was weighed. These numerical leads remain in both new ten-speed descriptions; neither becomes a canonical weight. Source page order is not treated as publication precedence.

The launch report names PG-1070 but calls its configuration **12–36T road**, without enough manufacturer evidence to resolve the exact DH cassette assembly. That text is not silently corrected to 12–26T or used to add an uncertain cassette membership. The seven-speed XG-795 and PC-XX1 inventory also do not become ten-speed components. A precise cassette and single-control/derailleur weight references remain follow-up work.

A baseline comparison verifies that only the three intended existing component memberships, plus the PC-1091 launch citation, change in earlier data. Every earlier weight/specification/primary document and every other curated record remain unchanged. Checks cover catalogue schemas/relationships, the existing unit tests, documentation links, a committed build and generated HTML/API/search/comparison/sitemap output. Browser tests remain focused on functionality. Deployment remains manual.
