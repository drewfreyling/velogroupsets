# Shimano Tiagra and Sora caliper inventory

Reviewed on **24 December 2026** from original manufacturer line-ups, specification tables, service instructions and factory parts drawings. This pass adds two missing model records and fills eighteen absent specifications on two existing records, using established fields and unchanged schemas.

| Record                                             | Change                                                                   | Weight after review                |
| -------------------------------------------------- | ------------------------------------------------------------------------ | ---------------------------------- |
| [BR-4500](../data/components/shimano-br-4500.json) | New Tiagra 4500 front/rear caliper-pair record, 20 specification entries | Not yet sourced                    |
| [BR-3400](../data/components/shimano-br-3400.json) | New Sora 3400 front/rear caliper-pair record, 21 specification entries   | Not yet sourced                    |
| [BR-3300](../data/components/shimano-br-3300.json) | 12 missing control, material, pad-option and fixing-nut entries          | Existing 348 g pair, unchanged     |
| [BR-4600](../data/components/shimano-br-4600.json) | 6 missing material and titanium-fastener flags                           | Existing unknown weight, unchanged |

## Independently sourced model membership

The [2008 Tiagra line-up, PDF p. 24 / printed p. 23](https://productinfo.shimano.com/pdfs/product/archive/2008_LINE-UP_CHART.pdf#page=24) explicitly lists **BR-4500** for Tiagra 4500. The [next page, PDF p. 25 / printed p. 24](https://productinfo.shimano.com/pdfs/product/archive/2008_LINE-UP_CHART.pdf#page=25) independently lists **BR-3400** for Sora 3400. These existing groupsets gain the documented models without inferring membership from lever compatibility or substituting the non-series BR-R450.

Each model has one canonical record for its front and rear assemblies. The [BR-4500 EV-2589A factory drawing](https://si.shimano.com/en/pdfs/ev/BR-4500-2589/EV-BR-4500-2589A.pdf) and [BR-3400 EV-2749 drawing](https://si.shimano.com/en/pdfs/ev/BR-3400-2749/EV-BR-3400-2749.pdf) name both positions and the standard **R50T2** shoes. No position-specific model suffixes or duplicate component identities are invented.

## Controls, materials and service references

The [2011 table, dated 1 February 2010, PDF/printed p. 91](https://productinfo.shimano.com/pdfs/product/archive/2011_SPECIFICATION.pdf#page=91) supplies the exact BR-4500 column. The [2012 table, dated 1 February 2011, PDF p. 101 / printed p. 100](https://productinfo.shimano.com/pdfs/product/archive/2012_SPECIFICATION.pdf#page=101) supplies BR-3400. Both have **49 mm reach**, R50T2 shoes, shoe-angle adjustment and a caliper QR lever, with no cartridge holder, tyre-guide bumpers, spring-tension adjustment or titanium-fastener flags. Both have aluminum C-arms, Y-arms and gates. Their QR lever materials differ: **zinc for BR-4500**, **resin for BR-3400**.

[BR-4500 SI-8E60C](https://si.shimano.com/en/pdfs/si/8E60C/SI-8E60C-001-ENG.pdf) recommends **ST-4500 / BL-R400** levers; [BR-3400 SI-8E70A](https://si.shimano.com/en/pdfs/si/8E70A/SI-8E70A-002-ENG.pdf) recommends **ST-3400 / BL-R400**. These exact models use existing `recommended_lever_model`. The 2012 table explicitly identifies BR-3400's compatibility as **SUPER SLR**, distinct from the NEW SUPER SLR entry on later Sora models.

Both factory drawings separately identify front fixing nuts of **10.5/12.5/18/27 mm** and a **10.5 mm rear nut**. Existing front-option and rear-length fields preserve that positional distinction. The later tables agree at 27 mm; the [older 2008 table, dated 12 February 2007, PDF/printed p. 116](https://productinfo.shimano.com/pdfs/product/archive/2008_SPECIFICATION.pdf#page=116) instead prints a generic 25 mm entry. `pivot_nut_note` retains that publication difference without assigning a weighed fixing configuration.

## Existing-record follow-up

The exact **BR-3300** column on the 2008 page supplies non-cartridge shoes, no bumpers, a QR lever, no shoe-angle or spring adjustment, aluminum arms/gate, a **steel** QR lever, no titanium cable-fixing bolt, optional **M50T** shoes and **10.5/12.5/18/25 mm** assembly-nut options. Its existing R50T pad reference, pair weight and hardware inclusions remain unchanged; later R50T2 or shoe-angle capabilities are not copied to it.

The exact **BR-4600** column in the [2012 table, PDF p. 100 / printed p. 99](https://productinfo.shimano.com/pdfs/product/archive/2012_SPECIFICATION.pdf#page=100) fills aluminum arm/gate materials, a **zinc** QR lever and the two negative titanium-fastener flags. Existing reach, pads, compatibility and controls remain unchanged.

## Weight boundary and verification

The [2008 Trade Support Manual, PDF/printed p. 203](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2008_Trade_Support_Manual.pdf#page=203) identifies both new models and their factory shoes but leaves their weight cells blank. The owner-approved inference guidance resolves a published number's pair basis; it does not supply an absent numeric mass. Both new weights remain explicit nulls, with complete-pair descriptions and no selected finish or fixing-nut configuration. The adjacent BR-5600 and BR-R550 figures belong to separate models.

A baseline audit permits exactly two new records, 41 specification entries on those records, eighteen previously absent entries on BR-3300/4600 and fourteen source citations. All other data, existing weights, identities, memberships, primary links and source history are preserved. No new field names or schemas are introduced.

Run the changed-file hook, catalogue/schema validation, catalogue unit tests and documentation checks. After committing, verify the new component HTML/API endpoints, explicit null search/API values, groupset inventories and UTC Git-derived sitemap dates. Existing browser tests remain focused on functionality.
