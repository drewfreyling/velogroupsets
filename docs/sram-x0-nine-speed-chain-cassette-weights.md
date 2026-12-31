# SRAM X0 nine-speed chain and cassette weights

Reviewed on **29 December 2026**. Adds **three missing components with manufacturer-listed weights** to the existing X0 nine-speed inventory. No existing weight is replaced: every pre-existing curated data file remains unchanged. No groupsets or schema fields are added. Totals become **eight manufacturers, 361 groupsets and 3,198 components**.

| New reference                                       | Weight | Actual configuration                                                          |
| --------------------------------------------------- | -----: | ----------------------------------------------------------------------------- |
| [PC-991 HP](../data/components/sram-pc-991-hp.json) |  279 g | Nine-speed **Hollow Pin** chain, **114 links**                                |
| [PC-991 CS](../data/components/sram-pc-991-cs.json) |  294 g | Nine-speed **Cross Step** chain, **114 links**                                |
| [PG-990](../data/components/sram-pg-990.json)       |  272 g | Nine-speed **11–32T** cassette, steel sprockets and red anodized alloy spider |

## Membership and numerical references

The original [2010 Product Collections X.0 Select page, PDF 75](https://www.bikecatalogs.com/download/4129#page=75), explicitly lists **PG-990 11–32T / 11–34T** and **Recommended Chain PC 991 CS/HP**. These named recommendations establish the existing range's inventory without treating general nine-speed compatibility as membership. The models are not added to X9, X7, X5 or the later X0 ten-speed range without their own membership evidence.

The original [2011 Product Collections table, PDF 138 / printed 143](https://www.bikecatalogs.com/download/4132#page=138), separately gives **PC-991 HP 279 g / 114 links**, **PC-991 CS 294 g / 114 links** and **PG-990 272 g at 11–32T**. The [2010 table, PDF 81](https://www.bikecatalogs.com/download/4129#page=81), publishes the same three references. The original manufacturer scans were visually reviewed; the 2011 table is the later dated weight reference. The archival download positions and printed numbers are distinguished rather than assuming a fixed page offset.

The manufacturer-hosted [2010 Technical Manual, page 73](https://www.sram.com/globalassets/document-hierarchy/user-manuals/sram-mtb/drivetrain/2010-sram-technical-manual.pdf#page=73), explicitly names **PC-991 Hollow Pin** and **PC-991 Cross Step** with **PowerLink Gold** joining instructions. This identifies the distinct HP/CS variants and supplies both chains' primary technical link. PowerLink is the specified joining system, but its inclusion in the published weighed references is not separately established. Neither chain is scaled from another link count or adjusted for an assumed connector mass.

The [same manual, page 68](https://www.sram.com/globalassets/document-hierarchy/user-manuals/sram-mtb/drivetrain/2010-sram-technical-manual.pdf#page=68), explicitly identifies **PG-990 as nine-speed**, with **11–12–14–16–18–21–24–28–32T** for the selected 11–32T configuration. It also provides the separate 11–34T option, SAPH 440 steel cogs, forged aluminum spider and anodized aluminum lockring. The numeric reference remains 272 g only for 11–32T; the other range does not inherit that mass. Lockring inclusion follows the existing [cassette convention](weights-guidelines.md#cassettes).

The [undated PG-990 service page](https://www.sram.com/en/service/models/cs-pg-990-a1) lists a different fourth sprocket in its 11–32T sequence. That web entry does not replace the dated 2010 manual's **16T** reference or create an unverified hardware revision. The original dated manual remains the canonical tooth-sequence source; no numerical weight difference is inferred from the web discrepancy.

## Scope and validation

These are three new weighted inventory records, not three null-to-known changes to existing components. X0's nine-speed inventory grows from **five to eight** models. The distinct chain model suffixes represent actual manufacturer variants; the cassette's tooth ranges remain options within one canonical model record. Existing identities, weights, source arrays, memberships, schemas and generated-delivery behaviour are preserved.

The remaining TRP exact-model and Shimano weight gaps reviewed alongside this work did not yield qualified new numerical references. No adjacent cage, complete drivetrain or shipping weight is used to fill them.

A baseline archive comparison verifies that every earlier catalogue file is byte-for-byte unchanged. Checks cover catalogue schemas/relationships, the existing unit tests, documentation links and a committed site build. A generated HTML/API/search/comparison/sitemap audit verifies the three new weights, actual configurations, manufacturer links, eight-model X0 inventory and Git-derived dates. Browser tests remain focused on functionality, and website deployment remains manual.
