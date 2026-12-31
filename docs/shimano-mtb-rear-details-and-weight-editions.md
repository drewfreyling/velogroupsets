# Shimano MTB rear-derailleur details and weight editions

Reviewed on **25 December 2026** from Shimano's original manufacturer tables. This pass fills **56 absent specification entries across eleven existing records** and selects three newer dated manufacturer weights. It uses existing field names and schemas.

## Specification additions

| Existing record                                              | Minimum largest sprocket | Cage-plate material, outer / inner | Pulley bearing entries added | Entries added |
| ------------------------------------------------------------ | ------------------------ | ---------------------------------- | ---------------------------- | ------------- |
| [RD-M9100-GS](../data/components/shimano-rd-m9100-gs.json)   | 45T                      | Carbon / aluminum                  | Sealed, both pulleys         | 5             |
| [RD-M9100-SGS](../data/components/shimano-rd-m9100-sgs.json) | 51T                      | Carbon / aluminum                  | Sealed, both pulleys         | 5             |
| [RD-M9120-SGS](../data/components/shimano-rd-m9120-sgs.json) | 45T                      | Carbon / aluminum                  | Sealed, both pulleys         | 6             |
| [RD-M8100-GS](../data/components/shimano-rd-m8100-gs.json)   | 45T                      | Aluminum / aluminum                | Sealed, both pulleys         | 8             |
| [RD-M8100-SGS](../data/components/shimano-rd-m8100-sgs.json) | 51T                      | Aluminum / aluminum                | Sealed, both pulleys         | 5             |
| [RD-M8120-SGS](../data/components/shimano-rd-m8120-sgs.json) | 45T                      | Aluminum / aluminum                | Sealed, both pulleys         | 6             |
| [RD-M7100-SGS](../data/components/shimano-rd-m7100-sgs.json) | 51T                      | Steel / aluminum                   | Not added: source dashes     | 3             |
| [RD-M7120-SGS](../data/components/shimano-rd-m7120-sgs.json) | 45T                      | Aluminum / steel                   | Not added: source dashes     | 4             |
| [RD-M6100-SGS](../data/components/shimano-rd-m6100-sgs.json) | 51T, already recorded    | Steel / steel                      | Not added: source dashes     | 1             |
| [RD-M5100-SGS](../data/components/shimano-rd-m5100-sgs.json) | 51T, already recorded    | Steel / steel                      | Not added: source dashes     | 3             |
| [RD-M8000-SGS](../data/components/shimano-rd-m8000-sgs.json) | 40T                      | Aluminum / aluminum                | Sealed, both pulleys         | 10            |

The **2025–2026 specification handbook v3.5, dated 15 April 2026**, supplies exact columns on [PDF p. 29 / printed p. 26](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=29) for XTR M9100/M9120 and XT M8100/M8120, and [PDF p. 30 / printed p. 27](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=30) for SLX M7100/M7120, Deore M6100/M5100 and XT M8000.

Nine records gain the table's exact compatible-chain entry: **HG 12-speed** for the reviewed twelve-speed models, and **LINKGLIDE, HG 11-speed** for RD-M8000-SGS. RD-M6100-SGS and RD-M5100-SGS already record their respective chain entries. The **Low sprocket / Min.** row supplies `minimum_largest_sprocket_teeth`; cage length is not used to infer a sprocket limit.

Three records gain missing guide/tension pulley counts: **13T** for RD-M8100-GS and RD-M5100-SGS, **11T** for RD-M8000-SGS. RD-M8100-GS and RD-M8000-SGS also gain the table's affirmative **SHIMANO SHADOW RD+** construction entry, using the existing `derailleur_technology` field. Existing technology entries are not duplicated under another field name.

The three explicit **Front double** columns supply `front_speeds: 2` for RD-M9120-SGS, RD-M8120-SGS and RD-M7120-SGS. RD-M8000-SGS's existing reference selects **3×11-speed**, so its front-speed count is 3. Its maximum largest sprocket stays **40T**; the manufacturer's **42T** and **46T** allowances are conditional on double and single chainsets, respectively.

The **Outer plate** and **Inner plate** rows supply cage materials. SLX's two models have opposite steel/aluminum arrangements and remain distinct. The CFRP/GFRP **Plate body** row is not a cage-plate material. The separately labelled **Bracket / Material** row establishes aluminum only for RD-M8000-SGS in these columns; aluminum in the **Bracket body** row is not copied into other models' `bracket_material`. Separate guide/tension bearing entries are added only for cells that explicitly say **Sealed Bearing**. Dashes do not establish a bearing type or a negative feature flag.

## Newer dated weight figures

| Existing model and configuration                       | Selected 15 April 2026 figure | Older 2021 dealer figure | Manufacturer evidence                                                                                                                                  |
| ------------------------------------------------------ | ----------------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| RD-M8120-SGS, 2×12-speed SGS                           | **287 g**                     | 290 g                    | 2025–2026 PDF p. 29; [2021 PDF p. 239](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=239) |
| RD-M7100-SGS, twelve-speed SGS with pulley-cage bumper | **313 g**                     | 316 g, also with bumper  | 2025–2026 PDF p. 30; [2021 PDF p. 240](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_TRADE_SALES_SUPPORT_MANUAL_U_v04.pdf#page=240) |
| RD-M7120-SGS, 2×12-speed SGS                           | **307 g**                     | 322 g                    | 2025–2026 PDF p. 30; 2021 PDF p. 240                                                                                                                   |

Both publications name the same exact model/cage configurations. The newest dated manufacturer's **Average weight** figure is selected under the [weight-edition rule](weights-guidelines.md), with the older value and publication edition retained in each `weight_description` and its source citation preserved. No difference is treated as a hardware deduction or transferred between GS/SGS or single/double models.

## Preserved data and checks

RD-M8100-GS already cites its exact handbook page; the other ten records gain one exact-column citation each. Primary documents and prior sources are preserved. Existing cage codes, speeds, capacities, largest/smallest sprocket limits, front differences, reference configurations and pulley references remain unchanged. RD-M6100-SGS and RD-M5100-SGS retain unknown weights because the reviewed weight cells are dashes. All other existing weights remain unchanged. No component identities, groupset memberships, field names or schemas are added.

The complete baseline audit permits only the 56 specification additions, three documented weight/description updates and ten source additions. Validation covers the changed-file hook, catalogue/schema checks, catalogue unit tests and documentation links. Generated checks cover HTML/API/search weights and details, comparison rows and identifiers, source links, affected groupset inventories and Git-derived UTC sitemap dates. Browser tests remain focused on functionality.
