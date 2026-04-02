import * as THREE from 'three'

/**
 * Generates authentic 16x16 Minecraft-style textures using Canvas2D.
 * No external files needed — pure procedural pixel art.
 */

function createCanvas(size = 16) {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  return canvas
}

function randomShade(base, variance = 20) {
  const offset = Math.floor(Math.random() * variance * 2) - variance
  return Math.max(0, Math.min(255, base + offset))
}

function makeTexture(canvas) {
  const tex = new THREE.CanvasTexture(canvas)
  tex.magFilter = THREE.NearestFilter
  tex.minFilter = THREE.NearestFilter
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

// ===== GRASS TOP =====
export function generateGrassTop() {
  const canvas = createCanvas()
  const ctx = canvas.getContext('2d')
  for (let x = 0; x < 16; x++) {
    for (let y = 0; y < 16; y++) {
      const g = randomShade(120, 30)
      const r = randomShade(50, 15)
      const b = randomShade(30, 10)
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`
      ctx.fillRect(x, y, 1, 1)
    }
  }
  return makeTexture(canvas)
}

// ===== DIRT =====
export function generateDirt() {
  const canvas = createCanvas()
  const ctx = canvas.getContext('2d')
  for (let x = 0; x < 16; x++) {
    for (let y = 0; y < 16; y++) {
      const r = randomShade(134, 20)
      const g = randomShade(96, 15)
      const b = randomShade(67, 12)
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`
      ctx.fillRect(x, y, 1, 1)
    }
  }
  // Random darker dirt spots
  for (let i = 0; i < 8; i++) {
    const sx = Math.floor(Math.random() * 14)
    const sy = Math.floor(Math.random() * 14)
    ctx.fillStyle = `rgb(${randomShade(100, 10)}, ${randomShade(70, 8)}, ${randomShade(45, 8)})`
    ctx.fillRect(sx, sy, 2, 2)
  }
  return makeTexture(canvas)
}

// ===== GRASS SIDE =====
export function generateGrassSide() {
  const canvas = createCanvas()
  const ctx = canvas.getContext('2d')
  // Top 3 rows: grass green
  for (let x = 0; x < 16; x++) {
    for (let y = 0; y < 3; y++) {
      const g = randomShade(120, 25)
      ctx.fillStyle = `rgb(${randomShade(50, 10)}, ${g}, ${randomShade(25, 8)})`
      ctx.fillRect(x, y, 1, 1)
    }
  }
  // Transition row
  for (let x = 0; x < 16; x++) {
    const isGrass = Math.random() > 0.5
    if (isGrass) {
      ctx.fillStyle = `rgb(${randomShade(55, 10)}, ${randomShade(110, 20)}, ${randomShade(30, 8)})`
    } else {
      ctx.fillStyle = `rgb(${randomShade(134, 15)}, ${randomShade(96, 12)}, ${randomShade(67, 10)})`
    }
    ctx.fillRect(x, 3, 1, 1)
  }
  // Dirt below
  for (let x = 0; x < 16; x++) {
    for (let y = 4; y < 16; y++) {
      const r = randomShade(134, 18)
      const g = randomShade(96, 14)
      const b = randomShade(67, 10)
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`
      ctx.fillRect(x, y, 1, 1)
    }
  }
  return makeTexture(canvas)
}

// ===== WOOD LOG =====
export function generateWood() {
  const canvas = createCanvas()
  const ctx = canvas.getContext('2d')
  for (let x = 0; x < 16; x++) {
    for (let y = 0; y < 16; y++) {
      // Vertical bark stripes
      const stripe = Math.sin(x * 1.2) * 10
      const r = randomShade(100 + stripe, 12)
      const g = randomShade(70 + stripe * 0.5, 10)
      const b = randomShade(40, 8)
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`
      ctx.fillRect(x, y, 1, 1)
    }
  }
  // Dark bark lines
  for (let i = 0; i < 4; i++) {
    const lx = Math.floor(Math.random() * 16)
    for (let y = 0; y < 16; y++) {
      if (Math.random() > 0.3) {
        ctx.fillStyle = `rgb(${randomShade(60, 8)}, ${randomShade(40, 6)}, ${randomShade(25, 5)})`
        ctx.fillRect(lx, y, 1, 1)
      }
    }
  }
  return makeTexture(canvas)
}

// ===== LEAVES =====
export function generateLeaves() {
  const canvas = createCanvas()
  const ctx = canvas.getContext('2d')
  for (let x = 0; x < 16; x++) {
    for (let y = 0; y < 16; y++) {
      if (Math.random() > 0.15) {
        const g = randomShade(100, 35)
        const r = randomShade(30, 15)
        const b = randomShade(20, 10)
        ctx.fillStyle = `rgb(${r}, ${g}, ${b})`
      } else {
        // Gaps in leaves (alpha holes)
        ctx.fillStyle = 'rgba(0, 0, 0, 0)'
      }
      ctx.fillRect(x, y, 1, 1)
    }
  }
  return makeTexture(canvas)
}

// ===== WATER =====
export function generateWater() {
  const canvas = createCanvas()
  const ctx = canvas.getContext('2d')
  for (let x = 0; x < 16; x++) {
    for (let y = 0; y < 16; y++) {
      const wave = Math.sin(x * 0.8 + y * 0.5) * 15
      const r = randomShade(30 + wave, 10)
      const g = randomShade(80 + wave, 15)
      const b = randomShade(180 + wave, 20)
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`
      ctx.fillRect(x, y, 1, 1)
    }
  }
  return makeTexture(canvas)
}

// ===== SAND =====
export function generateSand() {
  const canvas = createCanvas()
  const ctx = canvas.getContext('2d')
  for (let x = 0; x < 16; x++) {
    for (let y = 0; y < 16; y++) {
      const r = randomShade(220, 15)
      const g = randomShade(200, 12)
      const b = randomShade(150, 15)
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`
      ctx.fillRect(x, y, 1, 1)
    }
  }
  return makeTexture(canvas)
}

// ===== STONE =====
export function generateStone() {
  const canvas = createCanvas()
  const ctx = canvas.getContext('2d')
  for (let x = 0; x < 16; x++) {
    for (let y = 0; y < 16; y++) {
      const base = randomShade(128, 20)
      ctx.fillStyle = `rgb(${base}, ${base}, ${base})`
      ctx.fillRect(x, y, 1, 1)
    }
  }
  // Darker cracks
  for (let i = 0; i < 6; i++) {
    const sx = Math.floor(Math.random() * 14)
    const sy = Math.floor(Math.random() * 14)
    const shade = randomShade(90, 10)
    ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade})`
    ctx.fillRect(sx, sy, 2, 1)
  }
  return makeTexture(canvas)
}
