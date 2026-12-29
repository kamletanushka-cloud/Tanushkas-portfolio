// Formation system: every section is a function (t, i, n) -> transform.
// The SAME card meshes morph between formations as scroll progresses.
export function heroFormation(t) {
  // S-curve across the headline, entering bottom-left.
  const x = -7.2 + t * 14.4
  const y = -1.55 + Math.sin(t * Math.PI * 1.55 - 0.4) * 1.05 + t * 0.9
  // Depth: far at ends, very near camera around t=0.42 -> cards huge, then shrink away.
  const z = -3.4 + Math.exp(-Math.pow(t - 0.42, 2) / 0.045) * 2.5
  const scale = 0.5 + Math.exp(-Math.pow(t - 0.42, 2) / 0.06) * 0.55
  const rotZ = Math.cos(t * Math.PI * 1.55 - 0.4) * 0.38
  const rotY = -0.65 + t * 1.15
  return { pos: [x, y, z], rot: [0.06, rotY, rotZ], scale }
}
export const FORMATIONS = { hero: heroFormation }
