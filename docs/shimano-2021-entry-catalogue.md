# Shimano 2021 entry-level and MTB catalogue

Reviewed on **6 December 2026** from the [manufacturer-hosted 2021 Entry Catalog ENG v01](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_Entry_Catalog_ENG_v01.pdf). The PDF contains **92 pages**; PDF and printed page numbers match for the references below. This is a separate publication from the [2021 Trade Sales Support Manual](shimano-2021-tss.md).

This pass adds **30 component records**, **27 missing specification fields across ten existing records**, and **22 additional memberships for existing components**. Sixteen existing component records change in total. It adds no groupsets and changes no existing weights, identities, technical documents or non-null specifications. The catalogue now has **4 manufacturers, 282 groupsets and 2,538 components**.

## Inventory coverage

| Existing offering | Before | After | Manufacturer lineup                        |
| ----------------- | -----: | ----: | ------------------------------------------ |
| Alivio M3100      |      2 |    20 | Page 29                                    |
| Acera M3000       |      3 |    22 | Page 31, Acera nine-speed                  |
| Altus M2000       |      3 |    22 | Page 33                                    |
| Acera M360        |      2 |    18 | Page 37, Acera/Altus eight/seven-speed     |
| Altus M310        |      2 |    19 | Pages 37–40, Acera/Altus eight/seven-speed |

Memberships describe the **2021 published offering**, including the manufacturer's shared component choices. They do not establish that every component existed in the groupset's original start year. No start years are changed. Shared components retain a single record with multiple sourced memberships. The combined Acera/Altus eight/seven-speed lineup supplies the shared inventory for those existing offerings; exact-model descriptions distinguish their components.

## New components

| Type                  | Models                                          | Specification pages |
| --------------------- | ----------------------------------------------- | ------------------- |
| Front derailleurs     | FD-M3120-D, FD-M3120-E, FD-M3120-M              | 30                  |
| Front derailleurs     | FD-M2020-TS, FD-M371                            | 35                  |
| Front derailleurs     | FD-M313, FD-M315-TS, FD-TY710-2-TS3             | 40                  |
| Cranksets             | FC-MT210-3, FC-MT210-2, FC-MT210-B2             | 55                  |
| Cranksets             | FC-MT101, FC-MT101-2, FC-MT101-B2               | 56                  |
| Cranksets             | FC-M371                                         | 36                  |
| Cranksets             | FC-M315-2, FC-M315-B2                           | 41                  |
| Shifter pairs         | SL-M3100                                        | 30                  |
| Shifter pairs         | SL-M3000                                        | 32                  |
| Combined control pair | ST-M310-L2 / ST-M310-8R2, in one ST-M310 record | 39                  |
| Bottom brackets       | BB-UN300, BB-UN101                              | 36, 41              |
| Bottom brackets       | BB-MT500                                        | 55                  |
| Front/rear hubs       | HB-M3050, FH-M3050                              | 32                  |
| Cassettes             | CS-HG200-9, CS-HG201-9                          | 57, 56              |
| Cassettes             | CS-HG51-8, CS-HG41-8, CS-HG31-8                 | 42                  |

Each new record links to its exact page in the manufacturer PDF as its technical reference and retains separate lineup citations. All new weights remain explicitly unknown: this publication does not provide a qualifying mass for these imported models.

The front derailleurs have explicit double/triple and rear-speed references. Published capacities include **14T** for FD-M3120, FD-M2020-TS and FD-M315-TS, **16T** for FD-TY710-2-TS3 and **22T** for FD-M371. FD-M313's unstated capacity stays null. The FD-M3120 D/E/M variants remain separate; their manufacturer mounting-type labels are retained without inventing a weighed adapter/clamp configuration. FD-M371 retains the explicit 50 mm chainline and 44T/48T compatibility. Shared 48.8/51.8 mm chainline support is recorded as supported alternatives where stated.

Cranksets retain all listed tooth combinations, their actual two/three-ring configurations and their documented rear speeds. FC-MT101-B2 and FC-M315-B2 have an explicit **51.8 mm** chainline. FC-MT210-B2 instead retains the stated **3 mm outboard offset**; no absolute chainline is calculated from another model. Crank lengths, BCDs and standalone weights absent from this publication remain unknown. Bottom-bracket weights are not subtracted or borrowed.

SL-M3100 represents a left/right set: its nine-speed right control works with the documented double or triple left variant. The record identifies both left model codes, distinguishes their configurations, and retains the explicit three-gear maximum rear shift. SL-M3000 is the documented three-by-nine set. ST-M310 retains both exact control codes and its three-by-eight configuration. No single left control is given an invented matching model or weight.

BB-UN300 and BB-UN101 retain their different aluminum/resin adapter materials and standard/E-type/chain-case assembly choices where documented. No spindle length is invented for a weight. HB-M3050 and FH-M3050 retain Center Lock, adjustable cup-and-cone bearings and the stated sealing; no spoke count or mass is inferred. Their required skewer-exclusion flag states the catalogue's reference-weight rule, while `weight_g` remains null.

## Existing specifications filled

| Model      | Added information                                                                | Page |
| ---------- | -------------------------------------------------------------------------------- | ---- |
| FD-M3100   | 50 mm chainline, side swing, exact M reference, documented 40/30/22T combination | 30   |
| FD-M3000   | Top swing, exact TS6 reference, stainless-steel adjustment bolts                 | 32   |
| FD-M370    | Clamp mount, top swing, dual pull, 48T maximum and explicit 44T/48T options      | 35   |
| FD-M310    | Top swing                                                                        | 40   |
| RD-M310    | 13T guide pulley, 15T tension pulley, top-normal action                          | 42   |
| RD-M360    | 13T guide/tension pulleys, top-normal action                                     | 42   |
| RD-M3100   | SHADOW construction and cable adjuster                                           | 30   |
| RD-M2000   | SHADOW construction, cable adjuster and B-tension spring                         | 36   |
| RD-M370    | Double Servo-panta construction and Wide Link                                    | 36   |
| CS-HG400-9 | Explicit exclusion of its 11–25T and 11–28T configurations from RD-M3100 use     | 56   |

The four existing pedal models PD-M520, PD-M505, PD-M324 and PD-ME700 gain only the memberships actually listed on pages 29, 31, 33 and 37. CS-HG400-9 gains the Alivio/Acera nine-speed memberships. SM-BB52 and BB-MT500-PA gain the explicit Acera nine-speed membership. Their established weights and reference configurations are preserved.

## Weight findings and remaining scope

The pedal pages repeat already recorded figures: **320 g PD-RS500, 352 g PD-M540, 380 g PD-M520** (page 87), **533 g PD-M324 and 443 g PD-M505** (page 88), and **512 g PD-EF202 / 612 g PD-EF205** (page 89). These do not fill an existing unknown weight or override a newer dated manufacturer reference.

Page 61's **426 g** figure appears in the combined HB-M756/FH-M756 block without a skewer-excluded reference or an unambiguous complete model/configuration basis. It is not imported as a hub weight. Page 68's **26 g lighter** BB comparison does not establish a standalone weight or a matching spindle length. Page 25's “Weight” labels are a hub-load illustration, not product masses.

Other numerical leads include **423 g PD-T421** (page 88), **535 g PD-GR500** (page 89), **324 g CN-HG40** (page 52), **304 g CN-HG53** (page 57), and the Nexus internal-hub variants on page 70. Chains are outside the current component taxonomy. No Nexus/trekking offering or standalone pedal membership is invented to accommodate those figures; those inventories need their own sourced grouping and weight-reference review. The shifter-set acceptance rule does not automatically establish a pedal-pair basis.

The remaining Tourney/TX/TZ, trekking, Nexus, dynamo and disc-brake pages supply further inventory/specification leads. This pass concentrates on the five existing entry-level MTB offerings above. Disc calipers, complete hydraulic systems, separate controls, rotors and freewheels must retain their appropriate assemblies/types when those inventories are reviewed.

Modification dates remain generated from Git history and feed sitemap `lastmod`. See the [catalogue contract](catalogue.md), [weight guidelines](weights-guidelines.md) and [disc-brake model](disc-brakes.md).
