# SRAM Eagle cassette revision weights

Reviewed on **29 November 2026**. Three previously missing revision-specific cassettes gain manufacturer-listed weights. The evidence is SRAM's exact-model service specification, rather than a retailer weight or a figure transferred from another revision. Existing component records remain unchanged.

| Component                                                   | Reference configuration         | Weight | Manufacturer source                                                                    |
| ----------------------------------------------------------- | ------------------------------- | -----: | -------------------------------------------------------------------------------------- |
| [CS-XG-1299-A1](../data/components/sram-cs-xg-1299-a1.json) | Twelve-speed, 10–50T, gold, XD  |  357 g | [SRAM A1 service specifications](https://www.sram.com/en/service/models/cs-xg-1299-a1) |
| [CS-XG-1295-A1](../data/components/sram-cs-xg-1295-a1.json) | Twelve-speed, 10–50T, black, XD |  357 g | [SRAM A1 service specifications](https://www.sram.com/en/service/models/cs-xg-1295-a1) |
| [CS-XG-1295-B1](../data/components/sram-cs-xg-1295-b1.json) | Twelve-speed, 10–52T, black, XD |  350 g | [SRAM B1 service specifications](https://www.sram.com/en/service/models/cs-xg-1295-b1) |

## Identity, gearing and range placement

Each service page explicitly pairs its model ID with one tooth range, finish and numerical **Weight (g)** value. The 10–50T references use **10, 12, 14, 16, 18, 21, 24, 28, 32, 36, 42, 50** teeth. The B1 reference ends in **52T**, with the preceding eleven sprockets unchanged. These are published sequences, not reconstructed progressions. All three specify the XD driver interface and Eagle chain technology.

Range placement uses SRAM's [XX1 Eagle XG-1299 family listing](https://www.sram.com/en/sram/mountain/series/xx1-eagle) and [X01 Eagle XG-1295 family listing](https://www.sram.com/en/sram/mountain/series/x01-eagle), with the exact earlier A1 identities established separately by their manufacturer service pages. The current family listings show later revisions; they are not cited as weight evidence for A1. The X01 listing explicitly names B1 alongside both mechanical and AXS derailleurs, supporting its shared membership. No AXS membership is added for the older A1 records on compatibility evidence alone. Existing groupset start years remain unchanged; inventories include documented component revisions rather than claiming every revision existed at launch.

## Revision boundaries and remaining gaps

The existing **CS-XG-1299-A3** and **CS-XG-1295-A3** records retain their identities, documents and unknown weights. Their reviewed service pages omit a numerical mass, so the A1 figures do not fill those gaps. Likewise, B1's 350 g applies to its explicitly listed **10–52T** configuration, not an unspecified XG-1295 or a 10–50T cassette. Separate records preserve these manufacturer model IDs without treating finish or revision changes as aliases.

Lockring inclusion follows the owner's [cassette weight convention](weights-guidelines.md#cassettes). No lockring mass is added, deducted or separately verified. These are manufacturer-listed reference weights, not contributor measurements or promises that every physical sample has exactly that mass.
