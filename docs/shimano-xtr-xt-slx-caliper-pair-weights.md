# Shimano XTR, XT and SLX caliper pair weights

Reviewed on **30 December 2026**. Four missing hydraulic-caliper models gain manufacturer-listed front/rear pair weights. The existing schema is sufficient; all earlier catalogue data is preserved. Totals become **367 groupsets and 3,234 components**.

| Component                                          | Factory pad reference        | Pair weight | Manufacturer weight source                                                                                                                                                    |
| -------------------------------------------------- | ---------------------------- | ----------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [BR-M985](../data/components/shimano-br-m985.json) | Resin, without radiator fins |       190 g | [2013–2014 specifications v1.8, PDF p. 35 / printed p. 32](https://productinfo.shimano.com/pdfs/product/archive/2013-2014_Specifications_v018_en.pdf#page=35)                 |
| [BR-M987](../data/components/shimano-br-m987.json) | Resin, without radiator fins |       186 g | [2013–2014 specifications v1.8, PDF p. 35 / printed p. 32](https://productinfo.shimano.com/pdfs/product/archive/2013-2014_Specifications_v018_en.pdf#page=35)                 |
| [BR-M785](../data/components/shimano-br-m785.json) | Resin, with radiator fins    |       262 g | [2013–2014 specifications v1.8, PDF p. 35 / printed p. 32](https://productinfo.shimano.com/pdfs/product/archive/2013-2014_Specifications_v018_en.pdf#page=35)                 |
| [BR-M666](../data/components/shimano-br-m666.json) | Resin, with radiator fins    |       260 g | [2012 Trade Sales Manual, PDF/printed p. 251](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2012_Shimano_Trade-Sales_Manual.pdf#page=251) |

## Weight configurations and editions

Each selected weight is explicitly labelled **F&R**. The records retain the published pair totals with `weight_basis: "Pair"`, complete factory pads and caliper-fixing bolts under the existing [factory-caliper convention](weights-guidelines.md#brake-calipers). No pair-basis inference, doubling or division is needed. The weighed fixing-bolt lengths and exact pad revisions remain unspecified. All four are hydraulic two-piston post-mount calipers; lever, hose and rotor assemblies are separate.

The weight rows do not identify an adapter allowance. Each record states that limitation in `weight_description` and `adapter_reference`; `includes_adapter` is omitted rather than assigning an unsupported inclusion or exclusion. Optional IS adapters are distinct service parts. No adapter or hardware mass is added or deducted.

The **25 October 2013 v1.8** handbook repeats the BR-M985 and BR-M785 figures published in the 2012 dealer table. BR-M985's separate **220 g** reference is the pair with finned resin pads, a different configuration from the selected **190 g** unfinned reference. Both configurations remain named in its description. The [2014–2015 handbook v2.0, PDF p. 44 / printed p. 41](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=44), dated **5 December 2014**, retains BR-M785 with a blank weight cell; it supplies no replacement mass. BR-M666's original figure is not replaced with a later BR-M675 weight.

## Factory assemblies and membership

The matching factory exploded views establish the caliper bodies, pad alternatives and fixing hardware independently from the weight tables:

- [BR-M985, EV-3075B](https://si.shimano.com/en/pdfs/ev/BR-M985-F-3075/EV-BR-M985-F-3075B.pdf).
- [BR-M987, EV-3614](https://si.shimano.com/en/pdfs/ev/BR-M987-3614/EV-BR-M987-3614.pdf).
- [BR-M785, EV-3161C](https://si.shimano.com/en/pdfs/ev/BR-M785-F-3161/EV-BR-M785-F-3161C.pdf).
- [BR-M666, EV-3201B](https://si.shimano.com/en/pdfs/ev/BR-M666-F-3201/EV-BR-M666-F-3201B.pdf).

The [2013–2014 line-up v1.9, PDF p. 4 / printed p. 2](https://productinfo.shimano.com/pdfs/product/archive/2013-2014_Line-up_chart_all_v019_en.pdf#page=4), issued **13 December 2013**, explicitly lists BR-M985 and BR-M987 in the existing XTR M980 family. Its [PDF p. 7 / printed p. 5](https://productinfo.shimano.com/pdfs/product/archive/2013-2014_Line-up_chart_all_v019_en.pdf#page=7) lists BR-M785 in Deore XT M780. The original 2012 dealer table identifies BR-M666 in the SLX series, matching the existing M660-family inventory. Rotor compatibility is not used to invent memberships.

Each manufacturer model has one canonical record. Existing components and primary documents remain unchanged. Generated-output checks cover the four models in HTML, static API, search and comparison, plus the three parent inventories and Git-derived sitemap dates. Browser tests continue to cover functionality rather than per-model data.
