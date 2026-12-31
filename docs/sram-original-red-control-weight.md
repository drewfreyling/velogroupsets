# Original SRAM RED DoubleTap control weight

Reviewed on **26 December 2026**. The existing [SB-RED-A1](../data/components/sram-sb-red-a1.json) record gains its previously unknown **280 g left/right pair weight**, plus the explicitly listed two front speeds. It remains a ten-speed rear control set in the original RED road groupset.

## Manufacturer evidence

The original **SRAM Road Bicycle 2011 Catalogue**, published by Monza Imports, names **DoubleTap Controls** and gives **280 g**, **10 rear / Double FC front**, carbon brake/shift levers and titanium hardware on [viewer page 16, original publication image](https://image.isu.pub/110624023228-b1a1b76f5d0f4628a2ed27836f8c1694/jpg/page_16.jpg). The original page image was downloaded and inspected. The [Issuu viewer](https://issuu.com/monzaimports/docs/sram_road_11/16) returns HTTP 403 here; the directly reviewed publication image is the record's numerical source.

The existing [SRAM 2020 spare-parts catalogue, PDF/printed p. 25](https://www.sram.com/globalassets/document-hierarchy/spare-parts/spare-parts-catalog-archive/2020-sram-spare-parts-catalog.pdf#page=25) explicitly labels this assembly **SB-RED-A1, SRAM RED shifters/levers (2008–2011)**. Its drawing and paired hood/clamp service references were reviewed again. This separates the original assembly from the later SB-RED-B1 and SB-RED-C1 controls.

## Pair basis and limitations

The numerical row is a manufacturer model figure for the combined front/rear control set, rather than an explicit “each” or “per lever” figure. Under the owner's [catalogue-set rule](weights-guidelines.md#shifters), it is accepted as **280 g for the pair**. The figure is not doubled, divided or calculated from side weights. Existing `weight_basis: "Pair"` and `rear_speeds: 10` remain intact; `front_speeds: 2` comes directly from the same table.

The weight row does not identify the weighed hood colour or state cable/housing inclusion. Those details remain unspecified in the description. The published figure is retained unchanged and applies to this original assembly, independently of later RED revisions or hydraulic brake assemblies.

No component, groupset, source history, primary document, alias or schema is removed. Other reviewed unresolved weights remain null when a source supplies no mass, identifies a different model or fails the required configuration rules. Verification covers catalogue/schema checks, catalogue unit tests, documentation links and generated HTML/API/search/comparison output, including Git-derived dates and sitemap `lastmod`.
