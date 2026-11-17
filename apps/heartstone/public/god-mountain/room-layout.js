export const roomRadius = 9.25;
export const walkRadius = 8.73;
export const cameraBoundary = roomRadius - .14;
export const lookoutRail = 7.08;
export const roadcutRail = 6.36;

const bays = [
  ['Mineral', .85],
  ['Element', -.85],
  ['Animal', 2.31],
  ['Plant', -2.31],
];

export function positionExhibits(roster, rail = Infinity) {
  const positions = new Map();
  for (const [kind, midpoint] of bays) {
    const exhibits = roster.filter(entry => entry.kind === kind);
    for (const [index, exhibit] of exhibits.entries()) {
      const angle = midpoint + (index - (exhibits.length - 1)/2)*.175;
      const forward = Math.cos(angle);
      const radius = forward > 0 ? Math.min(7.30, (rail-.74)/forward) : 7.30;
      positions.set(exhibit, { x: Math.sin(angle)*radius, z: forward*radius });
    }
  }
  return positions;
}

export function canWalkLookout(x, z, rail) {
  return x*x + z*z <= walkRadius**2 && z <= rail - .24;
}
