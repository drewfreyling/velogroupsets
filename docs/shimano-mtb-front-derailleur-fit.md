# Shimano MTB front-derailleur fit specifications

Reviewed on 3 December 2026. The original review added 273 specification fields across 34 existing front derailleurs. It filled chainline, frame-spacing, chainstay-angle, top-chainring, cable-routing and adapter details without changing existing weights, weight descriptions, capacities, identities, memberships or primary technical documents. The later [clamp-field removal](front-derailleur-chainlines.md#available-clamp-diameters-removed) retires the available-diameter inventories and availability-only adapter notes; the source history below and actual weighed clamp sizes remain.

## Manufacturer tables reviewed

The current source is Shimano's [2025–2026 specifications v3.5](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf), dated 15 April 2026. Earlier XTR and Deore XT models use the [2017–2018 specifications v2.8](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf), dated 6 February 2018. PDF pages are three greater than printed pages in both publications.

| Edition and PDF / printed page                                                                                     | Existing records enriched               |
| ------------------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| [2025, 33 / 30](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=33) | FD-M9100-D/M and FD-M8100-D/M           |
| [2025, 34 / 31](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=34) | FD-M7100-D/M                            |
| [2025, 35 / 32](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=35) | FD-M785, FD-M786, FD-M786-D and FD-M770 |
| [2025, 37 / 34](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=37) | FD-M6000-D/E                            |
| [2025, 38 / 35](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=38) | FD-M5100-D and FD-M4100-D               |
| [2017, 36 / 33](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=36) | FD-M9000-H/L/D and FD-M9020-H/L         |
| [2017, 37 / 34](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=37) | FD-M9020-D and FD-M9025-H/L/D           |
| [2017, 38 / 35](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=38) | FD-M8000-H/L/D and FD-M8020-H/L         |
| [2017, 39 / 36](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=39) | FD-M8020-D and FD-M8025-H/L/D           |
| [2017, 46 / 43](https://productinfo.shimano.com/pdfs/product/archive/2017-2018_Specifications_v028_en.pdf#page=46) | FD-M6020-D/E                            |

## Chainlines and frame conditions

The twelve-speed FD-M9100, FD-M8100 and FD-M7100 D/M columns explicitly pair **48.8 mm chainline with 142 mm O.L.D.** and **51.8 mm chainline with 148 mm O.L.D.** These remain paired in `chainline_configurations`, alongside `available_chainlines_mm`. Neither figure becomes an unconditional selected chainline, and the lists do not imply arbitrary chainline/frame-spacing combinations.

The 2017 XTR FD-M9000 and Deore XT FD-M8000 triple columns give a 50 mm chainline. Their FD-M9020/FD-M8020 double columns give 48.8 mm. The additional special-crank footnote appears on the **D direct-mount columns**, not the H/L clamp columns: it permits a special crankset with a chainline 3 mm outboard. The same qualification applies to FD-M9025-D and FD-M8025-D. It is preserved in `chainline_note` only on the relevant records; no new numeric chainline is calculated from that footnote.

FD-M785, FD-M786 and FD-M786-D retain the directly listed 48.8 mm chainline; FD-M770 and FD-M6000-D/E use 50 mm. FD-M5100-D and FD-M4100-D list 48.8/51.8 mm options without an O.L.D. pairing in their own columns; they do not inherit the twelve-speed table's frame-spacing conditions.

The 2017 FD-M6020-D/E entries explicitly print **48.8/51.8 mm** with the special-outboard-crank footnote. Both numeric options and that qualification are retained. These remain distinct from the later FD-M6025 codes, even where a later table prints similar limits.

## Chainring and chainstay specifications

All 34 reviewed columns specify a **66–69° chainstay-angle range**, recorded as `chainstay_angle_range_degrees`.

| Models / configurations                                     | Manufacturer top-chainring entry |
| ----------------------------------------------------------- | -------------------------------- |
| FD-M9100 D/M                                                | 38T                              |
| FD-M8100 D/M, FD-M7100 D/M                                  | 36–38T                           |
| FD-M9000 H/L/D, FD-M8000 H/L/D                              | 40T                              |
| FD-M9020, FD-M9025, FD-M8020 and FD-M8025 reviewed variants | 34–38T                           |
| FD-M785, FD-M786, FD-M786-D                                 | 38–44T                           |
| FD-M770                                                     | 44T or 48T                       |
| FD-M6000 D/E                                                | 40–42T                           |
| FD-M5100-D, FD-M4100-D                                      | 36T                              |
| FD-M6020 D/E                                                | 34–38T                           |

The upper supported figure is recorded as `maximum_chainring_teeth`. At the owner’s request on 4 December 2026, the duplicate `top_chainring_range_teeth` field was removed; the printed ranges remain in the manufacturer citations and the historical source table above. No intermediate tooth-count options are invented. Single values and explicitly separate 44T/48T choices retain `largest_chainring_options_teeth`.

The manufacturer's **Applicable Top-Mid tooth difference** is separately retained in `applicable_top_middle_difference_teeth`: 10T for the reviewed FD-M9000/FD-M8000 triples and FD-M6000 D/E, and 12T for FD-M770. This is not substituted for the already sourced maximum front chainring difference or total capacity. Existing capacity values remain unchanged.

## Cable routing and mounts

Side-swing variants gain their explicitly marked front-pull routing. FD-M785 and FD-M770 list dual-pull. FD-M786 and FD-M786-D list dual-pull and top-pull-exclusive options, preserved as `available_cable_routes` rather than one arbitrary default.

The FD-M9025 and FD-M8025 H/D columns likewise mark both dual-pull and top-pull-exclusive choices. Their L variants are top-swing/down-pull-exclusive models. H/L/D suffixes are not treated as interchangeable cable-routing or geometry configurations.

The FD-M6000-D, FD-M6020-D, FD-M5100-D and FD-M4100-D columns explicitly mark direct mounting, so those existing records gain `mount: "Direct mount"`. FD-M6000-E and FD-M6020-E instead gain `mounting_type: "E-type without bottom-bracket plate"`; they are not relabelled as the table's separate Direct Mount category. Their unknown weights are preserved.

## Clamp adapters and weight references

The reviewed eleven-speed H/L clamps, FD-M785, FD-M786 and FD-M770 list 34.9 mm bands with 31.8 mm M-size and 28.6 mm S-size adapter options. Their existing selected **34.9 mm** weight references remain unchanged.

The twelve-speed M clamps mark 34.9 mm and 31.8 mm with the M-size adapter. Their 28.6 mm row carries a footnote stating that the S-size adapter is available in the **OTC package only**. These are source qualifications, not current catalogue option inventories. Availability-only `clamp_adapter_note` fields were removed at the owner's request. No claim is made that an adapter has zero mass or that another clamp configuration shares the selected weight.

“L size” in the handbook's band-weight heading means the large band reference; it is distinct from a model's `-L` low-clamp suffix. The existing records already identify their weighed clamp sizes, and this review does not reinterpret them.

All sourced weight descriptions and masses are preserved, including the existing direct-mount and clamp references. FD-M6000 D/E, FD-M6020 D/E, FD-M5100-D and FD-M4100-D remain without weights where the reviewed tables leave the cells blank. Facts and masses are not transferred from neighbouring variants, later model codes or E-type columns.
