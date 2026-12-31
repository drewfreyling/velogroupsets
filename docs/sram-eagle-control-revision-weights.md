# SRAM Eagle derailleur and trigger-shifter revision weights

Reviewed on **29 November 2026** against SRAM's exact-model service specifications and original **2020 Spare Parts Catalog, Rev J**. Six previously missing mechanical Eagle component revisions gain manufacturer-listed weights and join the existing XX1, X01 and GX Eagle inventories.

| Component                                             | Reference configuration                                                           | Weight | Manufacturer weight source                                                 |
| ----------------------------------------------------- | --------------------------------------------------------------------------------- | -----: | -------------------------------------------------------------------------- |
| [RD-XX-1-B1](../data/components/sram-rd-xx-1-b1.json) | XX1 Eagle mechanical 1×12 rear derailleur, 50T maximum largest sprocket           |  264 g | [XX1 B1 specifications](https://www.sram.com/en/service/models/rd-xx-1-b1) |
| [RD-X0-1-B1](../data/components/sram-rd-x0-1-b1.json) | X01 Eagle mechanical 1×12 rear derailleur, 50T maximum largest sprocket           |  276 g | [X01 B1 specifications](https://www.sram.com/en/service/models/rd-x0-1-b1) |
| [RD-GX-1-B1](../data/components/sram-rd-gx-1-b1.json) | GX Eagle mechanical 1×12 rear derailleur, long cage, 50T maximum largest sprocket |  290 g | [GX B1 specifications](https://www.sram.com/en/service/models/rd-gx-1-b1)  |
| [SL-XX-1-B1](../data/components/sram-sl-xx-1-b1.json) | One XX1 Eagle right-hand 1×12 trigger shifter                                     |  122 g | [XX1 B1 specifications](https://www.sram.com/en/service/models/sl-xx-1-b1) |
| [SL-X0-1-B1](../data/components/sram-sl-x0-1-b1.json) | One X01 Eagle right-hand 1×12 trigger shifter                                     |  143 g | [X01 B1 specifications](https://www.sram.com/en/service/models/sl-x0-1-b1) |
| [SL-GX-1-A1](../data/components/sram-sl-gx-1-a1.json) | One GX Eagle right-hand 1×12 trigger shifter                                      |  122 g | [GX A1 specifications](https://www.sram.com/en/service/models/sl-gx-1-a1)  |

## Identities and memberships

The [2020 spare-parts catalogue](https://www.sram.com/globalassets/document-hierarchy/spare-parts/spare-parts-catalog-archive/2020-sram-spare-parts-catalog.pdf) explicitly names the XX1/X01 B1 derailleur revisions on PDF/printed page **47**, and GX B1 on **48**. The trigger-shifter pages **67, 68 and 69** explicitly name the selected XX1, X01 and GX revisions, respectively; their replacement-part descriptions identify the right-hand controls. These listings establish range membership and handedness separately from the numerical weight evidence on the service pages.

Each new record retains the actual manufacturer model ID. The existing later B2 derailleurs and XX1/X01 B2 controls retain their separate records and unknown weights. No existing component is renamed or treated as an alias. Existing groupset start years remain unchanged; inventories include documented revisions without claiming all were available at launch. See also the [Eagle cassette revision review](sram-eagle-cassette-revision-weights.md).

## Reference limits

The B1 derailleur service pages specify **50T maximum** and **50T RD Minimum (Cassette)**. The latter means the smallest supported **largest** cassette sprocket, stored as `minimum_largest_sprocket_teeth`; it is not a 50T smallest sprocket. Total capacity, smallest-sprocket limits and front-chainring difference remain null because the pages do not publish them. The XX1 and X01 cage fields are also unspecified; only GX is explicitly labelled Long. No capacity or cage length is inferred from the cassette or another revision.

Derailleur weights describe complete mechanical assemblies. SRAM does not tie colour options to separate weights, so no weighed finish is invented. The trigger-shifter figures follow the [single right-hand 1× control exception](weights-guidelines.md#shifters): each is one control, with `weight_basis: "Single"`, `control_side: "Right"`, one front speed and twelve rear speeds. They are not doubled or presented as pairs.

The shifter pages list a **2200 mm cable** and clamp/no-clamp versions, but do not state whether the published weight includes either item. Each description preserves this limitation. No clamp or cable inclusion claim, hardware subtraction or cross-revision weight transfer is made. These are manufacturer-listed figures, not contributor measurements.
