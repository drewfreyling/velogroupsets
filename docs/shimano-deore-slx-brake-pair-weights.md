# Shimano Deore and SLX brake pair weights

Reviewed on **30 December 2026**. Four missing model records gain manufacturer-listed pair weights using existing fields. Earlier catalogue records remain unchanged. Totals become **367 groupsets and 3,238 components**.

| Component                                          | Published reference                                                           | Pair weight | Weight source                                                                                                                                                                         |
| -------------------------------------------------- | ----------------------------------------------------------------------------- | ----------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [BR-M675](../data/components/shimano-br-m675.json) | Front/rear calipers, resin pads and factory fixing bolts                      |       264 g | [2014–2015 handbook v2.0, PDF p. 44 / printed p. 41](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=44)                               |
| [BR-M615](../data/components/shimano-br-m615.json) | Front/rear calipers, resin pads and factory fixing bolts                      |       285 g | [2014–2015 handbook v2.0, PDF p. 44 / printed p. 41](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=44)                               |
| [BR-M665](../data/components/shimano-br-m665.json) | Front/rear calipers, resin pads and fixing bolts, explicitly without adapters |       300 g | [2009 Trade Sales Support Manual, PDF/printed p. 207](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=207) |
| [BL-M665](../data/components/shimano-bl-m665.json) | Complete left/right hydraulic brake-lever pair                                |       262 g | [2009 Trade Sales Support Manual, PDF/printed p. 207](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=207) |

## Configurations and source editions

All three caliper figures explicitly say **F&R**. BL-M665's 262 g sits under **Average Weight (pair)** in the separate hydraulic-lever table; its upper SLX brake-lever row repeats the figure. The selected numbers are printed unchanged. There is no pair-basis inference, doubling, division or complete-system substitution.

The **5 December 2014 v2.0** handbook repeats the BR-M675 **264 g** and BR-M615 **285 g** references in the **25 October 2013 v1.8** handbook: [PDF p. 35 / printed p. 32](https://productinfo.shimano.com/pdfs/product/archive/2013-2014_Specifications_v018_en.pdf#page=35) and [PDF p. 36 / printed p. 33](https://productinfo.shimano.com/pdfs/product/archive/2013-2014_Specifications_v018_en.pdf#page=36). Both BR-M615 logo columns list 285 g; they share one canonical model record.

Known caliper weights include factory pads and fixing hardware under the [complete factory-caliper convention](weights-guidelines.md#brake-calipers), corroborated by matching assembly drawings. The exact weighed pad revisions and bolt lengths remain unspecified. BR-M675's weight row does not select a radiator-fin configuration. BR-M675 and BR-M615 retain an explicitly unknown adapter allowance rather than an unsupported `includes_adapter` value.

BR-M665's row explicitly states **“F&R, resin pad, w/o adapter”** under a **with-fixing-bolts** heading. Its model-specific adapter exclusion is preserved even though a general footnote identifies an International Standard reference. The caliper body is post mount and adapters are separate service parts. Its `includes_adapter: false` comes directly from the weight row, with no hardware deduction. The small F&R and adapter text was confirmed visually in the scan after OCR omitted it.

Levers, hoses and rotors remain separate from the caliper weights. BL-M665 represents complete lever/bracket and master-cylinder assemblies, excluding calipers, hoses and rotors. Available hose lengths do not select a weighed hose; the lever fluid-fill state remains unspecified.

## Identity and membership

The exact factory drawings identify the assemblies and their service parts:

- [BR-M675, EV-3395A](https://si.shimano.com/en/pdfs/ev/BR-M675-F-3395/EV-BR-M675-F-3395A.pdf).
- [BR-M615, EV-3500](https://si.shimano.com/en/pdfs/ev/BR-M615-3500/EV-BR-M615-3500.pdf).
- [BR-M665, EV-2801](https://si.shimano.com/en/pdfs/ev/BR-M665-F-2801/EV-BR-M665-F-2801.pdf).
- [BL-M665, EV-2803A](https://si.shimano.com/en/pdfs/ev/BL-M665-2803/EV-BL-M665-2803A.pdf), including distinct left/right cover assemblies.

The [2013–2014 line-up v1.9, issued 13 December 2013, PDF p. 9 / printed p. 7](https://productinfo.shimano.com/pdfs/product/archive/2013-2014_Line-up_chart_all_v019_en.pdf#page=9) explicitly places BR-M675 in SLX M670. Its [PDF p. 12 / printed p. 10](https://productinfo.shimano.com/pdfs/product/archive/2013-2014_Line-up_chart_all_v019_en.pdf#page=12) places BR-M615 in Deore M610. The 2009 manual's p. 207 names both M665 brake components in the SLX inventory alongside SL-M660. These are inventory references, not memberships inferred from rotor compatibility.

Catalogue validation and generated-output checks cover model uniqueness, weight configurations, source links, the static API, search, comparison, three parent inventories and Git-derived sitemap dates. Existing source lists, primary documents, fields, schemas and weights are preserved.
