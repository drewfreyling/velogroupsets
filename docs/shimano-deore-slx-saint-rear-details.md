# Shimano Deore, SLX and Saint rear-derailleur details

Reviewed on **25 December 2026** from Shimano's original manufacturer tables. This pass fills **68 absent specification entries across ten existing records** and corrects RD-M5120-SGS's conditional sprocket note. It uses existing field names and schemas.

| Existing record                                                              | Minimum largest sprocket | Cage plates, outer / inner | Construction                         | Bracket material | Entries added |
| ---------------------------------------------------------------------------- | ------------------------ | -------------------------- | ------------------------------------ | ---------------- | ------------- |
| [RD-M5120-SGS](../data/components/shimano-rd-m5120-sgs.json)                 | 42T, already recorded    | Steel / steel              | SHIMANO SHADOW RD+, already recorded | Steel            | 4             |
| [RD-M4120](../data/components/shimano-rd-m4120.json), existing SGS reference | 42T                      | Steel / steel              | SHIMANO SHADOW RD                    | Steel            | 7             |
| [RD-M820](../data/components/shimano-rd-m820.json), existing SS reference    | 23T                      | Aluminum / aluminum        | SHIMANO SHADOW RD+                   | Aluminum         | 8             |
| [RD-M7000-10-SGS](../data/components/shimano-rd-m7000-10-sgs.json)           | 32T                      | Steel / aluminum           | SHIMANO SHADOW RD+                   | Steel            | 7             |
| [RD-M670-GS](../data/components/shimano-rd-m670-gs.json)                     | 32T                      | Steel / aluminum           | SHIMANO SHADOW RD                    | Steel            | 7             |
| [RD-M670-SGS](../data/components/shimano-rd-m670-sgs.json)                   | 32T                      | Steel / aluminum           | SHIMANO SHADOW RD                    | Steel            | 7             |
| [RD-M6000-GS](../data/components/shimano-rd-m6000-gs.json)                   | 42T                      | Steel / steel              | SHIMANO SHADOW RD+                   | Steel            | 7             |
| [RD-M6000-SGS](../data/components/shimano-rd-m6000-sgs.json)                 | 32T                      | Steel / steel              | SHIMANO SHADOW RD+                   | Steel            | 7             |
| [RD-M610-GS](../data/components/shimano-rd-m610-gs.json)                     | 32T                      | Steel / steel              | SHIMANO SHADOW RD                    | Steel            | 7             |
| [RD-M610-SGS](../data/components/shimano-rd-m610-sgs.json)                   | 32T                      | Steel / steel              | SHIMANO SHADOW RD                    | Steel            | 7             |

All ten records gain **11T guide and tension pulleys**. Nine gain the exact compatible-chain entry: **HG-X11 11-speed, HG-X 10-speed** for RD-M4120, **HG-X 10-speed** for the remaining eight. RD-M5120-SGS already has its matching eleven/ten-speed chain entry. Saint also gains the table's explicit **sealed tension-pulley bearing**; its guide-bearing cell is a dash, so no guide-bearing type is inferred. The other nine models' bearing types remain unknown.

## Manufacturer evidence

The **2025–2026 specification handbook v3.5, dated 15 April 2026**, supplies exact columns on [PDF p. 31 / printed p. 28](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=31) for RD-M5120-SGS, RD-M4120-SGS, RD-M820-SS, RD-M7000-10-SGS and both RD-M670 cages, and [PDF p. 32 / printed p. 29](https://productinfo.shimano.com/pdfs/product/archive/2025-2026_Specifications_v035_en.pdf#page=32) for both RD-M6000 and RD-M610 cages.

The existing unsuffixed RD-M4120 and RD-M820 records already identify SGS and SS, respectively. Their manufacturer column suffixes establish the reviewed configuration without changing either canonical identity.

**Low sprocket / Min.** supplies `minimum_largest_sprocket_teeth`, separately from the smallest cassette sprocket. Each exact model column lists **11T** in **Pulley / Teeth**. **Outer plate** and **Inner plate** supply the cage materials; aluminum in the separate **Bracket body** or **Plate body** rows is not transferred to either cage plate. The separately labelled **Bracket / Material** row supplies steel for nine models and aluminum for Saint.

The construction checkmarks distinguish **SHIMANO SHADOW RD** from **SHIMANO SHADOW RD+**. RD-M4120, RD-M670 and RD-M610 are not assigned the plus version. A construction entry does not supply a missing bearing type or an inferred adjustable-stabilizer flag.

## Qualified sprocket references

RD-M5120-SGS retains its selected **2×10/11-speed, 42T maximum** reference, 42T minimum largest sprocket, 41T total capacity and 10T maximum front difference. Its former note restricted the separate **46T** allowance to **1×10**. The reviewed manufacturer's **Low sprocket / Max.** cell explicitly lists **46T for 1×11/1×10** and **42T for 2×11/2×10**. The existing `reference_configuration` text is corrected accordingly; 46T is not made unconditional.

Saint's **28T / 36T** maximum-sprocket options remain mode-dependent. No mode is selected, so its scalar `maximum_sprocket_teeth` stays null. The source says **Single** for the front difference rather than giving a numeric value; its existing null is preserved, alongside the already recorded single front speed. The shared **23T minimum largest sprocket** is added without selecting either maximum or changing the mode-converter configuration.

## Preserved weights and checks

All weights and weight descriptions remain unchanged. RD-M5120-SGS, RD-M4120 and both RD-M6000 cages keep unknown weights. Saint keeps **280 g excluding the mode converter**; the reviewed table confirms that exclusion. RD-M7000-10-SGS, RD-M670-GS and RD-M670-SGS retain **313 g**, **278 g** and **281 g**. RD-M610-GS and RD-M610-SGS retain their previously sourced **299 g** and **308 g** dated references; a dash in the newer handbook does not replace an existing published figure with an unknown.

RD-M4120 and Saint already cite their exact handbook page; the other eight records gain one exact-column citation each. Existing source history, primary documents, cage codes, rear speeds, numerical capacities/sprocket limits, front differences and pulley replacement references are preserved. No component identities, groupset memberships, field names or schemas are added.

The complete baseline audit permits only the 68 specification additions, one conditional-note correction and eight source additions. Validation covers the changed-file hook, catalogue/schema checks, catalogue unit tests and documentation links. Generated checks cover HTML/API/search values, comparison rows and identifiers, exact source links, affected groupset inventories and Git-derived UTC sitemap dates. Browser tests remain focused on functionality.
