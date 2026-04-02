// Shared terrain for both visual rendering and physics colliders.
// Round Penang-inspired island with central Penang Hill.

export const ISLAND_CX = 0
export const ISLAND_CZ = -12
export const ISLAND_R = 20
export const WATER_Y = -1

function noise(x, z) {
  return Math.sin(x * 0.3) * Math.cos(z * 0.25) * 0.7 + Math.sin(x * 0.15 + z * 0.1) * 1
}

export function random(x, z) {
  const n = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453
  return n - Math.floor(n)
}

export function getHeight(x, z) {
  const dx = x - ISLAND_CX, dz = z - ISLAND_CZ
  const dist = Math.sqrt(dx * dx + dz * dz)
  if (dist > ISLAND_R + 2) return -4
  if (dist > ISLAND_R - 1) return Math.floor(Math.max(-2, (1 - (dist - ISLAND_R + 1) / 3) * 1))
  const nd = dist / (ISLAND_R * 0.55)
  const hill = Math.max(0, 1 - nd * nd) * 5
  return Math.floor(Math.max(0, hill + noise(x, z)))
}

export function blockType(x, z) {
  const dx = x - ISLAND_CX, dz = z - ISLAND_CZ
  const dist = Math.sqrt(dx * dx + dz * dz)
  const h = getHeight(x, z)
  if (dist > ISLAND_R + 2) return 'water'
  if (h <= WATER_Y) return 'water'
  if (h <= 0 || dist > ISLAND_R - 2) return 'sand'
  return 'grass'
}
