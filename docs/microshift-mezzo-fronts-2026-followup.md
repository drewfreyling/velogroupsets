# microSHIFT Mezzo double front derailleurs — 19 December 2026

This review uses the original [2026 manufacturer catalogue](https://www.microshift.com/wp-content/uploads/2026/11/2026_-Microshift_Catalog_261105.pdf), retrieved on 18 December and reviewed again on 19 December. It adds four weighted double front derailleurs and fills published chainline options in two existing triple records. All property names already exist in the catalogue; schemas and application code are unchanged.

## Four missing clamp models

The exact model rows on **PDF spread 15 / printed page 25** establish the following references. Every listed weight identifies a **34.9 mm band clamp** and **dual-pull** routing.

| Model                                                   | Rear speeds | Weight | Largest-chainring range | Chainstay angle |
| ------------------------------------------------------- | ----------- | -----: | ----------------------- | --------------- |
| [FD-T382](../data/components/microshift-fd-t382.json)   | 8           |  170 g | 44–48T                  | 63–68°          |
| [FD-M382B](../data/components/microshift-fd-m382b.json) | 8           |  167 g | 34–38T                  | 64–69°          |
| [FD-M282](../data/components/microshift-fd-m282.json)   | 8           |  141 g | 34–38T                  | 64–69°          |
| [FD-T202](../data/components/microshift-fd-t202.json)   | 7/8         |  140 g | 40–46T                  | 63–68°          |

The catalogue explicitly places these models in Mezzo. Each supports an eight-speed configuration and joins the existing Mezzo 8 entry. FD-T202 retains its broader seven/eight-speed reference in `rear_speed_options`, without inventing another physical model. No direct-mount or reducer configuration is substituted for the weighed clamp model.

The top-chainring ranges supply the existing `minimum_large_chainring_teeth` and `maximum_chainring_teeth` properties. They are not front chainring differences, and the retired duplicate top-chainring field is not reintroduced.

## Chainlines and directory model references

**PDF spread 41 / printed page 78** lists **48.8 mm** for FD-T382, FD-M382 and FD-M282, each explicitly identified as **band-mounted** within Mezzo 2×. The FD-M382 directory row points back to printed page 25, where the band model's complete code is **FD-M382B**; the detailed model table supplies that exact identity and weight. No older model or differently mounted assembly is substituted.

**PDF spread 42 / printed page 79** independently lists **48.8 mm** for the exact **FD-T202** band model. All four new records therefore have a sourced single chainline.

## Conditional and conflicting capacities

The detailed manufacturer rows print capacities as **12–16T for FD-T382** and **10–14T for FD-M382B/FD-M282**, alongside their respective largest-chainring ranges. They do not assign one capacity to a particular chainring combination. These printed ranges remain in the existing `capacity_reference_note`; an unconditional `maximum_front_difference_teeth` is not selected and remains explicitly null.

For **FD-T202**, the same publication prints **8–16T** on **printed page 25**, but **8–12T** in its directory on **printed page 79**. Both exact references are cited and the discrepancy is retained in `capacity_reference_note`. Its maximum front difference remains null. Its independently documented 140 g clamp weight, geometry and chainline remain usable.

No capacity is calculated by subtracting an example chainring combination or by choosing the larger endpoint of an unresolved reference.

## Existing triple chainline options

The directory separately prints **50/47.5 mm** for:

- [FD-M30](../data/components/microshift-fd-m30.json), **PDF spread 41 / printed page 78**, with its existing 42/32/22T configuration.
- [FD-M2583B](../data/components/microshift-fd-m2583b.json), **PDF spread 42 / printed page 79**. The directory labels the model FD-M2583 and explicitly specifies a band mount; its page-26 reference identifies the full FD-M2583B band model in the detailed table.

Both existing records gain `available_chainlines_mm: [47.5, 50]` and a `chainline_reference_note` explaining that the publication does not assign one value to a particular frame or crankset configuration. Neither receives an invented single `chainline_mm`. Their identities, memberships, weights, capacity values, technical documents and previous source citations remain unchanged.

## Verification

The model tables and directory rows were checked visually for exact codes, mounts, weighed clamp size, weights, geometry, chainlines and the FD-T202 discrepancy. Validation checks that all property names already exist and that the two existing records gain only chainline-option information and citations. No per-model Playwright assertions are added.

Catalogue/Python checks and generated API/search/page/sitemap checks cover the data. Existing staging and production browser suites cover functionality. Deployment remains manual.
