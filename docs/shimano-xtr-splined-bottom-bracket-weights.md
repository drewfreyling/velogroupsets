# Shimano XTR BB-M950 and BB-M952 weights

Reviewed on **23 December 2026** against original manufacturer tables, factory drawings and service instructions. This pass adds two missing weighted models using existing fields and schemas. Every pre-existing data record is unchanged, including the consolidated cranksets.

| Model                                              | Published weight | Reference scope                                                                                 |
| -------------------------------------------------- | ---------------: | ----------------------------------------------------------------------------------------------- |
| [BB-M950](../data/components/shimano-bb-m950.json) |            185 g | Model-average splined bottom-bracket assembly; weighed spindle/shell/spacer variant unspecified |
| [BB-M952](../data/components/shimano-bb-m952.json) |            213 g | Model-average splined bottom-bracket assembly; weighed spindle/shell/spacer variant unspecified |

## Weight and membership evidence

The [Shimano 2000 Trade Sales Support Manual, PDF page 22 / printed page 20](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2000_Shimano_Trade_Sales_Support_Manual.pdf#page=22) explicitly names **BB-M950** and **BB-M952** in the **XTR** bottom-bracket section and prints **185 g** and **213 g** in their own weight cells. The same columns list **112.5/116 mm spindle options** and **68/73 mm shell configurations** without identifying which combination was weighed. The records preserve that limitation and do not assign either model-average figure to a guessed spindle or spacer setup.

The model names, weights and XTR membership come from the exact bottom-bracket columns. Adjacent crankset weights and the XT/LX BB-ES70 family's separate 255 g reference are not transferred or subtracted. Both models join the existing XTR M950-family inventory, which already contains the period FC-M952 cranksets; no groupset dates or crankset identities change.

## Assemblies and interface

The original factory drawings establish the separate manufacturer models and their actual assemblies:

- [BB-M950, EV-1599B](https://si.shimano.com/en/pdfs/ev/BB-M950-1599/EV-BB-M950-1599B.pdf), printed June 1997, identifies both spindle lengths, bearing/adapter parts and shell/front-derailleur-dependent spacer arrangements.
- [BB-M952, EV-1807](https://si.shimano.com/en/pdfs/ev/BB-M952-1807/EV-BB-M952-1807.pdf), printed December 1998, identifies its cartridge assembly, adapters and the corresponding spindle/shell/spacer table.

The [2001 STI technical manual, PDF page 60 / printed page 66](https://na.s-tec.shimano.com/s3_assets/filelibrary/STI/1993-2012_STI/2001_Shimano_STI.pdf#page=60) explicitly labels both **BB-M950 / BB-M952** eight-serration profiles with **5 mm spline engagement**. It contrasts them with BB-ES70/C900's 9 mm engagement. The five-millimetre dimension is stored in the existing `spline_length_mm` field; it is not a spindle length or evidence of compatibility with the longer-spline interface.

These are splined assemblies. The [square-taper requirement](weights-guidelines.md#bottom-brackets) for a known weighed spindle length therefore does not apply. The actual weighed length remains unspecified; the documented options remain separate from the weight reference. No new fields, dimensional conversions or estimated weights are introduced.

## Verification

A baseline audit requires exactly these two new records, byte-for-byte preservation of existing data, already established field names, the exact 185/213 g references, the five-millimetre spline dimension and the sourced XTR membership. Catalogue validation, catalogue unit tests and documentation checks cover the change. After committing, generated pages, search entries, static API output, group membership and Git-derived sitemap dates are checked. Browser tests retain their functionality focus.
