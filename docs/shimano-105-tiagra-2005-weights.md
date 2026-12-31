# Shimano 105 and Tiagra 2005 weight references

Reviewed on **21 December 2026** against the original manufacturer dealer tables and matching service/assembly drawings. Six omitted weighted configurations expand the existing 105 5500 and Tiagra 4400 inventories. Every previous catalogue data file, positive weight, identity and membership is preserved; existing fields and schemas are reused.

## Added references

| Model                                                    | Weight | Identifying configuration                                                             | Group       |
| -------------------------------------------------------- | -----: | ------------------------------------------------------------------------------------- | ----------- |
| [FC-5502](../data/components/shimano-fc-5502.json)       |  654 g | 170 mm, 53/39T, 130 mm BCD; excludes bottom bracket                                   | 105 5500    |
| [FC-5505](../data/components/shimano-fc-5505.json)       |  745 g | 170 mm, 52/42/30T, 130/74 mm BCDs; excludes bottom bracket                            | 105 5500    |
| [HB-5501-A](../data/components/shimano-hb-5501-a.json)   |  148 g | 100 mm O.L.D. front hub, without QR; weighed drilling unspecified                     | 105 5500    |
| [FH-5501](../data/components/shimano-fh-5501.json)       |  348 g | 130 mm O.L.D. rear freehub, without QR; weighed drilling unspecified                  | 105 5500    |
| [BB-5500](../data/components/shimano-bb-5500-118-5.json) |  259 g | Complete triple Octalink assembly, 118.5 mm spindle; weighed shell/thread unspecified | 105 5500    |
| [BL-R440](../data/components/shimano-bl-r440.json)       |  175 g | Complete left/right flat-bar lever pair, 22.2 mm clamps, 2.5-finger blades            | Tiagra 4400 |

The original [2005 Trade Sales Support Manual, PDF page 177 / printed page 189](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2005_Trade_Sales_Support_Manual.pdf#page=177), explicitly groups these crank, front-hub and BB references under **Shimano 105**, and BL-R440 under **Tiagra**. The [rear-freehub table, PDF page 178 / printed page 190](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2005_Trade_Sales_Support_Manual.pdf#page=178), explicitly places FH-5501 under 105. These are documented reference-edition options; no original launch membership or start year is inferred.

## Cranks and bottom bracket

The exact **FC-5502-L/S** weight row selects **654 g, 170 mm and 53/39T**. **FC-5505-L/S** has **745 g at 170 mm** and one listed triple configuration, **52/42/30T**. Their factory drawings [FC-5502-2167](https://si.shimano.com/en/pdfs/ev/FC-5502-2167/EV-FC-5502-2167.pdf) and [FC-5505-2168](https://si.shimano.com/en/pdfs/ev/FC-5505-2168/EV-FC-5505-2168.pdf) identify both arms, rings and fixing hardware and explicitly print **130 mm** and **130/74 mm** bolt circles. The L/S columns cover black/silver versions without selecting the weighed finish; none is guessed. BB-5500 is separately listed, so both crank weights exclude it without subtraction. FC-5501 retains its own existing 663 g reference and identity.

The separate **BB-5500** triple row gives **259 g / 118.5 mm**. [SI-1DG0C](https://si.shimano.com/en/pdfs/si/1DG0C/SI-1DG0C-000-ENG.pdf) independently pairs FC-5504/5505 with that spindle length and a **45 mm chainline**, distinguishing the double's **109.5 mm / 43.5 mm** reference. The [BB-5500 factory assembly](https://si.shimano.com/en/pdfs/ev/BB-5500-1735/EV-BB-5500-1735.pdf) identifies the complete Octalink unit. The existing **250 g double** record remains unchanged; the physically distinct triple spindle uses a separate configuration ID with the same real model number. Neither the 68/70 mm shell options nor their thread choices select a weighed shell, so none is assigned.

## Hub boundaries and exact codes

The shared front-hub row heading on [PDF page 176 / printed page 188](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/2005_Trade_Sales_Support_Manual.pdf#page=176) explicitly says **“Average Weight w/o QR (QR weight)”**, continued on PDF page 177. HB-5501-AS/AL's **148 (59) g** therefore gives **148 g without the skewer**, with 59 g listed separately. The rear table repeats that exact heading: FH-5501-L/S's **348 (63) g** gives **348 g without the skewer**. These directly published bare-hub figures require no hardware deduction. The weighed drillings and finishes remain unspecified; available 32/36-hole options are not selected as measured references.

The [HB-5501-A drawing, EV-2321](https://si.shimano.com/en/pdfs/ev/HB-5501-A-2321/EV-HB-5501-A-2321.pdf) spells the front variants **HB-5501-A-S / HB-5501-A-L**, matching the table's compact AS/AL notation. It is separate from the unsuffixed [HB-5501, EV-2169](https://si.shimano.com/en/pdfs/ev/HB-5501-2169/EV-HB-5501-2169.pdf). Only the exact **A revision** is added with this weight. The rear [FH-5501 drawing, EV-2170](https://si.shimano.com/en/pdfs/ev/FH-5501-2170/EV-FH-5501-2170.pdf) identifies the L/S versions and 130 mm spacing. Earlier FH-5500 and front-hub models are not renamed, aliased or assigned either figure.

## Brake-lever pair

BL-R440's **175 g** table cell explicitly says **“pair”** and identifies a **22.2 mm** handlebar. Its [EV-2000 drawing](https://si.shimano.com/en/pdfs/ev/BL-R440-2000/EV-BL-R440-2000.pdf) identifies the exact 2.5-finger control and factory clamp, reach and cable-adjuster hardware. The record is a complete left/right pair under the existing standalone-brake-lever rule. No single side is doubled and no cable/casing inclusion is invented.

## Verification

Baseline audits preserve every pre-existing catalogue data file byte for byte, reject field names absent from the current catalogue and check all six reference configurations. Catalogue validation and unit tests, documentation links and generated API/search/component/groupset/sitemap audits cover the additions, exact hub codes, double/triple spindle distinction, BCDs, pair basis and Git-derived dates. Existing browser tests retain their functionality focus.
