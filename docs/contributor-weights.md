# Contributor-reported weights

These notes preserve weight reports and distinguish them from manufacturer specifications. Follow the [weight guidelines](weights-guidelines.md) when supplying further details.

## PD-7200 weight basis clarified on 29 November 2026

The project owner confirmed that **173 g is for one [PD-7200 pedal](../data/components/shimano-pd-7200.json)**, including the toe clip and strap. The figure is manufacturer-listed in the 1981 catalogue and the [April 1982 catalogue, PDF page 49 / printed page 46](https://drive.google.com/file/d/17QiI_JPy9NX1NiRCOWtYQDXxmGbQAJ5N/view); the contributor clarification identifies its single-pedal basis. It is not a new personal measurement or an explicit printed single/pair statement in the catalogue. The 1982 page lists a steel toe clip and an optional light-alloy clip but does not identify the weighed clip size.

The record now uses `weight_g: 173` and `specifications.weight_basis: "Single"`. Its stable ID and URL are preserved. No pair total is calculated, and this confirmation is not applied to other pedal models.

## PD-7300 weight basis clarified on 29 November 2026

The project owner confirmed that the [PD-7300](../data/components/shimano-pd-7300.json) **214 g** reference is for **one pedal**, including the toe clip and toe strap. The weight comes from Shimano's [April 1982 catalogue, PDF page 33 / printed page 30](https://drive.google.com/file/d/17QiI_JPy9NX1NiRCOWtYQDXxmGbQAJ5N/view); the contributor clarification establishes its single-pedal basis. This is not a new personal measurement or an explicitly printed single/pair statement in the catalogue. The June 1984 reference identifies a size L toe clip.

The record uses `weight_g: 214` and `specifications.weight_basis: "Single"`. No pair total is calculated, and this clarification is not automatically applied to other pedal models.

## Rear derailleur weights reported on 9 November 2026

The project owner reported these Shimano rear-derailleur weights:

| Model      | Reported weight | Configuration and catalogue status                     |
| ---------- | --------------- | ------------------------------------------------------ |
| RD-4400-SS | 264 g           | Tiagra short-cage rear derailleur; recorded            |
| RD-3300-SS | 266 g           | Sora short-cage rear derailleur; recorded              |
| RD-A551-SS | 273 g           | RX100 eight-speed short-cage rear derailleur; recorded |

The project owner confirmed personally weighing all three derailleurs and identified the RD-A551 as the SS short-cage version. These are contributor measurements, not manufacturer-listed figures. Scale resolution, component condition and included hardware were not reported.

Shimano’s [RD-A551 exploded drawing](https://si.shimano.com/en/pdfs/ev/RD-A551-1390/EV-RD-A551-1390A.pdf) identifies distinct SS short-cage and GS long-cage versions. The confirmed 273 g measurement belongs only to RD-A551-SS; it is not assigned to the GS version. The drawing establishes model identity and RX100 membership, not the measured weight.

## Front derailleur weights reported on 28 November 2026

The project owner confirmed personally weighing these Shimano front derailleurs:

| Model                                                  | Reported weight | Weighed mount |
| ------------------------------------------------------ | --------------: | ------------- |
| [FD-4400](../data/components/shimano-fd-4400.json)     |           104 g | 31.8 mm clamp |
| [FD-1056-F](../data/components/shimano-fd-1056-f.json) |            94 g | Braze-on      |

These are contributor measurements, not manufacturer-listed figures. Scale resolution, component condition and included hardware were not reported. The FD-4400 reference selects the measured 31.8 mm clamp; its other mounting options do not inherit this weight. The reported braze-on FD-1056 measurement belongs to the existing FD-1056-F braze-on record, not its band-mounted counterpart. Manufacturer references remain linked for component identity and specifications, without attributing these measured weights to Shimano.
