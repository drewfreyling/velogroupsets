# Shimano hub specifications and 105 inventory

**20 December follow-up:** the [hub-weight clarification](shimano-hub-weight-exclusion-followup.md) resolves the axle-heading blocker for eight road hubs below, plus the two HB-7710 track variants. The original 2 December specification counts and geometry remain unchanged.

Reviewed on **2 December 2026** against the original **2008 specification handbook** and **2021 Trade Sales Support Manual**. Exact model columns and qualification notes were visually checked in the rendered publications. This batch fills **219 specification gaps across 24 existing hubs** and adds **four missing 105 R7000-series hubs**.

At the original review, IDs, memberships, primary technical documents, known specifications, weight values, weighed configurations and skewer-exclusion flags were preserved. The four new 105 records initially had unknown weights; those are resolved in the follow-up above. No skewer mass is subtracted.

## Fields and dimensions

- **Over-locknut dimension (O.L.D.)** records hub spacing. It is separate from hub axle length, quick-release skewer length and thru-axle diameter.
- **Spoke-hole options** are the catalogue's available variants, not the spoke count of an existing weighed reference. Ordinary and explicitly labelled aero-spoke options remain separate lists. Neither list silently selects a weighed variant.
- **Hole PCD** / **P.C.D. left/right** is the flange spoke-hole pitch-circle diameter. It is distinct from flange outer diameter and flange distance. Left/right cells remain separately labelled where the manufacturer prints two values; a single common PCD stays scalar.
- **Flange distance** is the manufacturer-listed distance between flanges. No centre-to-flange dimensions are calculated. The 2008 **Dish** and 2021 **Offset** references retain their source terminology as `dish_mm` and `flange_offset_mm`.
- **Available rear speeds** preserve the actual manufacturer lists, such as 8/9/10 or 10/11. Existing single-speed application fields are not overwritten. The 2021 10/11-speed freehubs retain the explicit requirement for an additional spacer when used with ten speeds; spacer thickness is not inferred.
- Quick-release hubs receive source-backed skewer length references separately from the hub axle length. The **12 mm E-THRU** models receive their independently listed diameter and spacing, without copying a quick-release dimension.

## Existing model audit

Each linked page contains the exact named model. Different generations retain their own values: for example, HB-6600 and HB-6800 have different flange PCDs despite similar model names.

| Existing model                                       | O.L.D. (mm) | Ordinary spoke-hole options | Axle fixing   | Selected manufacturer page                                                                                                         |
| ---------------------------------------------------- | ----------: | --------------------------- | ------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| [HB-9000](../data/components/shimano-hb-9000.json)   |         100 | 24/28/32/36                 | Quick release | [2021, PDF p. 312](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=312) |
| [HB-6800](../data/components/shimano-hb-6800.json)   |         100 | 32/36                       | Quick release | [2021, PDF p. 312](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=312) |
| [HB-RS770](../data/components/shimano-hb-rs770.json) |         100 | 28/32/36                    | 12 mm E-THRU  | [2021, PDF p. 313](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=313) |
| [HB-RS400](../data/components/shimano-hb-rs400.json) |         100 | 28/32/36                    | Quick release | [2021, PDF p. 313](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=313) |
| [HB-RS300](../data/components/shimano-hb-rs300.json) |         100 | 28/32/36                    | Quick release | [2021, PDF p. 313](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=313) |
| [FH-9000](../data/components/shimano-fh-9000.json)   |         130 | 24/28/32/36                 | Quick release | [2021, PDF p. 314](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=314) |
| [FH-6800](../data/components/shimano-fh-6800.json)   |         130 | 32/36                       | Quick release | [2021, PDF p. 314](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=314) |
| [FH-RS770](../data/components/shimano-fh-rs770.json) |         142 | 28/32/36                    | 12 mm E-THRU  | [2021, PDF p. 314](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=314) |
| [FH-RS400](../data/components/shimano-fh-rs400.json) |         130 | 28/32/36                    | Quick release | [2021, PDF p. 314](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=314) |
| [FH-RS300](../data/components/shimano-fh-rs300.json) |         130 | 28/32/36                    | Quick release | [2021, PDF p. 315](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=315) |
| [FH-7850](../data/components/shimano-fh-7850.json)   |         130 | 24/28/32/36                 | Quick release | [2008, PDF p. 124](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=124)                           |
| [FH-6600](../data/components/shimano-fh-6600.json)   |         130 | 24/28/32/36                 | Quick release | [2008, PDF p. 124](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=124)                           |
| [FH-5600](../data/components/shimano-fh-5600.json)   |         130 | 32/36                       | Quick release | [2008, PDF p. 124](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=124)                           |
| [FH-4500](../data/components/shimano-fh-4500.json)   |         130 | 32/36                       | Quick release | [2008, PDF p. 124](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=124)                           |
| [FH-3300](../data/components/shimano-fh-3300.json)   |         130 | 32/36                       | Quick release | [2008, PDF p. 124](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=124)                           |
| [HB-7800](../data/components/shimano-hb-7800.json)   |         100 | 24/28/32/36                 | Quick release | [2008, PDF p. 126](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=126)                           |
| [HB-6600](../data/components/shimano-hb-6600.json)   |         100 | 24/28/32/36                 | Quick release | [2008, PDF p. 126](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=126)                           |
| [HB-5600](../data/components/shimano-hb-5600.json)   |         100 | 32/36                       | Quick release | [2008, PDF p. 127](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=127)                           |
| [HB-4500](../data/components/shimano-hb-4500.json)   |         100 | 32/36                       | Quick release | [2008, PDF p. 127](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=127)                           |
| [HB-3300](../data/components/shimano-hb-3300.json)   |         100 | 32/36                       | Quick release | [2008, PDF p. 127](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=127)                           |
| [FH-M970](../data/components/shimano-fh-m970.json)   |         135 | 32/36                       | Quick release | [2008, PDF p. 60](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=60)                             |
| [FH-M580](../data/components/shimano-fh-m580.json)   |         135 | 32/36                       | Quick release | [2008, PDF p. 60](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=60)                             |
| [HB-M970](../data/components/shimano-hb-m970.json)   |         100 | 28/32/36                    | Quick release | [2008, PDF p. 67](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=67)                             |
| [HB-M580](../data/components/shimano-hb-m580.json)   |         100 | 32/36                       | Quick release | [2008, PDF p. 67](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=67)                             |

The 219 new values include **22 hub spacings**, **24 ordinary spoke-hole option lists**, **five separate aero-spoke option lists**, **16 axle-fixing descriptions**, **14 hub axle lengths**, **22 skewer-length references**, **12 rear-speed option lists** and their associated flange/rotor details. Existing spacing and axle-fixing facts that already agree with the source are retained without duplicate fields. The complete field counts are reproducible from the record diff; counts refer to populated fields, not the number of individual integers inside a list.

### FH-9000 conditional flange geometry

The [2021 FH-9000 column, PDF/printed page 314](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=314) gives **56.9 mm flange distance / 9.75 mm offset** in its main rows. Its **28H footnote** instead gives **56.5 mm flange distance / 9.95 mm dish**.

The model record therefore retains both option lists and a note pairing the source values. It does not assign either pair as an unconditional dimension, present them as continuous adjustment ranges or imply that any distance can be combined with either offset. The later weight clarification adds its 247 g manufacturer average without selecting a weighed drilling or changing these geometry conditions.

### Ordinary and aero spoke holes

HB-9000's ordinary options are **24/28/32/36H**, with **18/24H** separately listed for aero spokes. The older HB-7800 lists ordinary **24/28/32/36H** and aero **18/24/28/32H**; HB-6600 has an **18H** aero option alongside its ordinary options. FH-7850 lists aero **24/28H**, while FH-6600 lists aero **24H**. These options come from their own table rows/notes; no new model suffix or weight variant is invented.

## Added 105 hubs

The 2021 manual explicitly labels these columns **SHIMANO 105**, establishing membership in the existing R7000 family independently of inferred compatibility. The original manufacturer model codes identify the rim- and disc-brake assemblies.

| Added model                                          | Type         | Brake reference        | O.L.D. (mm) | Axle fixing   | Spoke-hole options | Manufacturer page                                                                                                                  |
| ---------------------------------------------------- | ------------ | ---------------------- | ----------: | ------------- | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| [HB-R7000](../data/components/shimano-hb-r7000.json) | Front hub    | Rim brake              |         100 | Quick release | 32/36H             | [2021, PDF p. 312](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=312) |
| [HB-R7070](../data/components/shimano-hb-r7070.json) | Front hub    | Center Lock disc brake |         100 | 12 mm E-THRU  | 32/36H             | [2021, PDF p. 312](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=312) |
| [FH-R7000](../data/components/shimano-fh-r7000.json) | Rear freehub | Rim brake              |         130 | Quick release | 32/36H             | [2021, PDF p. 314](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=314) |
| [FH-R7070](../data/components/shimano-fh-r7070.json) | Rear freehub | Center Lock disc brake |         142 | 12 mm E-THRU  | 32/36H             | [2021, PDF p. 314](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=314) |

The [20 December follow-up](shimano-hub-weight-exclusion-followup.md) fills HB-R7000 at **155 g**, HB-R7070 at **165 g**, FH-R7000 at **368 g** and FH-R7070 at **361 g**, using their exact columns in the 2025–2026 specifications. The accepted manufacturer headings retain axle/lockring exclusions and the rear table's explicit quick-release exclusion. Their spoke-hole options do not establish a weighed drilling; no hardware mass is added or subtracted. Existing independently sourced hub weights remain intact.

HB-R7070 and FH-R7070 have explicit **Center Lock** rotor mounts and **12 mm E-THRU** fixing. FH-R7070's **142 mm** spacing remains distinct from FH-R7000's **130 mm** quick-release reference. FH-R7000 and FH-R7070 both retain the published **10/11-speed** applications and the additional-spacer qualification for ten-speed use.

## Remaining gaps

Other models, track front/rear variants and catalogue editions still need separate review. Mixed track columns are not transferred wholesale to separate front/rear records. New spoke options do not resolve unknown weight configurations. No lacing, cassette or complete bicycle compatibility is inferred solely from these dimensions.

See the [catalogue contract](catalogue.md#required-component-and-groupset-details), [hub weight guidelines](weights-guidelines.md#hubs) and [Shimano 105 coverage notes](shimano-105.md).
