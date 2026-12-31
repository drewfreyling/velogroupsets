# microSHIFT Centos 11 and Mezzo follow-up — 18 December 2026

This review uses the original [2026 manufacturer catalogue](https://www.microshift.com/wp-content/uploads/2026/11/2026_-Microshift_Catalog_261105.pdf), retrieved on 18 December. It adds nine weighted Centos 11 configurations, updates one existing control-pair reference and fills two FD-M30 dimensions. All property names already exist in the catalogue; no schemas or application code change.

## Complete Centos 11 control pairs

**PDF spread 24 / printed page 43** lists these missing left/right sets under Centos 11:

| Model                                                 | Configuration                                                | Pair weight |
| ----------------------------------------------------- | ------------------------------------------------------------ | ----------: |
| [SL-A11](../data/components/microshift-sl-a11.json)   | Flat-bar thumb controls, 2×11, left friction and right index |       112 g |
| [SL-R761](../data/components/microshift-sl-r761.json) | Xpress Plus flat-bar controls, 2×11, with gear indicators    |       292 g |

The manufacturer's plural set descriptions establish the pair reference, following the [shifter weight guidelines](weights-guidelines.md#shifters). Their per-model weights are accepted directly, without doubling. The manufacturer explicitly identifies two front speeds for these references; no triple configuration is inferred. Cable and housing inclusion remains unspecified. The exact SL-R761 model code is retained, without inventing a suffix.

The same page lists adjustable-reach **SB-R512B-L at 246 g** and **SB-R512B-R at 248 g**. The existing [SB-R512B pair](../data/components/microshift-sb-r512b.json) retains its canonical identity and 2×11 configuration, with a calculated manufacturer-side total:

```text
246 g left + 248 g right = 494 g per pair
```

The existing calculation fields retain both exact side models, their individual weights and the sum method. The **498 g** figure from the older **2016–2017 catalogue** remains in `weight_description`, and its original citations remain intact. The newest dated manufacturer publication supplies the selected weight. No individual side is doubled or substituted from another model.

Existing BS-A11 and SL-R861-2 records remain unchanged. Manufacturer compatibility wording does not create membership in Shimano groupsets.

## Eleven-speed cassette configurations

**PDF spread 24 / printed page 44** explicitly lists these seven missing configurations in the Centos 11 range:

| Model                                                       | Configuration | Sprockets                        | Weight |
| ----------------------------------------------------------- | ------------- | -------------------------------- | -----: |
| [CS-G110](../data/components/microshift-cs-g110-11-32.json) | 11–32T        | 11/12/13/14/15/17/19/21/24/28/32 |  314 g |
| [CS-G110](../data/components/microshift-cs-g110-11-28.json) | 11–28T        | 11/12/13/14/15/16/17/19/21/24/28 |  271 g |
| [CS-G110](../data/components/microshift-cs-g110-11-25.json) | 11–25T        | 11/12/13/14/15/16/17/19/21/23/25 |  264 g |
| [CS-H110](../data/components/microshift-cs-h110-11-34.json) | 11–34T        | 11/12/13/14/15/17/19/21/24/28/34 |  403 g |
| [CS-H110](../data/components/microshift-cs-h110-11-32.json) | 11–32T        | 11/12/13/14/15/17/19/21/24/28/32 |  371 g |
| [CS-H110](../data/components/microshift-cs-h110-11-28.json) | 11–28T        | 11/12/13/14/15/16/17/19/21/24/28 |  311 g |
| [CS-H110](../data/components/microshift-cs-h110-11-25.json) | 11–25T        | 11/12/13/14/15/16/17/19/21/23/25 |  301 g |

All seven have chrome-plated finishes; the CS-G110 rows also identify an alloy spider. Full eleven-sprocket sequences distinguish the weighed references. Lockring inclusion follows the existing cassette convention. No freehub-interface or lockring-material claim is copied from the wider-range CS-G110 models, which remain unchanged.

## FD-M30 dimensions

**PDF spread 15 / printed page 26** explicitly identifies the Mezzo **FD-M30** as a 3×8, 34.9 mm band-mounted, dual-pull front derailleur with **42T maximum chainring** and **66–69° chainstay angle**. These two sourced values fill existing specification properties in the [FD-M30 record](../data/components/microshift-fd-m30.json).

Its **146 g** weight is unchanged: the 2026 table confirms the same figure as the previously cited 2025 catalogue. Its weight note now names both newer editions and retains the older **145 g, 2016–2017** reference. The existing clamp configuration, 20T maximum front difference, chainring configuration, identity and primary technical document remain intact. The chainstay-angle dimension is not a chainline, and no single chainline is inferred.

## Verification

Exact set descriptions, side models, weight rows, cassette finishes/sequences and FD-M30 dimensions were checked visually against the original manufacturer PDF. Checks verify that no new property names or duplicate model/configuration identities are introduced and that prior sources remain intact.

Catalogue/schema validation, Python tests and generated page/API/search/sitemap checks cover the data. Existing CI browser suites cover functionality; no per-model Playwright assertions are added. Deployment remains manual.
