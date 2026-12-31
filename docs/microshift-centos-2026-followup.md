# microSHIFT Centos controls and front-derailleur follow-up — 18 December 2026

This review uses the original [2026 manufacturer catalogue](https://www.microshift.com/wp-content/uploads/2026/11/2026_-Microshift_Catalog_261105.pdf), retrieved on 18 December. It adds five weighted Centos 10 configurations, updates one existing control-pair reference and fills five specification values across two existing front derailleurs. All property names already exist in the catalogue; schemas and application code are unchanged.

## Centos 10 control pairs

**PDF spread 25 / printed page 45** identifies Centos 10 as the Tiagra 4700-compatible road range and lists the following complete sets:

| Model                                                 | Controls       | Right mode       | Left mode                  | Pair weight |
| ----------------------------------------------------- | -------------- | ---------------- | -------------------------- | ----------: |
| [BS-T10B](../data/components/microshift-bs-t10b.json) | Bar end        | Index / Friction | Friction for double/triple |       141 g |
| [SL-T10B](../data/components/microshift-sl-t10b.json) | Flat bar thumb | Index / Friction | Friction for double/triple |       112 g |
| [SL-A10B](../data/components/microshift-sl-a10b.json) | Flat bar thumb | Index            | Friction for double/triple |       111 g |

The plural shifter descriptions explicitly identify both left and right functions and a 2/3×10 configuration under each model code. Following the [shifter weight guidelines](weights-guidelines.md#shifters), their per-model set weights are accepted directly, without doubling. The existing `available_front_speeds` field retains both front configurations rather than selecting one. Cable and housing inclusion remains unspecified.

These **B-suffix** models remain separate from the previously added non-B R10 controls. Their Centos membership comes from the manufacturer's range table; Tiagra compatibility does not create membership in a Shimano groupset. Existing BS-A10B and SL-R860B-2 records remain unchanged.

## Updated SB-R502B pair reference

The same 2026 table lists **SB-R502B-L at 246 g** and **SB-R502B-R at 248 g**, both adjustable-reach, Tiagra 4700-compatible controls for the double-chainring ten-speed configuration. The existing [SB-R502B pair record](../data/components/microshift-sb-r502b.json) now records the calculated total:

```text
246 g left + 248 g right = 494 g per pair
```

Its existing canonical ID, model number, memberships and speed configuration are preserved. The record uses the existing `weight_method`, side-model and side-weight fields required for a manufacturer-side sum. Its older **498 g** figure from the **2016–2017 catalogue** remains in `weight_description`, and the original citations remain intact. The newer dated manufacturer publication supplies the selected weight; no side is doubled and no cable/housing inclusion is assumed.

## CS-G100 cassette configurations

The same page explicitly associates two missing CS-G100 variants with Centos 10:

| Configuration                                              | Sprockets                     | Weight |
| ---------------------------------------------------------- | ----------------------------- | -----: |
| [11–28T](../data/components/microshift-cs-g100-11-28.json) | 11/12/13/14/15/17/19/21/24/28 |  225 g |
| [11–25T](../data/components/microshift-cs-g100-11-25.json) | 11/12/13/14/15/17/19/21/23/25 |  239 g |

Both are ten-speed, chrome-plated cassettes with an alloy spider. The listed weights are retained against their exact rows, including the lighter published 11–28T figure; they are not reordered based on expectations. Lockring inclusion follows the existing cassette convention. No unlisted freehub or lockring-material specification is inferred, and the existing 11–36T record is unchanged.

## Existing front-derailleur dimensions

**PDF spread 14 / printed page 24** explicitly identifies **FD-M462B**, its band mount, 34.9 mm clamp, **34–42T top-chainring range** and **66–69° chainstay angle**. **PDF spread 41 / printed page 78** lists the Marvo LT **FD-M462** as a **band-mounted** model with the same 34–42T range and 14T capacity, and supplies a **48.8 mm chainline**. The matching band mount and range connect that directory row to the exact FD-M462B identified on page 24; none of these values is transferred to the distinct FD-M462D direct-mount assembly.

The [FD-M462B record](../data/components/microshift-fd-m462b.json) gains `maximum_chainring_teeth: 42`, `minimum_large_chainring_teeth: 34`, `chainline_mm: 48.8` and `chainstay_angle_range_degrees: [66, 69]`. Its existing 14T front difference, weight, mount and primary technical document remain unchanged.

The same directory independently identifies **FD-T492B** with a **48.8 mm chainline**. That existing value is filled in the [FD-T492B record](../data/components/microshift-fd-t492b.json), preserving its capacity and chainring-range information. Its unresolved weighed clamp/reducer configuration remains unresolved: this specification citation does not qualify the published weight or settle adapter inclusion.

## Verification

Exact row identities, side weights, cassette sequences and front-derailleur dimensions were checked visually in the original PDF. Validation checks existing property names, preservation of prior sources and unchanged unrelated records. Catalogue/Python checks and generated page/API/search/sitemap checks cover the data; existing CI browser suites cover functionality. No per-model Playwright assertions are added. Deployment remains manual.
