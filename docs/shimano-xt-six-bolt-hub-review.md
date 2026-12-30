# Shimano XT six-bolt hubs and HB-M760 specifications

Reviewed on **23 December 2026** against original manufacturer specification tables, lineup charts and factory drawings. This pass adds two missing hub models and fourteen missing specifications on HB-M760, using existing fields and schemas.

| Model                                                  |           Weight | Scope                                                                                  |
| ------------------------------------------------------ | ---------------: | -------------------------------------------------------------------------------------- |
| [FH-M756-A](../data/components/shimano-fh-m756-a.json) |            426 g | Exact A revision; published axle, quick-release and lockring exclusions preserved      |
| [HB-M756](../data/components/shimano-hb-m756.json)     |  Not yet sourced | Specifications and documented M760/M780 memberships added; skewer exclusion unverified |
| [HB-M760](../data/components/shimano-hb-m760.json)     | 150 g, unchanged | Fourteen missing dimensions, options and construction fields added                     |

## Exact models and weight references

The [2022–2023 Specifications v3.5, dated 16 December 2022, PDF page 91 / printed page 88](https://productinfo.shimano.com/pdfs/product/archive/2022-2023_Specifications_v035_en.pdf#page=91) names **FH-M756-A** and prints **426 g** under **“Average weight (g) (w/o axle, quick release nor lock ring)”**. The catalogue preserves that wording and the exclusions. This qualifies under the [owner-approved hub convention](weights-guidelines.md#hubs), without a hardware deduction or a claim that axle exclusion physically means only a skewer. The weighed drilling and colour are unspecified.

The [FH-M756-A factory drawing](https://si.shimano.com/en/pdfs/ev/FH-M756-A-3295/EV-FH-M756-A-3295.pdf), dated August 2011, identifies its black/silver variants, 135 mm OLD and M10 × 146 mm axle. It also shows the **FH-M756A** body marking, establishing the unhyphenated typography used in the lineup chart. The earlier **FH-M756** is not silently treated as the A revision; its weight is not transferred.

The [front-hub table in the same 2022 publication, PDF page 84 / printed page 81](https://productinfo.shimano.com/pdfs/product/archive/2022-2023_Specifications_v035_en.pdf#page=84) gives **HB-M756** a **239 g** figure under a plain **“Average weight (g)”** heading. It does not state a skewer exclusion. The catalogue therefore keeps `weight_g: null`, explains the unqualified reference and makes no deduction. The [HB-M756 factory drawing](https://si.shimano.com/en/pdfs/ev/HB-M756-2098/EV-HB-M756-2098A.pdf) confirms its separate front-hub identity, 100 mm OLD, 108 mm axle and 133 mm quick release.

## Specifications and memberships

The 2022 tables establish the two six-bolt hubs' flange geometry, sealing, materials and quick-release options. Both main tables mark 32H and 36H and separately note an available 24H specification; all three are availability options, not weighed configurations. The rear hub's 8/9/10-speed and **MTB** 11-speed HG spline M reference does not imply road 11-speed compatibility.

The [2007 Deore XT lineup, PDF page 5](https://productinfo.shimano.com/pdfs/product/archive/2007_LINE-UP_CHART.pdf#page=5) explicitly lists HB-M756 in the M760 family. The [2014–2015 Deore XT 3×10 lineup, PDF page 11 / printed page 9](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Line-up_chart_all_v016_en.pdf#page=11) lists HB-M756 and FH-M756A with M780-family controls/cranks. The front model shares one canonical record across those two documented groupsets; FH-M756-A joins only the documented M780 inventory. Compatibility alone is not used to infer membership.

HB-M760's [2006 specification archive, PDF/printed page 74, table dated 14 March 2005](https://productinfo.shimano.com/pdfs/product/archive/2006_SPECIFICATION.pdf#page=74) supplies its 100 mm OLD, 38 mm spoke-hole PCD, 71.6 mm flange distance, 32/36H options, 133 mm quick release, M10 × 108 mm axle, sealing, construction and black/silver variants. The [HB-M760 factory drawing](https://si.shimano.com/en/pdfs/ev/HB-M760-2263/EV-HB-M760-2263.pdf) independently confirms its axle/quick-release lengths and M10 cone threads. Its existing 150 g without-QR weight, weight description and primary technical document are unchanged.

## Verification

A baseline audit limits the change to these two new records and the fourteen missing HB-M760 specifications with two additional citations. All other catalogue data, identities, schemas, weights and consolidated cranksets are preserved. Catalogue validation, Python tests and documentation checks run before the commit; the committed-history build verifies generated HTML, static API/search data and sitemap dates without adding catalogue assertions to Playwright.
