# Shimano 2021 Original Parts catalogue review

Reviewed on **6 December 2026** from the [manufacturer-hosted 2021 Original Parts catalogue](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/2021_ORIGINAL_PARTS_Catalog.pdf). The cover identifies the 2021 edition and copyright August 2020. Its **49 PDF pages** contain spreads and some single pages, so citations distinguish PDF spread numbers from printed pages. Retrieved PDF files and rendered tables are not committed.

This pass adds **11 weighed cassette configurations**, corrects **one existing cassette weight**, and fills **50 specification fields across 45 existing records**. Four additional existing cassette descriptions retain newly reviewed older weight figures. **50 existing component records change in total.** There are no new groupsets; the catalogue now contains **4 manufacturers, 282 groupsets and 2,549 components**.

## New weighed configurations

Every record identifies its exact sprocket count, full tooth sequence, range and manufacturer product code. Lockring inclusion follows the [cassette convention](weights-guidelines.md#cassettes). Other tooth ranges do not inherit these weights.

| Model      | Gearing         | Weight | Selected dated manufacturer reference      |
| ---------- | --------------- | -----: | ------------------------------------------ |
| CS-M7000   | 11-speed 11–40T |  450 g | 2022–2023 handbook, PDF 77 / printed 74    |
| CS-M7000   | 11-speed 11–42T |  476 g | Same                                       |
| CS-M7000   | 11-speed 11–46T |  482 g | Same                                       |
| CS-M770    | 9-speed 11–32T  |  264 g | Original Parts, PDF spread 32 / printed 60 |
| CS-M770    | 9-speed 11–34T  |  300 g | Same                                       |
| CS-HG81-10 | 10-speed 11–34T |  351 g | Original Parts, PDF spread 31 / printed 59 |
| CS-HG81-10 | 10-speed 11–36T |  369 g | Same                                       |
| CS-7900    | 10-speed 11–28T |  187 g | Original Parts, PDF spread 31 / printed 58 |
| CS-6700    | 10-speed 11–28T |  242 g | 2025–2026 handbook, PDF 174 / printed 171  |
| CS-6700    | 10-speed 12–30T |  275 g | Same                                       |
| CS-5700    | 10-speed 11–28T |  255 g | 2022–2023 handbook, PDF 184 / printed 181  |

The Original Parts table supplies the same weights for all rows except CS-6700 12–30T: it lists that gearing and its product code, but its merged weight cell explicitly names only the **11–28T** reference. The separate **275 g 12–30T** figure comes from the newer handbook, not a transfer of the 242 g weight. Similarly, CS-7900's **187 g** and CS-5700's **255 g** cells explicitly qualify **11–28T**, even though each cell spans several printed gearing rows.

The [2022–2023 handbook v3.5](https://productinfo.shimano.com/pdfs/product/archive/2022-2023_Specifications_v035_en.pdf) is dated **16 December 2022**. The [2025–2026 handbook v3.5](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf) is dated **15 April 2026**. Selection follows those publication dates, not retrieval dates. Later handbooks omit some older model families rather than publishing a new weight for them. Existing technical documents are preserved; new records link to the exact selected manufacturer table. The 2017 SLX M7000 lineup and the existing 6770 lineup provide additional membership citations where applicable. The new CS-7900 11–28T reference is not assigned to the 7970 offering, whose recorded rear-derailleur limit is 27T. CS-6700 12–30T is not assigned to the 6770 offering, whose recorded limit is 28T. Generic model membership is not extended to a newly selected gearing that exceeds those limits.

## Corrected and retained edition differences

[CS-M8000 11–42T](../data/components/shimano-cs-m8000-11-42.json) changes from **447 g to 434 g**. The 2017 TSS manual, PDF/printed page 29, explicitly printed **447 g**. The Original Parts catalogue, PDF spread 31 / printed 59, prints **434 g**, and the newest reviewed 15 April 2026 handbook confirms **434 g** on PDF page 64 / printed page 61. The older figure, edition and citations remain in the record. Other CS-M8000 gearings and all existing specification fields are preserved.

The Original Parts publication has older figures for four existing twelve-speed references. Their newer selected weights remain unchanged, with both editions named in the descriptions:

| Exact model/configuration | Original Parts figure | Retained newer figure |
| ------------------------- | --------------------: | --------------------: |
| CS-M8100-12, 10–45T       |                 440 g |                 461 g |
| CS-M8100-12, 10–51T       |                 450 g |                 470 g |
| CS-M7100-12, 10–45T       |                 520 g |                 513 g |
| CS-M7100-12, 10–51T       |                 540 g |                 534 g |

The retained figures appear in the 15 April 2026 handbook, PDF page 63 / printed page 60. Similar model numbers are not treated as identical models: CS-M9100-12 and CS-M9101-12 remain distinct.

## Cassette and bottom-bracket details

Original Parts **PDF spread 32 / printed page 60** fills the full, range-specific sprocket sequences for **CS-HG200-9, CS-HG201-9, CS-HG51-8, CS-HG41-8 and CS-HG31-8**. These are five new specification fields containing fifteen explicitly printed sequences. Their unknown weights stay null; dash entries in the weight column do not establish a mass. The existing end-range lists are preserved.

**PDF spread 28 / printed pages 52–53** supplies seven additional bottom-bracket fields:

- **BB-UN300:** 68/73 mm shell options, available spindle lengths, shell-specific spindle combinations and the distinction between **122.5 mm LL123** and **122.5 mm D-NL** references. The 68 mm table contains standard, chain-case and E-type choices; the 73 mm table separately lists 113, 118 and 122.5 mm spindles. The shell-specific reference does not imply that every spindle, shell and assembly option combines freely. No weighed spindle configuration or mass is selected.
- **BB-7710:** the separate **EBB7710B09NS** with-seal-ring assembly for a 68 mm BSA shell and 109.5 mm spindle. **Corrected on 24 December 2026:** PDF spread 28 / printed page 52 lists BB-7710 only for 68 mm BSA; its 70 mm Italian rows belong to BB-7700, BB-ES300 and BB-5500. The [Octalink fitting follow-up](shimano-octalink-fitting-followup.md#track-reference) corrects the earlier availability claim while preserving the selected weight and dimensions.

## Replacement pulley sets

**PDF spread 33 / printed page 62** gives complete replacement sets consisting of **one guide pulley and one tension pulley**. Thirty-eight existing records receive a `replacement_pulley_set_code` only when their full stored model number exactly matches a named table entry. Model prefixes abbreviated after slashes are expanded only as printed; unqualified entries are not copied to differently named cage variants.

For example, **RD-M6000-GS** uses **Y5YE98090**, while **RD-M6000-SGS** uses **Y5XH98120**. **RD-7900** uses **Y5X098140**, and **RD-RX810 / RD-RX815** use **Y3GE98010**. The named replacements do not establish derailleur capacity, pulley tooth count, universal compatibility or the bearings fitted to the original derailleur. The table itself directs readers to the exact EV for original-equipment pulleys, so existing original-equipment facts are preserved.

## Unresolved references

The 16 December 2022 and 15 April 2026 handbook CS-6700 columns both print **230 g (11–25T)** and **238 g (11–25T)**, while also listing 12–25T among the gearings. The duplicate labels were checked against the rendered table. This review does **not** assume that one label should read 12–25T, choose an unqualified value or silently repair the manufacturer table. Those two candidate configurations remain unresolved. The separately labelled 11–28T and 12–30T references are unambiguous.

Brake shoes/pads, hoses, loose chainrings, chain links, service tools and package quantities are not complete brake, crankset or shifter weights. Chain masses use explicit link-count references but chains remain outside the current taxonomy. No accessory or service-kit mass is copied into a complete-component record, and no crankset BCD is inferred from replacement chainring compatibility.

Existing IDs, slugs, memberships, primary technical documents, source prefixes and non-null specifications are preserved. The only existing numerical weight correction is the explicitly sourced CS-M8000 11–42T update above. Public modification dates and sitemap `lastmod` continue to derive from Git history. See the [catalogue guide](catalogue.md), [entry-catalogue review](shimano-2021-entry-catalogue.md) and [weight guidelines](weights-guidelines.md).
