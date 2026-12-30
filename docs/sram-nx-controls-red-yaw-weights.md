# SRAM NX controls and RED Yaw weights

Reviewed on **30 December 2026**. Fills **two existing unknown weights** and adds the missing **NX eleven-speed Grip Shift control with its weight**. Existing fields and schemas are used throughout. No existing identities, memberships, populated specifications, primary documents or earlier citations are replaced. Totals become **eight manufacturers, 367 groupsets and 3,224 components**.

| Component                                                                         |    Weight | Actual reference                                                             |
| --------------------------------------------------------------------------------- | --------: | ---------------------------------------------------------------------------- |
| [NX eleven-speed Trigger](../data/components/sram-nx-11-speed-trigger.json)       | **142 g** | One right-hand rear trigger for the original **1×11 NX** system              |
| [NX eleven-speed Grip Shift](../data/components/sram-nx-11-speed-grip-shift.json) | **144 g** | One right-hand rear twist control for the same original **1×11 NX** group    |
| [FD-RED-B1](../data/components/sram-fd-red-b1.json)                               |  **74 g** | Ten-speed **RED Yaw, braze-on**, without the separately listed chain spotter |

## NX dealer reference

The original **[Sport Import 2018 distributor catalogue, PDF page 98 / printed page 400](https://www.sportimport.de/downloads/SI_Kataloge/Sport_Import_Katalog_2018-Seite303_401-SRAM-Teil1-Screen.pdf#page=98)** was reviewed visually from the preserved local PDF. Under **MTB Gruppe — NX**, it explicitly lists **Trigger NX, 1×11, 142 g**, and **Drehgriffschalter NX, eleven-speed rear, 144 g**. Their version rows say **hinten** (rear), and the illustrations identify right-hand controls. These are distributor-listed figures, not relabelled manufacturer weight-table references. Neither is doubled or treated as a left/right pair.

The trigger's existing **2016 launch-report 142 g** lead and citation are retained. The dated dealer table now supplies the directly reviewed numerical reference missing from the [earlier service-page review](sram-nx-ex1-service-weights.md). Its existing mounting details and technical-document field are preserved.

The Grip Shift receives one new canonical identity and explicit NX membership from this inventory. The manufacturer **[2020 Spare Parts Catalog Rev J, PDF/printed page 76](https://www.sram.com/globalassets/document-hierarchy/spare-parts/spare-parts-catalog-archive/2020-sram-spare-parts-catalog.pdf#page=76)** independently documents the NX Grip Shift service family. The public catalogue designation is retained instead of inventing a revision from a service-kit number. Neither control's 2018 weight specifies cable, clamp or grip inclusion; those inclusions stay unspecified. NX Eagle twelve-speed controls and neighboring GX weights are not substituted. The existing NX group now lists **six components**.

## Ten-speed RED Yaw reference

The original **[2013 Product Collections, PDF page 14](https://www.bikecatalogs.com/download/4136#page=14)** contains a production component table headed **SRAM RED 2012**. Its front-derailleur column explicitly identifies **Yaw**, **two front speeds**, and **74 g Braze-On**. It separately lists **Chain Spotter with Hardware 12 g**. The 74 g is recorded unchanged, without adding the separately weighed spotter or a clamp adapter. No combined spotter/derailleur mass is calculated.

The existing [exact FD-RED-B1 service reference](https://www.sram.com/en/service/models/fd-red-b1) identifies **ten rear speeds**, **Road-Yaw** and **braze-on** mounting. The manufacturer **[2020 spare-parts page 17](https://www.sram.com/globalassets/document-hierarchy/spare-parts/spare-parts-catalog-archive/2020-sram-spare-parts-catalog.pdf#page=17)** names FD-RED-B1 within the mechanical RED Yaw service family and separately lists the chain spotter and attaching hardware. These identify the existing assembly; the numerical weight comes from the original production catalogue, not the spare-parts drawing or an earlier prototype sample.

The older non-Yaw RED and eleven-speed RED 22 assemblies remain distinct. The 2013 book's neighboring older RED table and the later 2016 RED 22 figure are not transferred. Existing front-difference limits, chainline and speed fields are preserved. The group remains at four listed components.

## Preserved gaps and validation

The [GX double-chainring review](sram-gx-double-ranges.md) documents the unchanged same-publication PC-1130/PC-1031 weight conflicts and unqualified crank/front-derailleur masses. Those weights remain null. Reviewed older pedal material likewise does not supply the missing pair/configuration evidence; no guessed figures are added.

A baseline comparison verifies exactly two null-to-known changes, one new weighted component, preserved source prefixes and no other data changes. Run catalogue/schema checks, the catalogue unit suite, documentation and changed-file checks. The committed static build must preserve these figures and descriptions across HTML, the static API, search and comparison, with updated parent and sitemap dates derived from Git. Data assertions remain outside Playwright. Deployment remains manual.
