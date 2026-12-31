import { normaliseSelection, comparisonStorageKey } from '../lib/comparison.mjs';

let memory: string[] = [];
let storageAvailable = true;
export function readSelection(): string[] {
  if (storageAvailable)
    try {
      const saved = localStorage.getItem(comparisonStorageKey);
      try {
        memory = normaliseSelection(JSON.parse(saved || '[]'));
      } catch {
        memory = [];
      } // A malformed value can be replaced by the next choice.
    } catch {
      storageAvailable = false;
    }
  return [...memory];
}
export function saveSelection(ids: string[]) {
  memory = normaliseSelection(ids);
  if (storageAvailable)
    try {
      localStorage.setItem(comparisonStorageKey, JSON.stringify(memory));
    } catch {
      storageAvailable = false;
    }
  window.dispatchEvent(new Event('comparisonchange'));
}
