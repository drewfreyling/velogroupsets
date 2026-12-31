# Component comparison

The **Compare** page at `/compare/` shows up to four component records side by side. Use **Add to comparison** in catalogue results, groupset lists or component pages, then **Compare selected components**. The comparison page also searches the catalogue by model number, control-side model aliases, manufacturer and groupset, with a component-type filter. The picker shows up to twelve matching unselected records at a time.

The picker opens and focuses its first search input when entering the page, including saved/shared selections, reloads and browser Back/Forward restoration. Focus waits until the catalogue has loaded and the input is usable; recovering a failed initial catalogue request also focuses search. The picker can still be collapsed manually. Search or choose a type to see candidates. Adding a part returns focus to search; removing a part or clearing the comparison reopens search and moves focus there.

Selections use canonical component IDs. They persist in browser local storage under `velogroupsets-comparison`, independently of accounts, and can be removed with **Clear selection** or **Clear comparison**. If storage is blocked or full, selection still works on the current page. The comparison link carries the selected IDs, so it works without the sender's stored selection. **Copy comparison link** is a compact text button beside **Clear comparison**; both appear only with a selection. The read-only URL field appears only if automatic copying fails, receives focus and selects the URL for manual copying. A shared link reveals its selected public component IDs.

Duplicate IDs are removed, unavailable IDs are omitted with an explanation, and selection is limited to four. Individual components can be removed without clearing the rest. Failed catalogue/detail requests offer a retry; a partial load identifies the components that could not be loaded rather than presenting missing responses as unknown specifications.

## Reading a comparison

Columns retain model numbers as the component hyperlink text, with manufacturer and descriptive name adjacent. Rows show component types, groupsets, weights, complete weight descriptions, the union of recorded specification fields, technical documents and all source references. Modification dates are omitted from comparisons. Source links use the shared external-link presentation, new-tab behaviour and accessible name.

Unknown weights and fields say **Not yet sourced**. Numeric values retain their units, including millimetres and tooth counts; false inclusions remain **No**, and zero remains a numeric value. Crank BCD fields are combined into one comparable row, retaining a documented chainring mount where no numeric BCD applies. Hub skewer exclusions and single-control versus pair weight bases remain explicit. Values are not converted, added, divided or inferred across records. There is no lightest-part ranking or compatibility verdict.

Brake-caliper models with position references occupy one comparison slot and show separate front/rear weights and reference descriptions. Pair totals remain intact; a pair-only record has unknown position weights, and individual figures are never summed into a total. Each position’s configuration remains visible in the differences view.

Front derailleurs always show **Maximum front chainring difference**, including an explicit unknown when unresolved. Conditional Biopace and round-chainring limits retain their profile labels in this row. These values do not add rear cassette limits or imply compatibility with a particular crankset.

**Show only differences** hides equal specification rows while retaining weight descriptions, weight bases, skewer exclusions and source references. The tool permits different component types and explains that the numbers may describe different assemblies. Even matching model numbers can represent different configurations, so names and weight-reference descriptions remain visible.

The table has row/column headers and a labelled, keyboard-focusable horizontal scroll region. Its first column stays visible while scrolling. The page remains within the viewport on mobile, and colours/focus states use the shared light/dark theme tokens. Without JavaScript, an explanation links to the fully rendered catalogue; inactive selection buttons stay hidden.

## Delivery and verification

The tool runs in the browser using the existing static `/search-index.json` and canonical `/api/v1/components/<id>.json` files. Only selected detail records are downloaded, and successful responses are retained for the current page. Selection changes and type/search filters execute locally. There is no comparison API endpoint, new dependency, Worker handler, database, authentication requirement or infrastructure resource. Existing one-day static asset caching and CSP remain unchanged. The comparison page is included in the sitemap with a Git-derived `lastmod`; shared queries have the canonical `/compare/` URL.

The data can reflect different cached releases for up to one day, as documented in the [static API guide](api.md). Unknown or removed IDs are handled explicitly. Sharing records identifies a selection, not a permanently frozen historical snapshot.

Node tests cover selection validation, comparison rows, units, unknowns and reference bases. Playwright covers selection/navigation, persistence, filtering, shared URLs, limits, differences, source links, storage/clipboard restrictions, request retry, responsive layouts, dark mode and the no-JavaScript fallback on desktop/mobile Chromium. Known/unknown weights and equal/different position cells use explicit synthetic API payloads so these checks test presentation and interaction rather than manufacturer facts. The separate production suite verifies static data reads with community features enabled and uploads disabled. Website deployment remains manual and gated by CI.
