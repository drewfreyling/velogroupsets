# Shimano crank, original I-spec and direct-mount weights

Reviewed on **22 December 2026** using original manufacturer publications and matching assembly drawings. This pass fills FC-M780's unknown crankset-only weight and adds three weighted original control or mounting configurations. Existing catalogue identities, known weights, fields and schemas are preserved.

| Reference                  | Weight | Basis                                                                                  |
| -------------------------- | -----: | -------------------------------------------------------------------------------------- |
| FC-M780, 175 mm, 42/32/24T |  767 g | Calculated: 860 g complete assembly minus its 93 g standard SM-BB70, including spacers |
| SL-M780-I                  |  227 g | Explicit manufacturer left/right pair, original I-spec, 2/3×10-speed                   |
| FD-M781-D                  |  148 g | Original direct-mount, down-swing 3×10-speed assembly                                  |
| FD-M985-E2                 |  125 g | Direct-mount, top-swing 2×10-speed assembly without BB plate                           |

## FC-M780: matching assembly and bottom bracket

The [2012 Trade-Sales Manual, PDF/printed page 43](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2012_Shimano_Trade-Sales_Manual.pdf#page=43) specifies **42/32/24T** and explicitly prints **“860g (42-24T, 175mm, w/ BB)”**. Its [exact FC-M780 column on page 254](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2012_Shimano_Trade-Sales_Manual.pdf#page=254) confirms all three ring sizes, **175 mm**, **860 g**, **104/64 mm BCD** and the standard **SM-BB70** threaded bottom bracket. It separately identifies SM-BB71-41A as the optional press-fit assembly.

The [2009 Trade Sales Support Manual, PDF/printed page 204](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=204) independently lists the same **SM-BB70** complete assembly at **93 g including spacers**, for 68/73 mm shells. This is the existing sourced SM-BB70 weight, rather than an estimated bearing-cup or spacer deduction. The [FC-M780 factory drawing](https://si.shimano.com/en/pdfs/ev/FC-M780-3164/EV-FC-M780-3164A.pdf) identifies the original crank assembly and ring dimensions.

The qualified reference is therefore:

**860 g − 93 g = 767 g**, with **175 mm arms and 42/32/24T rings**, excluding the bottom bracket and its spacers.

It follows the approved [manufacturer assembly-minus-BB method](weights-guidelines.md#cranksets). The record retains `weight_method`, `assembly_weight_g`, `bottom_bracket_weight_g`, `bottom_bracket_model` and `includes_bottom_bracket: false`. The result is labelled calculated from the manufacturer's rounded inputs. The optional press-fit bracket is not substituted, and the 175 mm reference is not converted into an estimated 170 mm mass. The pre-existing 104/64 mm BCD is preserved.

## Original SL-M780-I pair

The [2012–2013 specification handbook v1.8, PDF page 28 / printed page 27](https://productinfo.shimano.com/pdfs/product/archive/2012-2013_Specifications_v018_public_en.pdf#page=28) explicitly labels **227 g** as **“Average Weight (pair)”** for **SL-M780-I**. The [2012 Trade-Sales Manual, page 45](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2012_Shimano_Trade-Sales_Manual.pdf#page=45) agrees, and identifies selectable double/triple front shifting with ten-speed rear shifting.

The [exact SL-M780-I factory drawing, EV-3184](https://si.shimano.com/en/pdfs/ev/SL-M780-I-3184/EV-SL-M780-I-3184.pdf) identifies both complete lever units and the original I-spec mounting assembly. Cable/housing inclusion is unspecified. The separate SL-M780 band-clamp and later SL-M780-B-I records retain their own weights and identities.

## Direct-mount front derailleurs

The original **FD-M781-D** is explicitly direct attachment in [EV-3169](https://si.shimano.com/en/pdfs/ev/FD-M781-3169/EV-FD-M781-3169.pdf). Its **148 g** figure agrees across the [2012 product page 43](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2012_Shimano_Trade-Sales_Manual.pdf#page=43), [exact specification column on page 241](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2012_Shimano_Trade-Sales_Manual.pdf#page=241) and [2012–2013 handbook, PDF page 14](https://productinfo.shimano.com/pdfs/product/archive/2012-2013_Specifications_v018_public_en.pdf#page=14). These sources identify the triple ten-speed, dual-pull reference with **18T** front difference/capacity, **42T** maximum chainring and **50 mm** chainline. [SI-5N30A](https://si.shimano.com/en/pdfs/si/5N30A/SI-5N30A-001-00-ENG.pdf) independently confirms the original system and geometry. The existing later FD-M781-A-D remains separate.

For **FD-M985-E2**, the [2014–2015 specification handbook v2.0, dated 5 December 2014, PDF page 31 / printed page 28](https://productinfo.shimano.com/pdfs/product/archive/2014-2015_Specifications_v020_en.pdf#page=31) gives **125 g** in the exact without-BB-plate column. The [2012 product page 29](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2012_Shimano_Trade-Sales_Manual.pdf#page=29) explicitly calls E2 **direct mount, without BB plate**, while its [page 241 specification column](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2012_Shimano_Trade-Sales_Manual.pdf#page=241) agrees at **125 g** and marks direct mount. [EV-3081](https://si.shimano.com/en/pdfs/ev/FD-M985-3081/EV-FD-M985-3081.pdf) separately names the E2 bracket assembly without BB plate. Plate-type FD-M985-E and band-mounted FD-M985 are different assemblies.

The newer 2014–2015 E2 column supplies the selected **14T** capacity/front difference and **44T** maximum chainring, with **46.8 mm** chainline for 38T and **48.8 mm** for 40–44T. The record preserves an edition note that the older 2012 table limits E2 to **12T** and **38–40T**. The same 125 g weight appears in both editions. Fixing-hardware inclusion is unspecified for both front-derailleur references; no hardware mass is estimated.

Manufacturer group sections support the original Deore XT M780 and XTR M980 memberships. No additional memberships are inferred from compatibility or a shared mount.

## Verification

Baseline checks restrict existing-data changes to FC-M780's weight, reference configuration, calculation and citations. All other existing records remain byte-for-byte unchanged. Validation covers the four exact references, arithmetic, existing field names, catalogue relationships, unit tests and documentation links. A committed build checks generated API/search/component/groupset/sitemap output and Git-derived modification dates. Browser tests retain their functionality focus.
