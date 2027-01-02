# Shimano rear-derailleur sample weights

Reviewed on **2 January 2027**. Fills **ten existing unknown weights** from identified photographed examples in Disraeli Gears. Each is labelled an **Independent published sample**, using the existing [weight-guideline](weights-guidelines.md#recording-a-weight) fields. Manufacturer limits, cage codes, speeds, identities and memberships remain unchanged.

| Model                                                      |    Weight | Identifying sample reference                                     | Pulley centres |
| ---------------------------------------------------------- | --------: | ---------------------------------------------------------------- | -------------: |
| [RD-6101](../data/components/shimano-rd-6101.json)         | **250 g** | Black 600 GS long-cage example; publisher dates it 1977, code BI |          75 mm |
| [RD-6210](../data/components/shimano-rd-6210.json)         | **243 g** | 600 EX GS Arabesque long-cage example; 1981, code FC             |          70 mm |
| [RD-5001-LS](../data/components/shimano-rd-5001-ls.json)   | **194 g** | Santé LS example; 1987, code LL                                  |          56 mm |
| [RD-M739-SGS](../data/components/shimano-rd-m739-sgs.json) | **251 g** | Exact Deore XT SGS example; 1996, code UA                        |          87 mm |
| [RD-T300](../data/components/shimano-rd-t300.json)         | **343 g** | Nexave T300 example; 2007, code FC                               |          96 mm |
| [RD-C600](../data/components/shimano-rd-c600.json)         | **445 g** | Original Nexave C600 example; 2001, code ZF                      |          69 mm |
| [RD-C505](../data/components/shimano-rd-c505.json)         | **392 g** | Original Nexave C500-family C505 example; 2003, code BI          |          69 mm |
| [RD-M410](../data/components/shimano-rd-m410.json)         | **301 g** | Black M410 L example; 2012, code KG                              |          81 mm |
| [RD-M310](../data/components/shimano-rd-m310.json)         | **311 g** | Black M310 L example; publisher tentatively says 2017?, code PD  |          65 mm |
| [RD-F700-SS](../data/components/shimano-rd-f700-ss.json)   | **265 g** | Exact Capreo SS example; 2008, code GK                           |          49 mm |

## Source evidence

The original public component pages were retrieved and reviewed. Each directly pairs a **Model no.**, **Weight** and **Pulley centre to centre** value with the photographed example:

- [600 GS black, 6101](https://www.disraeligears.co.uk/site/shimano_600_gs_black_derailleur_6101.html) and [600 EX GS Arabesque, 6210](https://www.disraeligears.co.uk/site/shimano_600_ex_gs_arabesque_derailleur_6210.html).
- [Santé 5001 LS](https://www.disraeligears.co.uk/site/shimano_sante_derailleur_5001_ls.html) and [Deore XT M739 SGS](https://www.disraeligears.co.uk/site/shimano_deore_xt_derailleur_m739_sgs.html).
- [Nexave T300](https://www.disraeligears.co.uk/site/shimano_nexave_t300_derailleur.html), [C600](https://www.disraeligears.co.uk/site/shimano_nexave_c600_derailleur.html) and [C505](https://www.disraeligears.co.uk/site/shimano_nexave_c500_c505_derailleur.html).
- [Black Alivio M410 L](https://www.disraeligears.co.uk/site/shimano_alivio_black_m410_l_derailleur.html) and [black Altus M310 L](https://www.disraeligears.co.uk/site/shimano_altus_black_m310_l_derailleur.html).
- [Capreo F700 SS](https://www.disraeligears.co.uk/site/shimano_capreo_f700_ss_derailleur.html).

These are the published sample **Weight** references, not Shimano average-weight claims. The years/date codes describe the examples as identified by the publisher; they are not publication or weighing dates. M310's tentative date remains tentative. Scale resolution is not supplied. No production tolerance or average across specimens is inferred.

For the selected M410/M310 examples, **L denotes the black finish**, rather than a cage code. The catalogue retains its manufacturer-sourced **SGS** and **Smart Cage** fields respectively. Other finishes are separate specimens, not extra measurements to average into the chosen references. Likewise, T300 retains the unusual factory **MGS** code, and C600/C505 retain **Smart**; source photographs and pulley spacing do not relabel them as GS or SGS.

## Preserved manufacturer facts

This review uses the sample pages for mass and identifying pulley spacing. It does not copy their secondary-source compatibility figures, sample years or introduction dates into the existing factory specifications. In particular:

- The older 600/600 EX pages' secondary-source limits do not overwrite the dated manufacturer catalogue references already retained for RD-6101 and RD-6210.
- Nexave C505's independent capacity figure does not replace its current manufacturer-sourced limit. Original eight-speed LinkGlide remains distinct from modern LINKGLIDE/CUES.
- The Capreo author's visual comparisons with Tiagra do not establish a model equivalence or change the factory 26T/17T limits.
- RD-5001-LS's mass is not copied to RD-5000, nor is the M739 SGS figure applied to generic or other-cage records.

The [M737 GS example](https://www.disraeligears.co.uk/site/shimano_deore_xt_derailleur_m737_gs.html) is described by its publisher as “thoroughly abused”. Its canonical weight remains unknown pending a better-conditioned reference. No data record is changed for that deferred sample.

## Scope and checks

Only these ten null weights, their identifying weight descriptions, existing `weight_source_type` / `weight_reference_pulley_spacing_mm` fields and appended citations change. All earlier positive weights, specification values, primary documents, source prefixes, model identities and memberships are preserved. No new field vocabulary, schema, model or groupset is added. Totals remain **eight manufacturers, 395 groupsets and 3,495 components**. No source photographs or document bytes are committed.

Validation covers catalogue schemas/relationships, catalogue unit tests, formatting, documentation and baseline preservation. The committed static build is checked for the ten references in HTML/API/search/comparison, exact source links and sample labels, unchanged limits/inventories and Git-derived component/parent/sitemap dates. Catalogue fact assertions stay outside Playwright; website deployment remains manual.
