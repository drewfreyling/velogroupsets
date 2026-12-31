import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normaliseSelection,
  comparisonUrl,
  comparisonRows,
  formatSpecification,
} from '../apps/web/src/lib/comparison.mjs';
import { frontDifferenceText } from '../apps/web/src/lib/front-derailleur.mjs';

test('front chainring differences preserve doubles, triples, profile limits and explicit unknowns', () => {
  const records = [
    { type: 'front-derailleur', specifications: { maximum_front_difference_teeth: 16 } },
    { type: 'front-derailleur', specifications: { maximum_front_difference_teeth: 22 } },
    {
      type: 'front-derailleur',
      specifications: {
        maximum_front_difference_teeth: null,
        capacity_biopace_teeth: 24,
        capacity_round_chainrings_teeth: 26,
      },
    },
    { type: 'front-derailleur', specifications: { maximum_front_difference_teeth: null } },
  ];
  const rows = comparisonRows(
    records,
    records.map(() => ({})),
  );
  const difference = rows.find((row) => row.id === 'maximum_front_difference_teeth');
  assert.equal(difference.label, 'Maximum front chainring difference');
  assert.deepEqual(difference.values, [
    '16T',
    '22T',
    '24T (Biopace); 26T (round chainrings)',
    'Not yet sourced',
  ]);
  assert.equal(
    frontDifferenceText({ capacity_teeth_biopace: 20, capacity_teeth_round: 22 }),
    '20T (Biopace); 22T (round chainrings)',
  );
  assert.equal(frontDifferenceText(), 'Not yet sourced');
  assert.equal(
    rows.some((row) => row.id === 'maximum_sprocket_teeth'),
    false,
  );
});

test('shareable selections retain order, deduplicate, reject unsafe IDs and cap at four', () => {
  const input = ['shimano-a', 'shimano-a', '../private', 'bad,query', 0, 'b', 'c', 'd', 'e'];
  assert.deepEqual(normaliseSelection(input), ['shimano-a', 'b', 'c', 'd']);
  assert.deepEqual(normaliseSelection({ id: 'a' }), []);
  assert.equal(comparisonUrl([]), '/compare/');
  const url = new URL(comparisonUrl(['shimano-a', 'b']), 'https://example.test');
  assert.equal(url.searchParams.get('ids'), 'shimano-a,b');
});

test('specification formatting preserves zero, unknowns, exclusions and measurement units', () => {
  assert.equal(formatSpecification('maximum_front_difference_teeth', 0), '0T');
  assert.equal(formatSpecification('crank_length_mm', 170), '170 mm');
  assert.equal(formatSpecification('chainrings_teeth', [50, 34]), '50 / 34T');
  assert.equal(formatSpecification('includes_bottom_bracket', false), 'No');
  assert.equal(formatSpecification('cage', null), 'Not yet sourced');
});

test('comparison rows keep configurations contextual and compare the union without mutating facts', () => {
  const records = [
    {
      type: 'crankset',
      weight_g: 600,
      weight_description: '170 mm, 50/34T; excludes BB',
      last_modified: '2026-01-01',
      specifications: { bolt_circle_diameter_mm: 110, includes_bottom_bracket: false },
    },
    {
      type: 'crankset',
      weight_g: null,
      weight_description: '175 mm reference awaiting weight',
      last_modified: '2026-01-01',
      specifications: {
        bolt_circle_diameters_mm: [110],
        includes_bottom_bracket: false,
        crank_length_mm: 175,
      },
    },
  ];
  const before = structuredClone(records);
  const rows = comparisonRows(
    records,
    records.map(() => ({ typeName: 'Crankset', groupsets: 'Example' })),
  );
  assert.deepEqual(rows.find((r) => r.id === 'bcd').values, ['110 mm', '110 mm']);
  assert.equal(rows.find((r) => r.id === 'bcd').different, false);
  assert.deepEqual(rows.find((r) => r.id === 'weight').values, ['600 g', 'Not yet sourced']);
  assert.equal(rows.find((r) => r.id === 'weight-reference').context, true);
  assert.deepEqual(rows.find((r) => r.id === 'crank_length_mm').values, ['Not yet sourced', '175 mm']);
  assert.deepEqual(records, before);
});

test('single controls and pairs remain distinct and missing rear derailleur limits stay explicit', () => {
  const records = [
    {
      type: 'shifters',
      weight_g: 100,
      weight_description: 'Single control',
      specifications: { weight_basis: 'Single' },
    },
    {
      type: 'shifters',
      weight_g: 200,
      weight_description: 'Two controls',
      specifications: { weight_basis: 'Pair' },
    },
    { type: 'rear-derailleur', weight_g: null, weight_description: 'Unknown', specifications: {} },
  ];
  const rows = comparisonRows(
    records,
    records.map(() => ({ typeName: 'Example', groupsets: 'Example' })),
  );
  assert.deepEqual(rows.find((r) => r.id === 'weight_basis').values, [
    'Single right-hand control',
    'Left and right pair',
    'Not yet sourced',
  ]);
  for (const key of [
    'total_capacity_teeth',
    'maximum_sprocket_teeth',
    'minimum_sprocket_teeth',
    'maximum_front_difference_teeth',
  ]) {
    assert.deepEqual(rows.find((r) => r.id === key).values, [
      'Not yet sourced',
      'Not yet sourced',
      'Not yet sourced',
    ]);
  }
});

test('caliper models compare position references without dividing or inventing pair weights', () => {
  const positioned = (rear) => ({
    type: 'brake-calipers',
    weight_g: null,
    weight_description: 'Separate references',
    specifications: { weight_basis: 'Pair' },
    position_weights: {
      front: { weight_g: 182, weight_description: 'Front with pads and bolts' },
      rear: { weight_g: rear, weight_description: 'Rear with pads and bolts' },
    },
  });
  const records = [
    positioned(178),
    positioned(180),
    {
      type: 'brake-calipers',
      weight_g: 379,
      weight_description: 'Published pair',
      specifications: { weight_basis: 'Pair' },
    },
  ];
  const rows = comparisonRows(
    records,
    records.map(() => ({ typeName: 'Brake Calipers', groupsets: 'Example' })),
  );
  const row = (id) => rows.find((r) => r.id === id);
  assert.deepEqual(row('weight').values, [
    'Front and rear listed separately',
    'Front and rear listed separately',
    '379 g',
  ]);
  assert.deepEqual(row('front-weight').values, ['182 g', '182 g', 'Not yet sourced']);
  assert.deepEqual(row('rear-weight').values, ['178 g', '180 g', 'Not yet sourced']);
  assert.equal(row('rear-weight').different, true);
  assert.equal(row('front-weight-reference').context, true);
  assert.equal(row('rear-weight-reference').context, true);
  assert.equal(
    comparisonRows(records.slice(0, 2), [{}, {}]).find((r) => r.id === 'front-weight').different,
    false,
  );
});
