# SRAM GX double-chainring ranges

Reviewed on **30 December 2026**. Adds **GX 2×11 and GX 2×10**, with **eight listed components each**, using the existing schemas. Nine new component identities and seven shared existing parts bring the catalogue to **eight manufacturers, 367 groupsets and 3,223 components**. Five new components have qualified manufacturer-listed weights. Existing records retain their weights, specifications, identities, primary documents and earlier citations; only sourced memberships and citations are appended.

## Introduction and manufacturer publications

The contemporary **[2 April 2015 GX launch report](https://www.bikeradar.com/news/sram-gx-groupset-first-look-2)** explicitly introduces separate **1×11, 2×11 and 2×10** branches. Both new groupsets therefore record **2015** as their start year. The existing [GX 1×11 record](../data/groupsets/sram-gx-11-speed.json) remains unchanged. The later specification edition establishes the inventory below without claiming that every 2016 crank option existed at launch.

The original **[2016 SRAM manufacturer catalogue](https://propartes.com/wp-content/uploads/2021/06/Catalogo-SRAM.pdf)**, preserved by distributor Propartes, provides the reviewed range pages **84–86** and technical tables **143–144**. These are original manufacturer pages despite their present distributor hosting. The original **[2020 Spare Parts Catalog Rev J](https://www.sram.com/globalassets/document-hierarchy/spare-parts/spare-parts-catalog-archive/2020-sram-spare-parts-catalog.pdf)** identifies **RD-GX-T21-A1** as GX 2×10 Type 2.1 on **page 57**, and **RD-GX-11-A1** as GX 2×11 Type 2.1 on **page 58**. All page numbers here are both PDF and printed numbers. Preserved local copies were reviewed; this review does not claim new successful manufacturer PDF downloads.

Other new components retain their actual public catalogue designations. Unverified numeric assembly codes are not invented from service-part numbers. Where no matching manufacturer-hosted technical document has been verified, `technical_document` remains null while the reviewed catalogue citations establish the component facts.

## GX 2×11 inventory

The [GX 2×11 groupset](../data/groupsets/sram-gx-2x11.json) uses dedicated **X-Actuation** double-chainring derailleurs and paired controls. Its rear derailleur is distinct from the existing single-chainring GX X-HORIZON assembly.

| Component                                                                                                   | Recorded reference                                                      |             Weight |
| ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | -----------------: |
| [RD-GX-11-A1](../data/components/sram-gx-2x11-long-rear-derailleur.json)                                    | Long cage, Roller Bearing Clutch; explicit **42T maximum sprocket**     |          **289 g** |
| [GX eleven-speed front derailleur](../data/components/sram-gx-2x11-high-direct-mount-front-derailleur.json) | Selected high direct-mount 2×11 assembly                                |            Unknown |
| [GX-1400 2x11 X-GLIDE](../data/components/sram-gx-1400-2x11-crankset.json)                                  | Hollow-forged double crank, 170/175 mm, 36/24T, GXP/BB30                |            Unknown |
| [GX 2×11 Trigger pair](../data/components/sram-gx-2x11-trigger-pair.json)                                   | Complete front/rear trigger pair; explicitly **per pair**               |          **242 g** |
| [GX 2×11 Grip Shift pair](../data/components/sram-gx-2x11-grip-shift-pair.json)                             | Complete front/rear set, including clamps, cable and JAWS lock-on grips |          **286 g** |
| [XG-1150](../data/components/sram-xg-1150.json)                                                             | Shared eleven-speed 10–42T cassette                                     |   394 g, preserved |
| [PC-X1](../data/components/sram-pc-x1.json)                                                                 | Shared eleven-speed chain, 114 links                                    |   258 g, preserved |
| [PC-1130](../data/components/sram-pc-1130.json)                                                             | Shared eleven-speed chain, 114-link reference                           | Unknown, preserved |

Range page **85** and table **143** both establish the **289 g Long** rear reference. Table 143 inconsistently calls the other cage **Medium** in its variants row and **Short** beside its **286 g** figure; range page 85 also calls that figure Short. This batch adds only the concordant Long assembly. It does not assign 286 g to Medium or decide that the two cage names are interchangeable.

The **10–42T** cassette compatibility establishes the stated 42T maximum. It does not establish an absolute smallest sprocket, total capacity or maximum front difference; those three required fields remain null. The high direct-mount front derailleur retains an unknown maximum front difference too.

The Grip Shift figure qualifies under the existing [catalogued left/right set rule](weights-guidelines.md#shifters): the manufacturer identifies a complete 2×11 set, and its per-model 286 g includes the listed grips and hardware. It is accepted unchanged as the pair figure, without doubling. The trigger figure is explicitly per pair; its cable and clamp inclusion is unspecified.

## GX 2×10 inventory

The [GX 2×10 groupset](../data/groupsets/sram-gx-2x10.json) uses dedicated **Exact Actuation** derailleurs and a trigger pair. An eleven-speed X-Actuation control or derailleur is not substituted, and no unverified 2×10 Grip Shift set is added.

| Component                                                                                                | Recorded reference                                                        |             Weight |
| -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | -----------------: |
| [RD-GX-T21-A1](../data/components/sram-gx-2x10-long-rear-derailleur.json)                                | Long cage with Roller Bearing Clutch; explicit **36T maximum sprocket**   |          **302 g** |
| [GX ten-speed front derailleur](../data/components/sram-gx-2x10-high-direct-mount-front-derailleur.json) | Selected high direct-mount 2×10 assembly                                  |            Unknown |
| [GX-1200 2x10 X-GLIDE](../data/components/sram-gx-1200-2x10-crankset.json)                               | 170/175 mm; **34/22T, 36/22T and 38/24T options on one record**; GXP/BB30 |            Unknown |
| [GX 2×10 Trigger pair](../data/components/sram-gx-2x10-trigger-pair.json)                                | Complete front/rear trigger pair; explicitly **per pair**                 |          **246 g** |
| [CS-PG-1050-A1 / PG-1050](../data/components/sram-cs-pg-1050-a1.json)                                    | Shared ten-speed cassette, selected 11–32T reference                      |   299 g, preserved |
| [PG-1030](../data/components/sram-pg-1030.json)                                                          | Shared ten-speed 11–36T cassette                                          |   395 g, preserved |
| [PC-1051](../data/components/sram-pc-1051.json)                                                          | Shared ten-speed chain, 114 links                                         |   272 g, preserved |
| [PC-1031](../data/components/sram-pc-1031.json)                                                          | Shared ten-speed chain, 114-link reference                                | Unknown, preserved |

Range page **86** explicitly identifies these two cassette and two chain models. Table **144** instead calls the 299 g cassette **PG-1150** and labels **PC-X1 / PC-1130** ten-speed. Those contradictory summary headings are not silently corrected into new identities or used to add eleven-speed chains to the ten-speed group. Existing canonical records and the unambiguous range-page inventory are reused. The table explicitly supports **up to a 36-tooth cog** for the rear derailleur; the other three limits remain unknown.

## Weights and remaining gaps

The new **five numerical weights** are the two Long rear derailleurs and three complete control pairs. The four other new weights remain null:

- Front-derailleur family figures **123–153 g** for 2×11 and **134–161 g** for 2×10 span multiple mounts. Neither identifies the selected high direct-mount assembly's weight. No available clamp-diameter lists are added.
- The GX-1400 reference is **727 g at 175 mm / 36/24T / 24 mm spindle**; GX-1200 is **779 g at 175 mm / 36/22T / 24 mm spindle**. Neither table establishes bottom-bracket exclusion, so neither qualifies as a crankset-only weight. No assumed bottom-bracket deduction is made. Their BCDs remain unknown.

PC-1130 retains its unresolved **270/259 g** eleven-speed and contradictory **272 g ten-speed-labelled** figures within the same 2016 publication. PC-1031 retains its **272/277 g** same-publication conflict. A new membership does not resolve either conflict or replace its null canonical weight. The other shared parts retain all earlier weight configurations and citations.

GX-1000 double crank variants, alternate rear cages and any bottom-bracket membership need further exact identity/configuration evidence. Chainring options alone do not justify duplicate crank records, and GXP/BB30 compatibility alone does not establish a groupset bottom-bracket inventory.

## Verification

Run the catalogue validator, catalogue unit suite, documentation-link check and local changed-file check. A committed-data static build must also pass API/detail/search/comparison checks, model-only component links, both eight-component inventories, preserved existing fields, and Git-derived entity/sitemap dates. These are data checks outside Playwright; browser tests remain focused on functionality. No schema, application, infrastructure or deployment changes are required.
