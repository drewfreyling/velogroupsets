# SRAM rear-derailleur specification review

Reviewed on **29 November 2026** against SRAM's exact-model product/service pages and original compatibility map. This pass adds or corrects **69 specification values across 36 existing rear derailleurs**. It changes no component identities, groupset memberships or weights. Existing fixed maximum-tooth values were already present, including **52T for RD-XX-1-B2**.

## Cassette limits

SRAM's **Max tooth** is the largest supported cassette sprocket. **RD Minimum (Cassette)** means the minimum size of that largest sprocket, not the smallest sprocket on the cassette. For example, RD-XX-1-B2 supports a 50T or 52T largest sprocket and a 10T smallest sprocket.

Nineteen road/gravel records gain a numeric `minimum_largest_sprocket_teeth` from a single-valued manufacturer field. Existing `minimum_largest_sprocket_variants` text remains available to API clients. Multi-valued limits remain variant descriptions; they are not collapsed to one supposedly universal number.

The following **16 previously unknown smallest-sprocket limits become 10T**:

| Models | Manufacturer evidence |
| --- | --- |
| [RD-XX-1-B2](https://www.sram.com/en/sram/models/rd-xx-1-b2), [RD-X0-1-B2](https://www.sram.com/en/sram/models/rd-x0-1-b2), [RD-GX-1-B2](https://www.sram.com/en/sram/models/rd-gx-1-b2), [RD-GX-1E-A1](https://www.sram.com/en/sram/models/rd-gx-1e-a1) | Exact-model descriptions explicitly support 10–50T and 10–52T cassettes. |
| [RD-NX-1-B1](https://www.sram.com/en/sram/models/rd-nx-1-b1), [RD-SX-1-B1](https://www.sram.com/en/sram/models/rd-sx-1-b1) | Exact-model descriptions explicitly support both 11–50T and 10–50T cassettes. The 11T option does not prohibit a 10T smallest sprocket. |
| [RD-FRC-E-D2](https://www.sram.com/en/sram/models/rd-frc-e-d2) | Exact-model description explicitly supports 10–28T through 10–36T cassettes, in 1x or 2x configurations. The latter corrects the record's former 2x-only description; the specification table itself still says 2x. |
| RD-XX-1E-A1, RD-X0-1E-A1 | [SRAM AXS Components Compatibility Map, GEN.0000000005877 Rev AC, PDF p. 2](https://www.sram.com/globalassets/document-hierarchy/compatibility-map/road/axs-components-compatibility-map.pdf#page=2), Eagle Drivetrain table explicitly names both models and 10–50T / 10–52T cassette ranges. |
| RD-XX-SLE-B1, RD-XX-E-B1, RD-X0-E-B1, RD-GX-E-B1 | The same original map's Eagle Transmission table explicitly names these models with 10–52T T-Type cassettes. It is not evidence for every Transmission model or a 24T DH derailleur. |
| RD-FRC1-E-D1, RD-FRC-E-D1, RD-RED-E-D1 | The same map's Road Flattop table explicitly names these models with 10T-start cassettes. The combined 33T/36T road families keep their variant maximums and null scalar maximum; the 44T XPLR model remains distinct. |

The [Force eTap AXS 36T-max capacity FAQ](https://support.sram.com/hc/en-us/articles/6496373326619-What-is-the-total-drivetrain-tooth-capacity-of-the-Force-eTap-AXS-36t-max-rear-derailleur) explicitly publishes **39T total capacity**. This is applied to the documented 36T-max **RD-FRC-E-D2**. It is not transferred to the combined D1 family, XPLR or an unreviewed generation. No capacity or front chainring difference is inferred by subtracting cassette or chainring teeth.

## Cage variants and actuation

[SRAM's RD-RIV-1-A1 service page](https://www.sram.com/en/service/models/rd-riv-1-a1) fills its missing **Long / Medium / Short** cage options, **28 / 36 / 42T** maximum-sprocket options, **26 / 34 / 40T** minimum-largest-sprocket options and **1x** configuration. These comma-separated options are retained without inventing an association between the independently listed cage and tooth values. Its scalar maximum remains null.

All 14 existing Eagle/Transmission rear-derailleur records gain the manufacturer's chain technology and actuation family from their exact-model tables: **Eagle** versus **T-Type**, with **X-Actuation**, **T-Type Actuation** or **AXS** as appropriate. These labels describe the recorded system; they do not assert cross-family compatibility. A manufacturer cage entry of `n/a` does not establish a cage length and remains unknown.

## Review limits

The review read 41 of the 42 existing SRAM rear-derailleur product/service specification tables. The original RD-RED-A1 page was unavailable; its existing 2010 technical-manual reference is preserved. Several retired product URLs required the corresponding manufacturer service page instead. Every adopted fact has a citation and retrieval date in its component record.

The current RD-RED-C2 product table lists only its 32T WiFLi option, while the existing record also documents the earlier short-cage reference. That narrower current listing does not erase its sourced 28T variant or turn 32T into a universal limit. Unknown capacity, front difference and unsupported minimum-sprocket values remain null, including Eagle 70/90 smallest-sprocket limits where this review did not establish an exact-model cassette range.

The API additions use the existing extensible `specifications` object. Git history supplies modification dates, and the static pages, JSON assets and comparison tool consume the same records. See the [catalogue contract](catalogue.md), [original SRAM review](sram.md) and [modern MTB/gravel source notes](modern-mtb-gravel.md).
