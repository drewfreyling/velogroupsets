import {
  comparisonLimit,
  comparisonUrl,
  normaliseSelection,
  comparisonRows,
  comparisonStorageKey,
} from '../lib/comparison.mjs';
import { readSelection, saveSelection } from './comparison-state';

const element = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const query = element<HTMLInputElement>('comparison-query');
const type = element<HTMLSelectElement>('comparison-type');
const differences = element<HTMLInputElement>('comparison-differences');
const picker = element<HTMLDetailsElement>('comparison-picker');
const metadata = new Map<string, any>();
const details = new Map<string, Promise<any>>();
let index: any[] = [],
  ready = false,
  version = 0;
const focusSearch = () => {
  picker.open = true;
  query.focus();
};

function node<K extends keyof HTMLElementTagNameMap>(tag: K, text = '', className = '') {
  const result = document.createElement(tag);
  result.textContent = text;
  result.className = className;
  return result;
}
function externalLink(url: string, title: string) {
  // Clone the shared Astro component so arrows and accessible names stay aligned.
  try {
    if (new URL(url).protocol !== 'https:') return node('span', title);
  } catch {
    return node('span', title);
  }
  const fragment = (element('comparison-external-link') as HTMLTemplateElement).content.cloneNode(
    true,
  ) as DocumentFragment;
  const link = fragment.querySelector('a')!;
  link.href = url;
  link.querySelector('[data-link-label]')!.textContent = title;
  return fragment;
}
function showError(message: string) {
  element('comparison-error').textContent = message;
  element('comparison-error').hidden = !message;
  element('comparison-retry').hidden = !message;
}
function renderSearch() {
  const selected = readSelection();
  const words = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = index.filter(
    (item) =>
      !selected.includes(item.id) &&
      (!type.value || item.type === type.value) &&
      words.every((word) => item.search.includes(word)),
  );
  element('comparison-search-status').textContent = matches.length
    ? `Showing ${Math.min(12, matches.length)} of ${matches.length} matching components${selected.length === comparisonLimit ? '. Remove a selected component to add another.' : '.'}`
    : 'No components match these filters, or all matches are already selected.';
  const list = element('comparison-results');
  list.replaceChildren();
  if (!words.length && !type.value) {
    element('comparison-search-status').textContent =
      'Search by model number, manufacturer or groupset, or choose a component type.';
    return;
  }
  for (const item of matches.slice(0, 12)) {
    const li = node('li', '', 'flex flex-wrap items-center justify-between gap-3 py-4');
    const description = node('div', '', 'min-w-0 flex-1 basis-48');
    const link = node('a', item.model, 'text-link break-words font-mono font-semibold');
    link.href = item.url;
    description.append(
      link,
      node('p', `${item.manufacturer} · ${item.name}`, 'mt-1 text-sm text-muted'),
      node('p', item.typeName, 'text-sm text-muted'),
    );
    const add = node(
      'button',
      'Add to comparison',
      'comparison-toggle rounded-lg border border-line px-3 py-2 text-sm font-semibold',
    );
    add.type = 'button';
    add.disabled = selected.length >= comparisonLimit;
    add.setAttribute('aria-label', `Add ${item.model} to comparison`);
    add.addEventListener('click', () => {
      const current = readSelection();
      if (!current.includes(item.id) && current.length < comparisonLimit) {
        saveSelection([...current, item.id]);
        query.focus();
      }
    });
    li.append(description, add);
    list.append(li);
  }
}
function renderChosen(ids: string[]) {
  const chosen = element('comparison-chosen');
  chosen.replaceChildren();
  for (const id of ids) {
    const item = metadata.get(id);
    const li = node('li', '', 'flex items-center gap-3 rounded-xl border border-line bg-selected px-4 py-3');
    const remove = node('button', 'Remove', 'text-link text-sm');
    remove.type = 'button';
    remove.setAttribute('aria-label', `Remove ${item.model} from comparison`);
    remove.setAttribute('aria-describedby', `chosen-${id}-description`);
    remove.addEventListener('click', () => {
      saveSelection(readSelection().filter((value) => value !== id));
      focusSearch();
    });
    const description = node('div', '', 'min-w-0');
    const name = node('p', item.name, 'mt-1 text-sm text-muted');
    name.id = `chosen-${id}-description`;
    description.append(
      node('span', `${item.manufacturer} ${item.model}`, 'break-words font-mono text-sm'),
      name,
    );
    li.append(description, remove);
    chosen.append(li);
  }
}
function applyDifferences() {
  const rows = [...element('comparison-table').querySelectorAll<HTMLElement>('tr[data-different]')];
  const active = differences.checked && !differences.disabled;
  for (const row of rows)
    row.hidden = active && row.dataset.different === 'false' && row.dataset.context !== 'true';
  element('comparison-identical').hidden = !active || rows.some((row) => row.dataset.different === 'true');
}
function renderTable(records: any[]) {
  const metas = records.map((record) => metadata.get(record.id));
  const table = node('table');
  const caption = node('caption', 'Component specifications and source references', 'sr-only');
  const head = node('thead'),
    headings = node('tr');
  const first = node('th', 'Specification');
  first.scope = 'col';
  headings.append(first);
  for (const item of metas) {
    const cell = node('th');
    cell.scope = 'col';
    const link = node('a', item.model, 'text-link break-words font-mono text-lg');
    link.href = item.url;
    cell.append(
      link,
      node('p', item.manufacturer, 'mt-2 text-sm font-normal text-muted'),
      node('p', item.name, 'mt-1 text-sm font-normal text-muted'),
    );
    headings.append(cell);
  }
  head.append(headings);
  const body = node('tbody');
  for (const row of comparisonRows(records, metas)) {
    const tr = node('tr');
    tr.dataset.different = String(row.different);
    tr.dataset.context = String(row.context);
    const label = node('th', row.label);
    label.scope = 'row';
    tr.append(label);
    for (const value of row.values) tr.append(node('td', value));
    body.append(tr);
  }
  for (const kind of ['technical', 'sources']) {
    const tr = node('tr'),
      label = node('th', kind === 'technical' ? 'Technical specification' : 'Source references');
    label.scope = 'row';
    tr.append(label);
    for (const record of records) {
      const td = node('td');
      if (kind === 'technical')
        td.append(
          record.technical_document
            ? externalLink(record.technical_document.url, record.technical_document.title)
            : node('span', 'No technical document linked'),
        );
      else {
        const disclosure = node('details'),
          summary = node(
            'summary',
            `View ${record.sources.length} source${record.sources.length === 1 ? '' : 's'}`,
            'cursor-pointer text-link',
          );
        const list = node('ul', '', 'mt-3 space-y-3');
        for (const source of record.sources) {
          const li = node('li');
          li.append(externalLink(source.url, source.title));
          list.append(li);
        }
        disclosure.append(summary, list);
        td.append(disclosure);
      }
      tr.append(td);
    }
    body.append(tr);
  }
  table.append(caption, head, body);
  element('comparison-table').replaceChildren(table);
  element('comparison-table').hidden = false;
  element('comparison-mixed-types').hidden = new Set(records.map((record) => record.type)).size < 2;
  differences.disabled = records.length < 2;
  element('comparison-cage-help').hidden = !records.some((record) => record.type === 'rear-derailleur');
  applyDifferences();
}
async function component(id: string) {
  if (!details.has(id))
    details.set(
      id,
      fetch(`/api/v1/components/${encodeURIComponent(id)}.json`)
        .then(async (response) => {
          if (!response.ok) throw new Error('Component request failed');
          const payload = await response.json();
          if (
            payload.data?.id !== id ||
            payload.data.type !== metadata.get(id).type ||
            !Array.isArray(payload.data.sources) ||
            typeof payload.data.weight_description !== 'string' ||
            !(
              payload.data.weight_g === null ||
              (typeof payload.data.weight_g === 'number' && payload.data.weight_g > 0)
            )
          ) {
            throw new Error('Invalid component response');
          }
          return payload.data;
        })
        .catch((error) => {
          details.delete(id);
          throw error;
        }),
    );
  return details.get(id)!;
}
async function renderSelection() {
  const run = ++version;
  const ids = readSelection().filter((id) => metadata.has(id));
  // Keep invalid or removed catalogue IDs out of saved/shareable selections.
  if (ids.length !== readSelection().length) {
    saveSelection(ids);
    return;
  }
  history.replaceState(null, '', comparisonUrl(ids));
  (element('comparison-link') as HTMLInputElement).value = new URL(comparisonUrl(ids), location.origin).href;
  element('comparison-sharing').hidden = true;
  element('comparison-copy').hidden = !ids.length;
  element('comparison-clear-all').hidden = !ids.length;
  if (!ids.length) picker.open = true;
  element('comparison-copy-status').textContent = '';
  element('comparison-copy-status').hidden = true;
  element('comparison-table').hidden = true;
  element('comparison-mixed-types').hidden = true;
  element('comparison-cage-help').hidden = true;
  element('comparison-identical').hidden = true;
  differences.disabled = true;
  renderChosen(ids);
  renderSearch();
  showError('');
  element('comparison-status').textContent =
    `${ids.length} of ${comparisonLimit} components selected.${ids.length ? ' Loading specifications…' : ' Add components above or select them from the catalogue.'}`;
  if (!ids.length) return;
  const results = await Promise.allSettled(ids.map(component));
  if (run !== version) return; // Ignore an older request after selection changes.
  const records = results.flatMap((result) => (result.status === 'fulfilled' ? [result.value] : []));
  const failed = ids.filter((id, i) => results[i].status === 'rejected').map((id) => metadata.get(id).model);
  if (records.length) renderTable(records);
  element('comparison-status').textContent =
    `${ids.length} of ${comparisonLimit} components selected. ${records.length} loaded.`;
  if (failed.length)
    showError(
      `Could not load specifications for ${failed.join(', ')}. Try again or remove those components.`,
    );
}
function restoreSelection() {
  const params = new URLSearchParams(location.search);
  const requested = params.has('ids')
    ? (params.get('ids') || '').slice(0, 20000).split(',')
    : readSelection();
  const valid = requested.filter((id) => metadata.has(id));
  const ids = normaliseSelection(valid);
  element('comparison-notice').textContent = requested.some((id) => id && !metadata.has(id))
    ? 'Some components in the link are unavailable and were omitted.'
    : new Set(valid).size > comparisonLimit
      ? `Only the first ${comparisonLimit} components are shown.`
      : '';
  saveSelection(ids);
  focusSearch();
}
async function initialise() {
  element('comparison-fallback').hidden = true;
  showError('');
  element('comparison-retry').hidden = true;
  if (ready) {
    await renderSelection();
    return;
  }
  element('comparison-loading').hidden = false;
  try {
    const response = await fetch('/search-index.json');
    if (!response.ok) throw new Error('Catalogue unavailable');
    index = (await response.json()).map((item: any) => ({
      ...item,
      search:
        `${item.model} ${(item.models || []).join(' ')} ${item.name} ${item.manufacturer} ${item.groupsets}`.toLowerCase(),
    }));
    for (const item of index) metadata.set(item.id, item);
    element('comparison-controls').hidden = false;
    ready = true;
    restoreSelection();
  } catch {
    showError('Could not load the component catalogue. Try again.');
  } finally {
    element('comparison-loading').hidden = true;
  }
}
element('comparison-search').addEventListener('submit', (event) => {
  event.preventDefault();
  renderSearch();
});
query.addEventListener('input', renderSearch);
type.addEventListener('change', renderSearch);
differences.addEventListener('change', applyDifferences);
element('comparison-clear-all').addEventListener('click', () => {
  saveSelection([]);
  focusSearch();
});
element('comparison-copy').addEventListener('click', async () => {
  const input = element<HTMLInputElement>('comparison-link');
  const link = input.value;
  try {
    await navigator.clipboard.writeText(link);
    if (input.value !== link || element('comparison-copy').hidden) return;
    element('comparison-sharing').hidden = true;
    element('comparison-copy-status').textContent = 'Comparison link copied.';
  } catch {
    if (input.value !== link || element('comparison-copy').hidden) return;
    element('comparison-sharing').hidden = false;
    input.focus();
    input.select();
    element('comparison-copy-status').textContent = 'Select and copy the comparison link below.';
  }
  element('comparison-copy-status').hidden = false;
});
element('comparison-retry').addEventListener('click', initialise);
window.addEventListener('comparisonchange', () => {
  if (ready) void renderSelection();
});
window.addEventListener('popstate', () => {
  if (ready) restoreSelection();
});
window.addEventListener('pageshow', (event) => {
  if (event.persisted && ready) focusSearch();
});
window.addEventListener('storage', (event) => {
  if (ready && (event.key === comparisonStorageKey || event.key === null)) void renderSelection();
});
void initialise();
