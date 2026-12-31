# Dura-Ace Track 7500 inventory audit

The 30 December 2026 review checks the conventional half-inch-pitch Dura-Ace Track 7500 range against Shimano's original catalogues and exact-model assembly drawings. It fills **39 missing specification entries across four existing components**, using only fields already present elsewhere in the catalogue. No schema, component type, identity, membership, primary document or weight changes.

## Manufacturer references reviewed

- [Shimano Bicycle System Components 1981, PDF page 29 / printed page 20](https://drive.google.com/file/d/1nhlBEB76WGQO9qj5PtkOyTIPzvBFie6V/view): the named track ensemble lists FC-7500, BB-7500, HP-7500, HB-7520, SS-7500 and FE-SF10/FE-UF10 fork ends.
- [Shimano Bicycle System Components, April 1982, PDF pages 26–27 / printed pages 23–24](https://drive.google.com/file/d/17QiI_JPy9NX1NiRCOWtYQDXxmGbQAJ5N/view): detailed crank, bottom-bracket, hub, fixed-sprocket and headset specifications and replacement parts. PDF page 144 identifies the edition as April 1982.
- [FC-7500 / BB-7500 drawing EV-0157B](https://si.shimano.com/en/pdfs/ev/FC-7500-DURA-ACE%20TRACK-0157/EV-FC-7500-DURA-ACE%20TRACK-0157B.pdf): exact arm lengths, A/B replacement rings, retained-ball bottom-bracket assembly and cup threads.
- [HB-7520 drawing EV-0133B](https://si.shimano.com/en/pdfs/ev/HB-7520-0133/EV-HB-7520-0133B.pdf): front and rear large-flange hubs, spoke options, bearing sizes and axle/spacing pairings.
- [HP-7500 drawing EV-0102B](https://si.shimano.com/en/pdfs/ev/HP-7500-DURA-ACE%20TRACK-0102/EV-HP-7500-DURA-ACE%20TRACK-0102B.pdf): English/French threaded fittings and loose 5/32-inch steel balls. It does not print the race diameters or stack height. The existing headset specifications already represent the supported facts and remain unchanged.

The 1981 start year remains an availability reference. A date on a replacement-parts drawing does not establish the range's exact introduction year. These earlier parts are not equated to the later 7600/7710 track family.

## Supported inventory and filled details

| Existing record | Details added or confirmed                                                                                                                                                                                                                                                  |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FC-7500         | Single front speed; cotterless anodized light-alloy construction; 165/170/175 mm standard arms and 167.5/172.5 mm by request; 45–52T complete-crank options; 1/2 × 1/8-inch chain; BC 9/16-inch × 20 TPI pedal thread; BB-7500 fitting reference                            |
| BB-7500         | Retained balls; 107 mm spindle with 68 mm shell or 109 mm spindle with 70 mm shell; English 1.37-inch × 24 TPI, French 35 × 1.0 mm and Italian 36 mm × 24 TPI cup options; optional super-polished ball race                                                                |
| HP-7500         | Existing chromium-bearing-steel main parts, polished races, loose 5/32-inch balls and English/French thread alternatives confirmed; no additional dimensions established                                                                                                    |
| HB-7520 front   | Large flange, anodized light-alloy shell, super-polished races, 28/32/36-hole options, loose 3/16-inch balls and M9 × 142 mm axle; existing 100 mm spacing and 240 g weight retained                                                                                        |
| HB-7520 rear    | Corresponding construction and spoke options; loose 1/4-inch balls; 110 mm spacing with M10 × 156 mm axle or 120 mm with M10 × 164 mm axle; 1.37-inch × 24 TPI sprocket thread and left-hand 1.29-inch × 24 TPI lockring thread; existing 313 g including lockring retained |

There are **five component records**: front and rear HB-7520 assemblies have separate position identities, while BB-7500 is one shared record across four documented Dura-Ace ranges. No existing identity is duplicated. Available drilling, spacing and axle options do not identify the configurations used for the hub weights.

The FC-7500 service table separately lists A-type rings from 44–55T and B-type rings from 45–55T. Those replacement options are distinguished from the complete-chainwheel specification's 45–52T range; they do not create extra crank records or selected weight configurations.

## Confirmed gaps outside the existing component types

**SS-7500 fixed track sprockets** are explicitly part of the original inventory. They are threaded individual sprockets, not cassettes or chains. The current component types have no accurate representation for them, so this audit records the evidence here without adding a type or misclassifying a component.

Both original catalogues specify a 1/2 × 1/8-inch chain and 1.37-inch × 24 TPI hub thread. The manufacturer's table distinguishes light-alloy and chromium-molybdenum-steel versions:

| Teeth | Light alloy | Steel  |
| ----- | ----------- | ------ |
| 13T   | 11.0 g      | 30.1 g |
| 14T   | 13.5 g      | 38.0 g |
| 15T   | 15.7 g      | 47.3 g |
| 16T   | 18.0 g      | 53.5 g |

The 1981 ensemble also lists **FE-SF10 / FE-UF10 fork ends**. Frame fittings, like the tools on the 1982 pages, are outside the existing component types. No structured record is added for either category.

These reviewed pages do not establish a named chain, pedal or seatpost model for this ensemble. Chain dimensions and compatibility with another Dura-Ace component do not establish groupset membership. No matching component is invented to fill those categories.

## Remaining data gaps

- **FC-7500:** no qualified crankset-only weight with arm length and ring size, and no explicit bolt-circle diameter on the reviewed pages. Neither value is copied from FC-7600.
- **BB-7500:** the [June 1984 catalogue page 104](https://www.disraeligears.co.uk/site/shimano_bicycle_system_components_june_1984_-_page_104.html) gives 256 g for BB parts but does not identify which spindle was weighed. Knowing the available 107/109 mm fittings does not qualify that figure under the square-taper weight rule.
- **HP-7500:** no published weight, stack height or race diameters on the reviewed exact-model pages. Dimensions from HP-7600 are not transferred.
- **HB-7520:** the 240 g front and 313 g rear weights do not identify drilling; the rear figure also does not select the 110 or 120 mm assembly. Existing descriptions retain those limitations.

The catalogue remains at 369 groupsets and 3,253 components. Unknown weights remain null; the two published hub figures remain unchanged. See the [weight guidelines](weights-guidelines.md) for configuration requirements.
