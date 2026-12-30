# WHEELTOP and L-TWOO catalogue coverage

Reviewed on **6 December 2026** against original manufacturer publications. Stable manufacturer IDs/slugs remain `wheeltop` and `ltwoo`.

This inventory adds **28 groupsets, 82 component records and 79 qualified weights**. The catalogue now contains **6 manufacturers, 310 groupsets and 2,669 components**. Coverage describes the reviewed editions; it does not claim every historical or current revision is present.

## WHEELTOP

The [official download centre](https://www.wheeltopgroup.com/download) links the [2025 EDS catalogue v1.2.2](https://www.wheeltopgroup.com/Content/upload/pdf/2022689233/WHEELTOP-EDS-Electronic-Wireless-Shifting-System-Catalogue.pdf). The inventory has **3 groupsets, 12 unique components and 10 qualified weights**.

| Range     | Category | Reviewed PDF spreads                                                 | Component memberships |
| --------- | -------- | -------------------------------------------------------------------- | --------------------- |
| EDS TX    | Road     | 31–33: road controls, FD-RA7000-A and GS rear derailleurs            | 6                     |
| EDS GeX   | Gravel   | 39–41: three RX cage variants and hydraulic/cable control sets       | 6                     |
| EDS OX2.0 | MTB      | 47: single right controller, shared RX derailleurs and brake options | 5                     |

The three ST dual-control models use the catalogue's complete left/right set weights: 349 g, 447 g and 438 g. SW-23011-R is a genuine single right-hand 1× control, weighing 67.3 g. Average figures retain the manufacturer's ±5 g tolerance in their descriptions. FD-RA7000-A retains its direct-mount configuration and integrated battery; rear-derailleur descriptions identify their integrated batteries too.

RD-RX6700-GS and RD-RX6701-SGS have one identity each, with both GeX and OX memberships. The short-cage RD-RX6702-SS is listed only for GeX. The specification tables transpose the English “Maximum Cog” and “Minimum Cog” labels: the Chinese rows explicitly identify smallest and largest sprockets. Limits follow those Chinese row labels: 10–36T for TX, and 10–46T / 10–52T / 10–28T for the respective GeX variants. Capacity remains a separate field.

Disc-caliper records remain follow-up work: mount standards and complete pair weights including pads and mounting bolts were not established by the reviewed tables. Standalone BL-MA3000 and BL-MA2000 brake-lever pairs also remain unweighed; individual brake-lever figures are not doubled.

The corporate catalogue is on `wheeltopgroup.com`, while the existing manufacturer website is `wheeltop.com`. Catalogue links are retained as source references; the dedicated technical-document field remains null under the current manufacturer-host validation rule. There is no invented equivalent document URL.

The 2026 general product catalogue returned HTTP 403 during review. The EX family is explicitly an e-bike range and has not been relabelled as MTB to fit the supported categories. Time-trial controls, additional TX/GeX variants and rotors remain follow-up work.

## L-TWOO

The [official 2024–2025 catalogue](https://oss.ltwoo.com/pdf/V1.3_2024-L-TWOO%20-PRODUCT_CATALOG.pdf) supplies dated model identities, component weights and range membership. The inventory has **25 groupsets, 70 unique components and 69 qualified weights**.

| Ranges                 | Category | Reviewed PDF spreads        | Coverage                                                                                             |
| ---------------------- | -------- | --------------------------- | ---------------------------------------------------------------------------------------------------- |
| TX, T9, T7, T5, T3, T2 | MTB      | 4–7 / printed pages 3–10    | Single right-hand 1× controls; distinct rear-derailleur cage and material variants                   |
| AX, A9, A7, A5, A3, A2 | MTB      | 8, 10–12, 14, 16            | Documented 1× controls and matching rear derailleurs                                                 |
| A1                     | MTB      | 17 / printed pages 29–30    | Complete 3×6 control pair, rear and front derailleurs                                                |
| eRX, eR9               | Road     | 19–20 / printed pages 33–36 | Electronic dual controls, front/rear derailleurs and documented range membership                     |
| RX, R9, R7, R5, R3, R2 | Road     | 21–28 / printed pages 37–52 | Hydraulic control pairs, rear derailleurs, direct-mount front derailleurs and sourced configurations |
| eGR, GRT, GR9, GR7     | Gravel   | 29–32 / printed pages 53–60 | Complete left/right control sets, rear derailleurs and documented range membership                   |

Control pair weights add the exact manufacturer-published left and right figures. Each record retains both side models, both weights, the calculation and `weight_method: "Sum of manufacturer side weights"`. For example, eRX ST-R9101 is 225 + 225 = 450 g, and GRT ST-GR7020 is 180 + 255 = 435 g. These are control weights, not complete hydraulic-system weights. A non-shifting left brake control remains part of a gravel dual-control pair.

The A1 FD-V4006-L catalogue entry lists several clamp/spacer diameters without identifying the weighed diameter. Its 135 g figure is retained only as an explanation of the unresolved configuration; the canonical weight is null. Disc calipers remain follow-up work because their mount standards, mounting-bolt inclusion and complete pair weights are not established in the reviewed tables. No kit weight is substituted.

Rear-derailleur sprocket ranges do not establish total chain capacity, so unsourced capacity/front-difference limits remain null. Road front-derailleur records retain the explicitly listed 16T maximum front difference, 56T maximum chainring and chainline. The electronic front derailleurs specify a 43.5–44.5 mm chainline rather than an invented single value.

The manufacturer website now includes later codes and additional ranges, including eR7, eTX, AX13, GRT13 and GR5. They are follow-up work; the 2024 figures have not been transferred to newer revisions. Additional cable controls, multi-chainring MTB options, clamp-mount road front derailleurs, time-trial controls and brake accessories remain incomplete.

## Dates and delivery

Start years are **2025 for the reviewed WHEELTOP ranges** and **2024 for the reviewed L-TWOO ranges**, explicitly representing dated catalogue availability rather than first introduction. Earlier launch dates can be added when supported by a reviewed dated source.

The existing manufacturer pages, groupset filters, search, comparison tool and static API consume the new records. No schema or API version changes are required. Modification dates and sitemap `lastmod` derive from Git history. Website deployment remains manual.

Follow the [catalogue contract](catalogue.md), [weight guidelines](weights-guidelines.md) and [disc-brake modelling rules](disc-brakes.md) when extending these inventories.
