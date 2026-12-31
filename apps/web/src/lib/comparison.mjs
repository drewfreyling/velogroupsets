import { frontDifferenceLabel, frontDifferenceText } from './front-derailleur.mjs';

export const comparisonLimit = 4;
export const comparisonStorageKey = 'velogroupsets-comparison';

export function normaliseSelection(value) {
  if (!Array.isArray(value)) return [];
  return [
    ...new Set(
      value.filter(
        (id) => typeof id === 'string' && id.length <= 200 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id),
      ),
    ),
  ].slice(0, comparisonLimit);
}

export const comparisonUrl = (ids) => {
  const selected = normaliseSelection(ids);
  return `/compare/${selected.length ? '?' + new URLSearchParams({ ids: selected.join(',') }) : ''}`;
};

const labels = {
  total_capacity_teeth: 'Total capacity',
  maximum_sprocket_teeth: 'Largest sprocket',
  minimum_sprocket_teeth: 'Smallest sprocket',
  maximum_front_difference_teeth: 'Front chainring tooth difference',
  cage: 'Cage code',
  chainrings_teeth: 'Chainrings',
  crank_length_mm: 'Crank length',
  rear_speeds: 'Rear speeds',
  front_speeds: 'Front speeds',
  weight_basis: 'Weight basis',
  sprocket_range: 'Sprocket range',
  sprockets_teeth: 'Sprocket teeth',
  includes_bottom_bracket: 'Includes bottom bracket',
  includes_mounting_hardware: 'Includes mounting hardware',
};
export const specificationLabel = (key) =>
  labels[key] ||
  key
    .replace(/_mm$/, '')
    .replaceAll('_', ' ')
    .replace(/^./, (character) => character.toUpperCase());

export function formatSpecification(key, value) {
  if (value == null || value === '' || (Array.isArray(value) && !value.length)) return 'Not yet sourced';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  const text = Array.isArray(value)
    ? value.map((v) => formatSpecification('', v)).join(' / ')
    : String(value);
  if (key.endsWith('_mm')) return `${text} mm`;
  if (key.endsWith('_teeth')) return `${text}T`;
  if (key.endsWith('_g') && typeof value === 'number') return `${text} g`;
  return text;
}

// A row compares the recorded reference, never an estimated or normalised mass.
export function comparisonRows(records, metadata) {
  const row = (id, label, values, context = false) => ({
    id,
    label,
    values,
    context,
    different: new Set(values).size > 1,
  });
  const rows = [
    row(
      'type',
      'Component type',
      metadata.map((m) => m.typeName),
    ),
    row(
      'groupsets',
      'Groupsets',
      metadata.map((m) => m.groupsets),
    ),
    row(
      'weight',
      'Weight',
      records.map((r) =>
        r.weight_g == null
          ? r.position_weights
            ? 'Front and rear listed separately'
            : 'Not yet sourced'
          : `${r.weight_g} g`,
      ),
    ),
    row(
      'weight-reference',
      'Weight configuration and source notes',
      records.map((r) => r.weight_description),
      true,
    ),
  ];
  if (records.some((r) => r.position_weights)) {
    for (const position of ['front', 'rear']) {
      const label = position === 'front' ? 'Front' : 'Rear';
      rows.push(
        row(
          `${position}-weight`,
          `${label} caliper weight`,
          records.map((r) => {
            const grams = r.position_weights?.[position]?.weight_g;
            return grams == null ? 'Not yet sourced' : `${grams} g`;
          }),
        ),
      );
      rows.push(
        row(
          `${position}-weight-reference`,
          `${label} caliper reference`,
          records.map((r) => r.position_weights?.[position]?.weight_description || 'Not yet sourced'),
          true,
        ),
      );
    }
  }
  if (records.some((r) => r.weight_excludes_skewers != null))
    rows.push(
      row(
        'skewers',
        'Excludes skewers',
        records.map((r) =>
          r.weight_excludes_skewers == null ? 'Not applicable' : r.weight_excludes_skewers ? 'Yes' : 'No',
        ),
        true,
      ),
    );
  const keys = new Set(records.flatMap((r) => Object.keys(r.specifications || {})));
  if (records.some((r) => r.type === 'rear-derailleur')) {
    for (const key of [
      'total_capacity_teeth',
      'maximum_sprocket_teeth',
      'minimum_sprocket_teeth',
      'maximum_front_difference_teeth',
    ])
      keys.add(key);
  }
  const hasFrontDerailleur = records.some((r) => r.type === 'front-derailleur');
  if (hasFrontDerailleur) keys.add('maximum_front_difference_teeth');
  if (records.some((r) => r.type === 'crankset')) {
    rows.push(
      row(
        'bcd',
        'BCD / chainring mount',
        records.map((r) => {
          if (r.type !== 'crankset') return 'Not applicable';
          const s = r.specifications || {};
          const bcd = s.bolt_circle_diameters_mm ?? s.bolt_circle_diameter_mm;
          return bcd != null ? formatSpecification('bcd_mm', bcd) : s.chainring_mount || 'Not yet sourced';
        }),
      ),
    );
  }
  for (const key of ['bolt_circle_diameters_mm', 'bolt_circle_diameter_mm', 'chainring_mount'])
    keys.delete(key);
  for (const key of [...keys].sort())
    rows.push(
      row(
        key,
        key === 'maximum_front_difference_teeth' && hasFrontDerailleur
          ? frontDifferenceLabel
          : specificationLabel(key),
        records.map((r) => {
          if (key === 'maximum_front_difference_teeth' && r.type === 'front-derailleur')
            return frontDifferenceText(r.specifications);
          const value = r.specifications?.[key];
          if (key === 'weight_basis' && value === 'Pair') {
            if (r.position_weights) return 'Front and rear listed separately';
            return r.type === 'brake-calipers' || r.type === 'disc-brake-caliper'
              ? 'Front and rear pair'
              : 'Left and right pair';
          }
          if (key === 'weight_basis' && value === 'Single' && r.type === 'shifters')
            return 'Single right-hand control';
          return formatSpecification(key, value);
        }),
        key === 'weight_basis',
      ),
    );
  return rows;
}
