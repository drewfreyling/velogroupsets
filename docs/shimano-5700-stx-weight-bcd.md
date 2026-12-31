# Shimano 105 caliper weight and STX crank mounting

Reviewed on **30 November 2026**. This follow-up fills one caliper-pair weight, two numerical BCD references and one explicitly documented integrated crank mounting description. Existing identities, memberships and primary technical-document links are preserved.

## BR-5700 caliper pair

[BR-5700](../data/components/shimano-br-5700.json) now records **358 g for the complete front/rear pair**, including standard R55C3 cartridge brake shoes and mounting bolts. The [2013–2014 manufacturer specification handbook, version 1.8 / 25 October 2013, PDF page 89 / printed page 86](https://productinfo.shimano.com/pdfs/product/archive/2013-2014_Specifications_v018_en.pdf#page=89) explicitly prints **358g/pair** in the BR-5700-S/L column and identifies its standard shoes and pivot-nut options. The original table was visually inspected. The weighed finish and nut length are not selected by the source and remain unspecified.

The previously cited 2010–2011 table had no weight row. This later source fills that gap without calculating a total from individual calipers. It does not supply separate front and rear weights. BR-5710 direct-mount models in adjacent columns retain their separate identities and references.

## STX and STX-RC BCDs

| Existing record                                        | Outer/middle BCD | Inner BCD | Exact manufacturer drawing                                                                                            |
| ------------------------------------------------------ | ---------------: | --------: | --------------------------------------------------------------------------------------------------------------------- |
| [FC-MC34-B](../data/components/shimano-fc-mc34-b.json) |            94 mm |     58 mm | [EV-FC-MC34-B-1616, June 1996, page 1](https://si.shimano.com/en/pdfs/ev/FC-MC34-B-1616/EV-FC-MC34-B-1616.pdf#page=1) |
| [FC-MC36-S](../data/components/shimano-fc-mc36-s.json) |            94 mm |     58 mm | [EV-FC-MC36-S-1615, June 1996, page 1](https://si.shimano.com/en/pdfs/ev/FC-MC36-S-1615/EV-FC-MC36-S-1615.pdf#page=1) |

Both original drawings were downloaded from Shimano and visually inspected. Each names the actual suffixed model, illustrates its chain-guard option and explicitly gives both mounting circles. The values use `bolt_circle_diameters_mm: [94, 58]`; they are simultaneous ring-mounting dimensions, not alternative spider options. Existing crank weights remain unknown because the drawings do not establish compliant weighed configurations. Matching BCDs do not establish interchangeability.

## Alivio FC-MC10 integrated mounting

[SI-F110B, May 1993, page 1](https://si.shimano.com/en/pdfs/si/F110B/SI-F110B-000-00-ENG.pdf#page=1) explicitly labels the [FC-MC10](../data/components/shimano-fc-mc10.json) mounting **Integrated** in its front-chainwheel table. The record therefore uses `chainring_mount: "Integrated"`, without a guessed numerical BCD or a more specific fastening claim. Its existing 843 g crankset-only reference is unchanged.

The scanned table was visually checked: the numerical dimension cell belongs to the neighbouring FC-MC31, FC-MC30 and FC-MC11 columns, not FC-MC10. The FC-MC10 column must not inherit those dimensions.

The [6 December STX-RC weight follow-up](shimano-stx-rc-crank-weights.md) subsequently qualifies the 170 mm 42/32/22T FC-MC36-S reference at 759 g by reviewing its complete dealer-table and separate bottom-bracket sections alongside this exact assembly drawing.
