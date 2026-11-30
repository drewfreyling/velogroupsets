# Shimano front derailleur service-instruction follow-up

Reviewed on **30 November 2026**. This pass fills **nine previously unknown maximum front chainring differences** and adds documented chainlines, mounting options and gearing details across **eleven existing records**. Shimano coverage becomes **215 unconditional limits, 16 profile-specific references and 19 unresolved models** out of 250 front derailleurs.

All source tables were inspected in their original manufacturer PDFs or original catalogue scan. Existing IDs, groupset memberships, weights, weight configurations and primary technical-document links are preserved.

## Newly sourced limits

| Existing record | Maximum difference | Additional details | Manufacturer source |
| --- | ---: | --- | --- |
| [FD-7700](../data/components/shimano-fd-7700.json) | 15T | 43.5 mm chainline | [SI-5C20C-001, March 2007, p. 1](https://si.shimano.com/en/pdfs/si/5C20C/SI-5C20C-001-ENG.PDF#page=1) |
| [FD-5500-F](../data/components/shimano-fd-5500-f.json) | 15T | 43.5 mm chainline | [SI-59G0C, April 2003, p. 1](https://si.shimano.com/en/pdfs/si/59G0C/SI-59G0C-000-ENG.pdf#page=1) |
| [FD-5503-F](../data/components/shimano-fd-5503-f.json) | 22T | 45 mm chainline; separate 10T minimum top-to-middle difference | [SI-57Z0C, April 2003, p. 1](https://si.shimano.com/en/pdfs/si/57Z0C/SI-57Z0C-000-ENG.pdf#page=1) |
| [FD-A417](../data/components/shimano-fd-a417.json) | 22T | Band/braze-on options; 28.6/31.8 mm bands | [SI-5EU0A, April 1998, p. 1](https://si.shimano.com/en/pdfs/si/5EU0A/SI-5EU0A-000-00-ENG.pdf#page=1) |
| [FD-1056-B](../data/components/shimano-fd-1056-b.json) | 15T | Existing band configuration preserved | [SI-55Z0B, July 1993, p. 1](https://si.shimano.com/en/pdfs/si/55Z0B/SI-55Z0B-000-00-ENG.pdf#page=1) |
| [FD-7970](../data/components/shimano-fd-7970.json) | 16T | Double/ten-speed; 43.5 mm chainline; maximum top gear 56T | [2011–2012 handbook, PDF p. 145 / printed p. 144](https://productinfo.shimano.com/pdfs/product/archive/2012_SPECIFICATION.pdf#page=145) |
| [FD-MC10](../data/components/shimano-fd-mc10.json) | 22T | Separate 8T maximum top-to-middle difference; 42T top gear | [1994 dealer manual, PDF/printed p. 31](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1994_Shimano_Bicycle_System_Component_Dealer_Product_Manual.pdf#page=31) |
| [FD-MC11](../data/components/shimano-fd-mc11.json) | 22T | Same explicitly shared front-derailleur capacity row | [1994 dealer manual, PDF/printed p. 31](https://na.s-tec.shimano.com/s3_assets/filelibrary/Catalogs/1990-2000_TSS_Manuals/1994_Shimano_Bicycle_System_Component_Dealer_Product_Manual.pdf#page=31) |
| [FD-6400-B](../data/components/shimano-fd-6400-b.json) | 14T | Existing band configuration preserved | [Original 1990 dealer manual, printed p. 20](https://www.disraeligears.co.uk/site/shimano_-_dealers_1990_product_manual_-_page_20.html) |

The 1994 Alivio table explicitly states **22T front maximum**, **8T top-middle maximum** and **42T top gear**. Its listed 42/34/24T crankset is not used to calculate an 18T derailleur maximum. The component's supported limit and one supplied crank configuration are different facts.

The FD-7970 number comes from the front-derailleur column, not the adjacent RD-7970 rear-derailleur table. The handbook identifies the brazed-on FD-7970-F assembly used by the existing record. The published 50–56T top-gear range establishes the 56T upper limit; it does not establish a smallest inner chainring.

## Other mounting and chainline gaps

- [FD-A416](../data/components/shimano-fd-a416.json): [SI-5ET0A, April 1998, p. 1](https://si.shimano.com/en/pdfs/si/5ET0A/SI-5ET0A-000-00-ENG.pdf#page=1) supplies a **43.5 mm chainline**, band/braze-on options and **28.6/31.8 mm** band sizes. These are available options, not a selected weighed mount. Its front maximum remains null: the reviewed front instructions do not state it, and a rear derailleur's front-difference limit is not substituted.
- [FD-CT10-C](../data/components/shimano-fd-ct10-c.json): [SI-F100C in the 1993 STI manual, PDF p. 10 / printed p. 9](https://na.s-tec.shimano.com/s3_assets/filelibrary/STI/1993-2012_STI/1993_Shimano_STI.pdf#page=10) explicitly gives a **28.6 mm clamp** in the exact C-variant column. The misleading row caption “Capacity” contains band diameters, not tooth counts. No maximum chainring difference or cable-route interpretation is inferred from that row.

## Deliberately unresolved weights

This batch adds specifications, not weights. The reviewed instructions generally do not publish masses, and mount options do not identify a weighed variant. The Alivio manual's MC10 mass remains attached only to MC10. The original 1990 page also repeats the 286 g CS-HG90 I-group cassette figure already documented in the record's manufacturer-source conflict; that repetition does not resolve the conflicting 325 g reference or justify replacing its null weight.
