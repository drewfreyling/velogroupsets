# Period Shimano control weights

Reviewed on 6 December 2026. This pass fills **15 existing unknown weights**, using original Shimano publications and the [catalogue-set rule](weights-guidelines.md). Each record represents the documented complete left/right control set. These are published per-model figures accepted for their sets, not calculated doubles of unlabelled individual levers.

| Model | Pair weight | Weighed reference | Source page |
| --- | ---: | --- | --- |
| [SL-6310](../data/components/shimano-sl-6310.json) | 50 g | Braze-on A | June 1984, PDF 55 / printed 54 |
| [SL-6311](../data/components/shimano-sl-6311.json) | 64 g | Braze-on B | June 1984, PDF 55 / printed 54 |
| [SL-6321](../data/components/shimano-sl-6321.json) | 63 g | Braze-on B, oval E tube | June 1984, PDF 55 / printed 54 |
| [SL-7300](../data/components/shimano-sl-7300.json) | 61 g | Band A | June 1984, PDF 52 / printed 51 |
| [SL-7310](../data/components/shimano-sl-7310.json) | 50 g | Braze-on A | April 1982, PDF 30 / printed 27 |
| [SL-7311](../data/components/shimano-sl-7311.json) | 69 g | Braze-on B | June 1984, PDF 52 / printed 51 |
| [SL-7321](../data/components/shimano-sl-7321.json) | 69 g | Braze-on B, oval E tube | June 1984, PDF 52 / printed 51 |
| [SL-7401-FCAI](../data/components/shimano-sl-7401-fcai.json) | 65 g | Seven-speed, braze-on A, Italian 5 mm fixing | 1991, PDF 21 / printed 18 |
| [SL-7402-FCAI](../data/components/shimano-sl-7402-fcai.json) | 67 g | Eight-speed, braze-on A, Italian 5 mm fixing | 1991, PDF 21 / printed 18 |
| [SL-5000](../data/components/shimano-sl-5000.json) | 70 g | Seven-speed FCAI, braze-on A, Italian 5 mm fixing | 1989 edition, PDF 14 |
| [ST-M071](../data/components/shimano-st-m071.json) | 535 g | Seven-speed combined controls, two-finger brake levers, 22.2 mm clamps | 1991, PDF 59 / printed 56 |
| [SL-AT11](../data/components/shimano-sl-at11.json) | 93 g | Stem clamp | June 1984, PDF 61 / printed 60 |
| [SL-AT21](../data/components/shimano-sl-at21.json) | 85 g | Band mount on down tube | June 1984, PDF 61 / printed 60 |
| [SL-L422-BA](../data/components/shimano-sl-l422-ba.json) | 95 g | Band A on down tube | August 1986, PDF 17 |
| [SL-L422-S](../data/components/shimano-sl-l422-s.json) | 145 g | Stem clamp | August 1986, PDF 17 |

## Original publications

- [April 1982 Shimano catalogue](https://drive.google.com/file/d/17QiI_JPy9NX1NiRCOWtYQDXxmGbQAJ5N/view): exact AX mounting variants and earlier Altus figures.
- [June 1984 Shimano catalogue](https://drive.google.com/file/d/1sLOMGjcPBzkKLw70IicwaOOS7qI4zAAn/view): model-specific AX masses and exploded assemblies naming front and rear levers; Altus set assemblies and band/stem weights.
- [August 1986 Shimano catalogue](https://drive.google.com/file/d/1xB-btuu8aJkkBD1JzsDKX5ki0wtZ1U9_/view): SL-L422 complete controls and separate band/stem masses.
- [1989 Shimano catalogue](https://drive.google.com/file/d/1DjMjm22K9deQRXb2jHrivPKqs0Y_FAYr/view): SL-5000-FCAI reference. This edition has copyright August 1988 and printing code 1088; its archive/retrieval date does not establish publication precedence.
- [1990 Shimano dealer manual, PDF 47](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1990_Dealer_Product_Manual.pdf#page=47): earlier ST-M071 reference.
- [1991 Shimano dealer manual](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1991_Shimano_Bicycle_System_Component_Dealer_Product_Manual.pdf): Dura-Ace and Deore DX weights, with exact model and mounting/lever references.

## Edition differences and remaining limits

The June 1984 shared SL-AT21/SL-AT22 band-mount block gives **85 g**, replacing the April 1982 SL-AT21 band figure of **84 g** under the newest-dated-publication rule. Both values and dates remain in the record. The 1982 **45.8 g** figure is for a different, braze-on configuration and is not used.

SL-7310 keeps its explicit **50 g** April 1982 figure. June 1984 still lists that model but gives no SL-7310 mass; the **61 g** SL-7300 band figure is not transferred to it. The 1991 Dura-Ace figures match the earlier archived 1989 scan already cited by those records. ST-M071's 1991 **535 g** reference matches the earlier 1990 dealer-manual figure.

The generic SL-5000 record now explicitly identifies **SL-5000-FCAI** as its weighed catalogue configuration. Other mount conversions do not inherit that figure. ST-M070, SL-L422-FA, SL-6300, SL-6322, SL-7322 and the generic clamp-mount SL-7400 retain unknown weights: an adjacent mount-specific or lever-specific figure is not evidence for them. SL-AD10's shared AD-series figure remains unresolved for its exact mounting configuration.

Stable IDs, groupset memberships, existing technical documents, previous sources and non-null specifications are preserved. Public modification dates and sitemap `lastmod` continue to derive from Git history.
