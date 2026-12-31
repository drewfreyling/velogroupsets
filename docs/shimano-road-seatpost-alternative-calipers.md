# Shimano road seatpost and alternative calipers

Reviewed on **24 December 2026** using original Shimano catalogues, specification tables and factory service documents. Three missing models gain 50 specification entries; the existing BR-R650 gains seven construction entries and four documented groupset memberships. All fields already exist in the catalogue, and schemas are unchanged.

| Model                                              | Addition                                                                                                                  | Weight                             |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| [SP-R600](../data/components/shimano-sp-r600.json) | Round 27.2 mm × 330 mm seatpost, one-bolt clamp, easy adjustment, anodized aluminum construction                          | **250 g**                          |
| [BR-R560](../data/components/shimano-br-r560.json) | 49 mm short-reach caliper pair, R55C2 cartridge shoes, controls, materials, lever and fixing-nut references               | Not yet sourced                    |
| [BR-R450](../data/components/shimano-br-r450.json) | 57 mm long-reach caliper pair, R50T2 shoes, SUPER SLR compatibility, controls, materials, lever and fixing-nut references | Not yet sourced                    |
| [BR-R650](../data/components/shimano-br-r650.json) | Aluminum holder/arms/gate/QR construction, titanium-fastener flags and earlier road-range memberships                     | Existing unknown weight, unchanged |

## SP-R600 weight and construction

The [2008 Trade Support Manual, PDF/printed p. 204](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=204) explicitly lists **SP-R600 at 250 g**, with **27.2 mm diameter and 330 mm length**. The [2008 specification handbook, PDF/printed p. 135, dated 12 February 2007](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=135) confirms those dimensions, a round aluminum/anodized shaft, one-bolt clamp, easy adjustment and no special Easton tubing. The neighbouring SP-6600 has different dimensions and a separate weight.

The [SP-R600 factory drawing](https://si.shimano.com/en/pdfs/ev/SP-R600-2502/EV-SP-R600-2502.pdf) identifies the upper/lower saddle plates and single fixing-bolt/washer assembly. Matching [SI-49E0A service instructions](https://si.shimano.com/en/pdfs/si/49E0A/SI-49E0A-000-ENG.pdf) provide the manufacturer installation reference. No offset, alternative diameter or unlisted length is inferred.

## Independently documented membership

The 2008 line-up lists SP-R600 and BR-R650 as accessories/options alongside [Dura-Ace 7800, PDF p. 21 / printed p. 20](https://productinfo.shimano.com/pdfs/product/archive/2008_LINE-UP_CHART.pdf#page=21), [Ultegra 6600 and Ultegra SL, PDF p. 22 / printed p. 21](https://productinfo.shimano.com/pdfs/product/archive/2008_LINE-UP_CHART.pdf#page=22), and [105 5600, PDF p. 23 / printed p. 22](https://productinfo.shimano.com/pdfs/product/archive/2008_LINE-UP_CHART.pdf#page=23). The Ultegra page places them in shared accessory/options columns alongside both silver and SL ice-grey versions. BR-R650's existing 105 5800 membership is retained.

The 105 page also explicitly lists **BR-R560** as its short-reach alternative. **BR-R450** is independently listed with [Tiagra 4500, PDF p. 24](https://productinfo.shimano.com/pdfs/product/archive/2008_LINE-UP_CHART.pdf#page=24), [Sora 3400, PDF p. 25](https://productinfo.shimano.com/pdfs/product/archive/2008_LINE-UP_CHART.pdf#page=25), and [Shimano 2200, PDF p. 26](https://productinfo.shimano.com/pdfs/product/archive/2008_LINE-UP_CHART.pdf#page=26). Shared compatibility alone does not establish additional memberships.

## Caliper specifications and publication differences

The [2011 table, PDF/printed p. 90, dated 1 February 2010](https://productinfo.shimano.com/pdfs/product/archive/2011_SPECIFICATION.pdf#page=90) supplies BR-R560's exact 49 mm column: R55C2 cartridge shoes, optional R55C carbon/ceramic-rim shoes, no tyre-guide bumpers, a QR lever and shoe-angle adjustment, with no spring-tension adjustment. Its holder, C-arm, Y-arm and gate are aluminum; the QR lever is zinc. The [matching service instructions](https://si.shimano.com/en/pdfs/si/8EL0A/SI-8EL0A-000-ENG.pdf) recommend **ST-4500 / BL-R400** levers. No general lever-compatibility class is inferred from adjacent model columns.

The [2012 table, PDF p. 101 / printed p. 100, dated 1 February 2011](https://productinfo.shimano.com/pdfs/product/archive/2012_SPECIFICATION.pdf#page=101) supplies BR-R450's exact 57 mm column: R50T2 shoes, SUPER SLR compatibility, a QR lever and shoe-angle adjustment, with no cartridge holder, bumpers or spring-tension adjustment. Its arms/gate are aluminum and its QR lever is resin. [SI-8EV0A](https://si.shimano.com/en/pdfs/si/8EV0A/SI-8EV0A-003-ENG.pdf) recommends **ST-4500 / ST-3400 / ST-2300**. The separate BR-R451 column's “QR Wider Open” note is not transferred to BR-R450.

The same 2012 table supplies seven missing BR-R650 construction fields: aluminum holder, arms, gate and QR lever, plus negative titanium cable-fixing/pivot-bolt flags. These describe that dated construction reference. Existing controls from its later 2017 source remain unchanged, including `tyre_guide_bumpers: false`; the older table's positive bumper flag does not override the later source.

The exact [BR-R560 factory drawing](https://si.shimano.com/en/pdfs/ev/BR-R560-2590/EV-BR-R560-2590A.pdf) and [BR-R450 drawing](https://si.shimano.com/en/pdfs/ev/BR-R450-2736/EV-BR-R450-2736.pdf) distinguish front **10.5/12.5/18/27 mm** fixing nuts from the **10.5 mm rear** nut. Later specification tables agree at 27 mm. BR-R560's [older 2008 generic table, PDF/printed p. 115](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=115) and BR-R450's [2010 generic table, PDF p. 112 / printed p. 126](https://productinfo.shimano.com/pdfs/product/archive/2010_SPECIFICATION.pdf#page=112) instead print 25 mm. Existing `pivot_nut_note` retains each publication difference without selecting a weighed fixing configuration.

## Unknown weights and verification

The [2008 Trade Support Manual, PDF/printed p. 203](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=203) leaves both new caliper weight cells blank. Adjacent BR-5600 **359 g F&R** and BR-R550 **392 g F&R** figures belong to different models. BR-R560 and BR-R450 therefore retain explicit null weights and complete-pair descriptions. Each model has one canonical record covering both positions.

The baseline audit permits exactly three new component records, seven BR-R650 fields, four additional BR-R650 memberships and 25 source citations. Existing weights, primary documents, specifications and source history are preserved. No new field names or schemas are introduced.

Run the changed-file hook, catalogue/schema validation, catalogue unit tests and documentation checks. After committing, verify the generated component HTML/API endpoints, null caliper weights, search entries, groupset inventories and UTC Git-derived sitemap dates. Browser tests continue to test functionality rather than individual catalogue facts.
