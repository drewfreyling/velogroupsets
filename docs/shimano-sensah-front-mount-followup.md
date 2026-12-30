# Shimano front-derailleur geometry and SENSAH mounting — 19 December 2026

This review fills **13 specification values across four existing records**, using only existing property names and schemas. All weights remain unknown. Canonical IDs, groupset memberships, front capacities, existing chainring limits and primary technical documents are preserved.

## Shimano exact-model specification tables

The official [FD-R4000-F](https://productinfo.shimano.com/en/product/FD-R4000-F) and [FD-U6030-F](https://productinfo.shimano.com/en/product/FD-U6030-F) tables were retrieved on 19 December. Their embedded data were decoded without executing page scripts; each named attribute was matched to the exact model's values.

| Newly filled specification          | FD-R4000-F                                | FD-U6030-F                                     |
| ----------------------------------- | ----------------------------------------- | ---------------------------------------------- |
| Compatible chain                    | LINKGLIDE, HG 11-speed                    | LINKGLIDE, HG 11-speed                         |
| Chainstay angle                     | 61–66°                                    | 62–66°                                         |
| Cable adjustment                    | Present, affirmative Cable adjust row     | Present, affirmative Cable adjust row          |
| Swing type                          | Down swing, affirmative action row        | Down swing, affirmative action row             |
| Minimum supported largest chainring | 50T, from the explicit 50–52T range       | Existing discrete 46T/50T options retained     |
| Cable route                         | Not inferred from an absent top-pull mark | Down pull, affirmative Down-pull exclusive row |

These fill the existing `compatible_chain`, `chainstay_angle_range_degrees`, `cable_adjuster`, `swing_type`, `minimum_large_chainring_teeth` and `cable_route` properties where supported. The chainstay angle is not a chainline dimension, and down-swing action does not establish cable routing. An absent or negative top-pull entry is not used to invent a bottom route for FD-R4000-F.

FD-R4000-F retains its 52T maximum and 43.5 mm chainline. FD-U6030-F retains its **discrete 46T and 50T** largest-chainring options, 50T maximum and 47 mm chainline; no intermediate ring sizes are asserted. Both retain their existing **16T maximum front-chainring differences**. Neither a chainring range nor a chain compatibility label is converted into a capacity or groupset membership.

Both average-weight rows contain a dash. The undated current pages do not qualify a weight, and their retrieval dates are not represented as publication dates.

## SENSAH IGNITE mount identified

The original [IGNITE 2X9S FD page](https://web.archive.org/web/20240612151255/https://www.sensahsmart.com/productinfo/56988.html), retained from the initial manufacturer-source review, references the asset path `contents/sitefiles2027/10138146/images/14220541.png` on its publisher's image CDN. The matching [manufacturer product photograph on the CDN alias](https://img.wanwang.xin/contents/sitefiles2027/10138146/images/14220541.png) was retrieved successfully on 19 December.

The photograph is visibly marked **IGNITE** and shows the **braze-on mounting assembly**, without a band. This fills the existing [IGNITE 2X9S FD record](../data/components/sensah-ignite-2x9s-fd.json)'s null `mount` as `"Braze-on"`. The model identity and 2×9 configuration remain sourced from the original product page; they are not guessed from the photograph alone.

No clamp diameter, cable route, weight, chainline or front capacity is inferred from the image. The existing weight and independent front-chainring difference remain null, and the primary technical-document field remains null. A product photograph is a source, not an expanded primary-document archive exception.

## SENSAH SRX control-pair details

The already reviewed [original manufacturer photograph](https://img.wanwang.xin/contents/sitefiles2027/10138146/images/53672997.png), the existing 1×11 reference and its original source descriptions establish the [SRX PRO control pair](../data/components/sensah-srx-pro-11s-sl.json)'s **drop-bar** format and **left brake-only control**. These existing facts are now encoded in `handlebar_type: "Drop bar"` and `left_control: "Brake only"`.

The right shift/brake unit is not turned into two rear shifters, and no front-shifting capability is invented. The record retains `weight_basis: "Pair"`, its one front speed, eleven rear speeds and the unresolved **230 g** manufacturer figure in its existing weight description. Identifying the control functions does not establish the weighed unit count or permit doubling that figure.

## Verification and source boundaries

The IGNITE model mark and mounting assembly, the original SRX pair reference and the Shimano model/attribute mappings were checked against the retained manufacturer material. The SENSAH archive download-index request timed out during this review; no unavailable PDF contents or retailer specifications were substituted.

A Git-baseline comparison verifies thirteen sourced values, existing property names, appended citations and preservation of all prior facts apart from the newly resolved null IGNITE mount. Catalogue/Python validation and generated API/search/page/sitemap checks cover the data and Git-derived dates. Existing CI browser suites cover functionality. No per-model Playwright assertions are added. Deployment remains manual.
