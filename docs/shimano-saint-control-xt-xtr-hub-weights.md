# Shimano Saint lever and XT/XTR hub weights

Reviewed on **30 December 2026**. Four missing models gain manufacturer-listed weights using existing fields. Earlier data remains unchanged. Totals become **367 groupsets and 3,242 components**.

| Component                                          | Weighed reference                                                       | Weight | Manufacturer weight source                                                                                                                                               |
| -------------------------------------------------- | ----------------------------------------------------------------------- | -----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [HB-M758](../data/components/shimano-hb-m758.json) | Single XT 15 mm / 100 mm six-bolt front hub, without QR                 |  205 g | [2009 dealer manual, PDF/printed p. 209](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=209) |
| [HB-M778](../data/components/shimano-hb-m778.json) | Single XT 15 mm / 100 mm Center Lock front hub, without QR or lockring  |  169 g | [2009 dealer manual, PDF/printed p. 209](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=209) |
| [HB-M978](../data/components/shimano-hb-m978.json) | Single XTR 15 mm / 100 mm Center Lock front hub, without QR or lockring |  165 g | [2009 dealer manual, PDF/printed p. 208](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=208) |
| [BL-M810](../data/components/shimano-bl-m810.json) | Complete Saint left/right hydraulic brake-lever pair                    |  266 g | [2009 dealer manual, PDF/printed p. 206](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2009_Trade_Sales_Support_Manual.pdf#page=206) |

## Hub hardware references

The 2009 tables explicitly define hub weights as **without QR**. Both Center Lock references additionally say **without lockring**. The exact published figures are retained; the separate 10.5 g lockring footnote is not added or deducted. Adjacent models explicitly labelled **with QR** do not supply a skewer-free weight for another model.

The [2010 specification archive, PDF p. 70 / printed p. 137](https://productinfo.shimano.com/pdfs/product/archive/2010_SPECIFICATION.pdf#page=70), dated **11 January 2009**, confirms HB-M978's 15 mm / 100 mm Center Lock fitting. Its [PDF p. 71 / printed p. 138](https://productinfo.shimano.com/pdfs/product/archive/2010_SPECIFICATION.pdf#page=71) distinguishes HB-M778's Center Lock fitting from HB-M758's six-bolt fitting and confirms both as 15 mm / 100 mm models. These are specification references; the numerical weights come from the dated 2009 dealer tables.

The fitting tables identify the external through axle as supplied with the suspension fork. Each hub retains its complete factory internal axle assembly, established by the exact exploded view:

- [HB-M758, EV-2864A](https://si.shimano.com/en/pdfs/ev/HB-M758-2864/EV-HB-M758-2864A.pdf).
- [HB-M778, EV-2840C](https://si.shimano.com/en/pdfs/ev/HB-M778-2840/EV-HB-M778-2840C.pdf).
- [HB-M978, EV-2839C](https://si.shimano.com/en/pdfs/ev/HB-M978-2839/EV-HB-M978-2839C.pdf).

The records use `weight_excludes_skewers: true`, identify the axle/mount configuration and retain the lockring exclusions. Available spoke counts remain separate from a selected weighed drilling: the weight rows do not independently label a drilling, so none is inferred. HB-M978's listed option is 32 holes; HB-M758 and HB-M778 list 32/36-hole options.

## Saint lever pair

The exact BL-M810 column places **266 g** under **Average Weight (pair)**. The upper brake-lever row repeats 266 g. The [matching EV-2831B drawing](https://si.shimano.com/en/pdfs/ev/BL-M810-2831/EV-BL-M810-2831B.pdf) identifies the complete lever/bracket and master-cylinder assemblies. The [2010 specification archive, PDF p. 41 / printed p. 79](https://productinfo.shimano.com/pdfs/product/archive/2010_SPECIFICATION.pdf#page=41) corroborates the Saint model and hydraulic fitting.

The weight row does not specify hose or fluid inclusion; the record states that limitation rather than assigning unsupported flags. This is a manufacturer-labelled lever-pair reference, with no doubling or complete-system substitution. BL-M810 and the later BL-M8100 retain distinct identities.

The manufacturer series tables and factory drawings establish the XT M770, XTR M970 and Saint M810 memberships. No rotor-compatibility association is used as inventory evidence. The existing HB-M776-L 236 g record and all other earlier data are preserved. Validation covers canonical model uniqueness, source links, the static API, search, comparison, three parent inventories and Git-derived sitemap dates, without schema or application changes.
