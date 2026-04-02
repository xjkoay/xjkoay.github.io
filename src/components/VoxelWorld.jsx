import React, { useMemo } from 'react'
import * as THREE from 'three'
import { getHeight, blockType, random, ISLAND_CX, ISLAND_CZ, ISLAND_R, WATER_Y } from '../utils/terrain'
import { generateGrassTop, generateGrassSide, generateDirt, generateWater, generateSand } from '../utils/textureGenerator'

export default function VoxelWorld({ children }) {
  const materials = useMemo(() => {
    const gt = generateGrassTop(), gs = generateGrassSide(), dt = generateDirt()
    const wt = generateWater(), st = generateSand()
    return {
      grass: [
        new THREE.MeshLambertMaterial({ map: gs }),
        new THREE.MeshLambertMaterial({ map: gs }),
        new THREE.MeshLambertMaterial({ map: gt }),
        new THREE.MeshLambertMaterial({ map: dt }),
        new THREE.MeshLambertMaterial({ map: gs }),
        new THREE.MeshLambertMaterial({ map: gs }),
      ],
      dirt: new THREE.MeshLambertMaterial({ map: dt }),
      sand: new THREE.MeshLambertMaterial({ map: st }),
      water: new THREE.MeshLambertMaterial({ map: wt, transparent: true, opacity: 0.7 }),
      wood: new THREE.MeshLambertMaterial({ color: '#6b4226' }),
      palmLeaf: new THREE.MeshLambertMaterial({ color: '#2d8a3e' }),
      leaves: new THREE.MeshLambertMaterial({ color: '#1e6b2a', transparent: true, opacity: 0.9 }),
    }
  }, [])

  const geo = useMemo(() => new THREE.BoxGeometry(1, 1, 1), [])

  const blocks = useMemo(() => {
    const grass = [], dirt = [], sand = [], water = [], wood = [], palmLeaf = [], leaves = []
    const ext = ISLAND_R + 6

    for (let x = ISLAND_CX - ext; x <= ISLAND_CX + ext; x++) {
      for (let z = ISLAND_CZ - ext; z <= ISLAND_CZ + ext; z++) {
        const h = getHeight(x, z)
        const bt = blockType(x, z)

        if (bt === 'water') {
          water.push([x, WATER_Y, z])
          continue
        }

        // Surface
        if (bt === 'sand') sand.push([x, h, z])
        else grass.push([x, h, z])

        // Dirt below
        for (let y = h - 1; y >= h - 2; y--) dirt.push([x, y, z])

        // Palm trees on grass (not on paths near NPCs)
        const r = random(x, z)
        if (bt === 'grass' && r > 0.97 && h > 1) {
          const th = 6 + Math.floor(random(x+1, z) * 4) // tall palms
          for (let ty = 1; ty <= th; ty++) wood.push([x, h + ty, z])
          // Fan leaves at top (cross pattern)
          for (let d = -3; d <= 3; d++) {
            palmLeaf.push([x + d, h + th + 1, z])
            palmLeaf.push([x, h + th + 1, z + d])
            if (Math.abs(d) <= 2) {
              palmLeaf.push([x + d, h + th, z + d])
              palmLeaf.push([x + d, h + th, z - d])
            }
          }
          palmLeaf.push([x, h + th + 2, z]) // top
        }

        // Rainforest trees on hilltop
        if (bt === 'grass' && h > 3 && r > 0.93 && r <= 0.97) {
          const th = 4 + Math.floor(random(x+2, z) * 3)
          for (let ty = 1; ty <= th; ty++) wood.push([x, h + ty, z])
          for (let cx = -2; cx <= 2; cx++) {
            for (let cz = -2; cz <= 2; cz++) {
              if (Math.abs(cx) === 2 && Math.abs(cz) === 2) continue
              for (let cy = 0; cy < 2; cy++) leaves.push([x+cx, h+th+cy, z+cz])
            }
          }
          leaves.push([x, h + th + 2, z])
        }
      }
    }
    return { grass, dirt, sand, water, wood, palmLeaf, leaves }
  }, [])

  const instanced = (positions, material, key) => {
    if (!positions.length) return null
    const mesh = new THREE.InstancedMesh(geo, material, positions.length)
    const d = new THREE.Object3D()
    positions.forEach((p, i) => { d.position.set(p[0], p[1], p[2]); d.updateMatrix(); mesh.setMatrixAt(i, d.matrix) })
    mesh.instanceMatrix.needsUpdate = true
    return <primitive key={key} object={mesh} />
  }

  return (
    <group>
      {instanced(blocks.grass, materials.grass, 'g')}
      {instanced(blocks.dirt, materials.dirt, 'd')}
      {instanced(blocks.sand, materials.sand, 's')}
      {instanced(blocks.water, materials.water, 'w')}
      {instanced(blocks.wood, materials.wood, 'wo')}
      {instanced(blocks.palmLeaf, materials.palmLeaf, 'pl')}
      {instanced(blocks.leaves, materials.leaves, 'lv')}
      {children}
    </group>
  )
}
