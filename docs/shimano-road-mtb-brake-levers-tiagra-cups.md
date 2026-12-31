# Shimano road hub, brake levers and Tiagra cups

Reviewed on **24 December 2026** using original manufacturer specification tables, line-ups and factory service documents. This pass fills **46 missing specifications on seven existing models** and adds the missing **SM-FC4500** cup unit with seven specifications. Existing field names and schemas are unchanged.

| Model                                                  | Added information                                                             | Weight after review           |
| ------------------------------------------------------ | ----------------------------------------------------------------------------- | ----------------------------- |
| [FH-7850](../data/components/shimano-fh-7850.json)     | 12 material, sealing, bearing-finish, engagement and centre-to-flange entries | Existing 267 g without skewer |
| [BL-R600](../data/components/shimano-bl-r600.json)     | 4 SUPER SLR, material and reach-adjustment entries                            | Existing 260 g pair           |
| [BL-R400](../data/components/shimano-bl-r400.json)     | 5 SUPER SLR, material, reach-adjustment and handlebar-clamp entries           | Existing 258 g pair           |
| [BL-R440](../data/components/shimano-bl-r440.json)     | 7 material, lever-length, adjustment and brake-compatibility entries          | Existing 175 g pair           |
| [BL-M510](../data/components/shimano-bl-m510.json)     | 6 two-finger, material and control entries                                    | Existing 170 g pair           |
| [BL-M570](../data/components/shimano-bl-m570.json)     | 6 1.5-finger, material and control entries                                    | Existing 188 g pair           |
| [BL-M525](../data/components/shimano-bl-m525.json)     | 6 1.5-finger, material and hydraulic-control entries                          | Existing 246 g pair           |
| [SM-FC4500](../data/components/shimano-sm-fc4500.json) | New shared Tiagra 4500 / Sora 3400 HOLLOWTECH II cup unit, 7 specifications   | Not yet sourced               |

## FH-7850 construction and flange geometry

The already-cited [2008 specification handbook, PDF/printed p. 124, dated 12 February 2007](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=124) supplies the exact FH-7850 column: aluminum axle, shell and QR lever; titanium freehub body; anodized shell; labyrinth/contact sealing; and CBN cone/cup races with the manufacturer's superfinishing note. The existing `engagement_reference` field preserves its “Quick engagement” wording without inventing an engagement count or angle.

The [2008 Trade Support Manual, PDF/printed p. 204](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=204) explicitly gives **36.9 mm left** and **21.1 mm right** centre-to-flange distances. These match the already-recorded 58.0 mm total flange distance and 7.9 mm dish. Existing regular/aero spoke options remain distinct; no drilling is assigned to the weight reference.

## Standalone road levers

The [2008 handbook's BL-R600 column, PDF/printed p. 109](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=109), and [BL-R400 column, p. 110](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=110), identify aluminum levers/brackets, SUPER SLR and no reach adjustment. BL-R400 also gains its documented **23.8–24.2 mm handlebar clamp range**, matching the established field already used for BL-R600. These actual handlebar-clamp ranges are distinct from the retired front-derailleur clamp-option inventories. Spacer/screw reach adjustment on adjacent STI controls is not transferred to these standalone levers.

The [2005 handbook, PDF/printed p. 111, dated 1 March 2004](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=111), gives BL-R440 aluminum lever/bracket construction, adjustable reach and caliper/cantilever/roller compatibility. Its existing [EV-2000 factory drawing](https://si.shimano.com/en/pdfs/ev/BL-R440-2000/EV-BL-R440-2000.pdf) explicitly labels **2.5-Finger**, a cable-adjusting bolt/nut and a reach-adjusting screw/spring. The neighbouring ST-R220/ST-R224 V-brake note does not apply to BL-R440.

## LX and Deore controls

The [2005 handbook, PDF/printed p. 32](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=32), separately identifies **BL-M570** and **BL-M525**. Both use **1.5-finger aluminum levers and aluminum brackets** with reach adjustment. BL-M570 has Servo Wave and a mechanical cable adjuster; hydraulic BL-M525 has neither feature in this table. These controls are recorded independently of their existing mechanical/hydraulic classifications and earlier pair weights.

The [next page, PDF/printed p. 33](https://productinfo.shimano.com/pdfs/product/archive/2005_SPECIFICATION.pdf#page=33), lists BL-M510-L and BL-M510-S as black/silver variants sharing **two-finger** aluminum levers/brackets, adjustable reach and cable adjustment, without Servo Wave. Only shared specifications are added to the existing BL-M510 record; no weighed colour or separate finish-specific identity is selected.

## SM-FC4500 identity, fitting and membership

The [2008 bottom-bracket table, PDF/printed p. 123](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=123), explicitly names **SM-FC4500** in the Tiagra column. It documents HOLLOWTECH II external cups, **68 mm BC 1.37** and **70 mm M36** options, and FC-4500/4503/4550/R600/R550/R553 references. Paired `assembly_options` retain **68 mm BSA / 1.37 × 24 TPI** and **70 mm Italian / M36 × 24 TPI**, rather than implying arbitrary shell/thread combinations.

The [2008 Tiagra line-up, PDF p. 24 / printed p. 23](https://productinfo.shimano.com/pdfs/product/archive/2008_LINE-UP_CHART.pdf#page=24), independently lists the unit with Tiagra 4500. The [Sora line-up, PDF p. 25 / printed p. 24](https://productinfo.shimano.com/pdfs/product/archive/2008_LINE-UP_CHART.pdf#page=25), explicitly pairs the same unit with FC-3450 and FC-3403, supplying those two additional crank references and its Sora 3400 membership. One canonical component is shared across both groupsets.

Shimano's model index associates [SI-0092A-002](https://si.shimano.com/en/pdfs/si/0092A/SI-0092A-002-ENG.pdf) with SM-FC4500. This October 2010 service sheet covers road two-piece-crank bottom brackets, the paired shell/thread dimensions, inner cover and **TL-FC32 / TL-FC36** adapter installation. Its triple-crank spacer/ring is supplied with the crankset; it does not establish a different weighed cup configuration.

No reviewed reference gives a separate numeric SM-FC4500 cup-unit weight. Its weight remains explicit null with an identifying complete-unit description; no generic cup mass is assumed and no crankset weight is changed.

## Verification boundary

The baseline audit permits the single new SM-FC4500 record, 46 absent specification entries across seven existing records, seven specifications on the new model and eleven appended source citations. Every previous weight, identity, membership, primary link, source entry and specification value is preserved. No field names, schemas or application code change.

Run the changed-file hook, catalogue/schema validation, catalogue unit tests and documentation checks. After committing, verify generated HTML/API/search values, the new Tiagra/Sora inventory links and UTC Git-derived sitemap dates. Existing browser tests remain focused on functionality.
