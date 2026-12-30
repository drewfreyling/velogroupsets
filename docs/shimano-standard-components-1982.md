# Shimano Standard Components: 1982 brake weights

Reviewed on **29 November 2026** from the original [Shimano Bicycle System Components, April 1982 catalogue](https://drive.google.com/file/d/17QiI_JPy9NX1NiRCOWtYQDXxmGbQAJ5N/view). This batch adds **16 component records with manufacturer-listed pair weights**, covering eight caliper configurations and eight standalone brake-lever models. No weights are doubled, divided or calculated.

## Manufacturer grouping and dates

The system chart on **PDF pages 142–143 / printed pages 139–140** explicitly groups these exact models under **Standard Components**. The new [Standard components — 1982 catalogue record](../data/groupsets/shimano-standard-components-1982.json) preserves that manufacturer-defined selection for navigation. It is a catalogue grouping, not a claim that Shimano sold a complete groupset with that name or that all its options belong to one particular build. The category is road, including the documented touring-style rim-brake options. The 1982 start year records availability in this edition, not a claimed first launch.

The caliper product pages explicitly use the **Tourney** name. The generic lever page does not give every lever that branding, so the lever records retain their actual product descriptions. Neither the calipers nor the levers are assigned to the much later Tourney A070 range. The Standard Components inventory remains incomplete.

## Front/rear caliper pairs

The tables explicitly state **Weight (Pair)**. Each reference describes the complete factory front/rear pair, including the pads and mounting bolts shown in the corresponding exploded assembly. Cable/hanger inclusion is not separately specified. Distinct reach configurations have separate stable IDs, but retain the actual manufacturer model number as link text.

| Model                                                     | Manufacturer type | Reach    | Pair weight | PDF / printed page |
| --------------------------------------------------------- | ----------------- | -------- | ----------- | ------------------ |
| [BR-TS30](../data/components/shimano-br-ts30.json)        | CS-S72            | 54–72 mm | 309 g       | 114 / 111          |
| [BR-TS40](../data/components/shimano-br-ts40-cs-s72.json) | CS-S72            | 54–72 mm | 301 g       | 114 / 111          |
| [BR-TS40](../data/components/shimano-br-ts40-cs-s79.json) | CS-S79            | 61–79 mm | 311 g       | 114 / 111          |
| [BR-TS40](../data/components/shimano-br-ts40-cs-s88.json) | CS-S88            | 70–88 mm | 325 g       | 114 / 111          |
| [BR-TC30](../data/components/shimano-br-tc30-cc-l62.json) | CC-L62            | 47–62 mm | 378 g       | 115 / 112          |
| [BR-TC30](../data/components/shimano-br-tc30-cc-l75.json) | CC-L75            | 57–75 mm | 392 g       | 115 / 112          |
| [BR-TC10](../data/components/shimano-br-tc10-cc-62.json)  | CC-62             | 47–62 mm | 360 g       | 115 / 112          |
| [BR-TC10](../data/components/shimano-br-tc10-cc-75.json)  | CC-75             | 57–75 mm | 370 g       | 115 / 112          |

BR-TS30 and BR-TS40 use the manufacturer's Synpul description. BR-TS30 and BR-TC30 explicitly identify quick release. The separate BR-TS60 / BR-TS10 block gives one shared 303 g figure for versions with and without quick release; this batch does not assign that figure to either model without resolving the weighed version. They are also absent from the selected Standard Components chart list.

## Left/right brake-lever pairs

All eight figures are explicitly **per pair** on **PDF page 116 / printed page 113**. Cable/housing inclusion is unspecified. Listed clamp options are retained as available options where the manufacturer does not identify the weighed clamp variant; they are not presented as additional measurements.

| Model                                              | Pair weight | Reference configuration                                                                |
| -------------------------------------------------- | ----------- | -------------------------------------------------------------------------------------- |
| [BL-D800](../data/components/shimano-bl-d800.json) | 464 g       | Dual Extension Lever 80, without bracket covers; 22.2 / 23.8 mm clamp options          |
| [BL-D805](../data/components/shimano-bl-d805.json) | 484 g       | Dual Extension Lever 80, with bracket covers; 22.2 / 23.8 mm clamp options             |
| [BL-D500](../data/components/shimano-bl-d500.json) | 274 g       | Dual Extension Lever pair; 22.2 / 23.8 mm clamp options                                |
| [BL-HD30](../data/components/shimano-bl-hd30.json) | 100 g       | Hooded lever pair; 22.2 / 23.8 mm clamp options; cover inclusion not separately stated |
| [BL-HD85](../data/components/shimano-bl-hd85.json) | 240 g       | Hooded lever pair with bracket covers; 22.2 / 23.8 mm clamp options                    |
| [BL-PL10](../data/components/shimano-bl-pl10.json) | 92 g        | Popular Lever pair, 22.2 mm clamps                                                     |
| [BL-LF10](../data/components/shimano-bl-lf10.json) | 200 g       | Shimano-LF steel lever pair, 22.2 mm clamps                                            |
| [BL-LM10](../data/components/shimano-bl-lm10.json) | 128 g       | Soft LM lever pair, 22.2 mm clamps; separate grips excluded                            |

BL-LM10's grips are independently listed at 124 g per pair. The catalogue's direct **128 g lever-pair** value is used; the grip figure is neither added nor subtracted.

## Sources and remaining work

Each record cites its product page and the exact-model system chart. `technical_document` is explicitly null because this import does not establish a matching manufacturer-hosted technical-document URL. The original scan supplies the assembly, membership and weight evidence under the project's [optional-link policy](catalogue.md#components-without-technical-document-links). No scan bytes are committed.

Other general components, FF/Positron systems, internal-gear/coaster assemblies and BMX remain separate review work. This batch does not relabel them to fill the new grouping. See the [whole 1982 catalogue review](shimano-1982.md) and [weight guidelines](weights-guidelines.md).
