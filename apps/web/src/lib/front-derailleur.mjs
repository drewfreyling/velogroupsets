export const frontDifferenceLabel = 'Maximum front chainring difference';

// Preserve Shimano's separate profile limits rather than choosing the larger one.
export function frontDifferenceText(specifications = {}) {
  const maximum = specifications.maximum_front_difference_teeth;
  if (maximum != null) return `${maximum}T`;
  const biopace = specifications.capacity_teeth_biopace ?? specifications.capacity_biopace_teeth;
  const round = specifications.capacity_teeth_round ?? specifications.capacity_round_chainrings_teeth;
  const profiles = [
    biopace != null ? `${biopace}T (Biopace)` : null,
    round != null ? `${round}T (round chainrings)` : null,
  ].filter(Boolean);
  return profiles.join('; ') || 'Not yet sourced';
}
