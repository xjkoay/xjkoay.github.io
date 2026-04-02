import { useRef } from 'react'
import * as THREE from 'three'

/**
 * Voxel Petronas Twin Towers - Authentic voxel style
 */
export function VoxelPetronasTowers({ position = [0, 0, 0], scale = 1 }) {
  const groupRef = useRef()
  const towerPositions = [-0.8, 0.8]

  return (
    <group ref={groupRef} position={position} scale={scale * 1.5}>
      {/* Base */}
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[3, 0.4, 1.5]} />
        <meshStandardMaterial color="#475569" />
      </mesh>
      
      {/* Towers */}
      {towerPositions.map((xPos, i) => (
        <group key={i} position={[xPos, 0, 0]}>
          <mesh position={[0, 3, 0]}>
            <boxGeometry args={[0.8, 6, 0.8]} />
            <meshStandardMaterial color="#94a3b8" roughness={0.3} metalness={0.5} />
          </mesh>
          <mesh position={[0, 6.5, 0]}>
            <boxGeometry args={[0.4, 1, 0.4]} />
            <meshStandardMaterial color="#cbd5e1" />
          </mesh>
          <mesh position={[0, 7.5, 0]}>
            <boxGeometry args={[0.1, 1, 0.1]} />
            <meshStandardMaterial color="#f1f5f9" emissive="#f8fafc" emissiveIntensity={0.2} />
          </mesh>
        </group>
      ))}

      {/* Skybridge */}
      <mesh position={[0, 3.5, 0]}>
        <boxGeometry args={[1.6, 0.4, 0.4]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.2} metalness={0.7} />
      </mesh>
    </group>
  )
}

/**
 * Voxel Batu Caves - Simplified voxel
 */
export function VoxelBatuCaves({ position = [0, 0, 0], scale = 1 }) {
  return (
    <group position={position} scale={scale * 1.5}>
      {/* Mountain block */}
      <mesh position={[0, 2, -1]}>
        <boxGeometry args={[4, 4, 1.5]} />
        <meshStandardMaterial color="#78350f" roughness={1} />
      </mesh>
      {/* Golden Statue (Murugan) */}
      <mesh position={[-1, 1.5, 0]}>
        <boxGeometry args={[0.5, 3, 0.5]} />
        <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.3} roughness={0.3} />
      </mesh>
      {/* Base Square */}
      <mesh position={[0, 0.1, 1]}>
        <boxGeometry args={[3, 0.2, 3]} />
        <meshStandardMaterial color="#4a4a4a" />
      </mesh>
      {/* Colorful Steps */}
      {Array.from({ length: 15 }).map((_, i) => (
        <mesh key={i} position={[0, i * 0.15, 2 - i * 0.15]}>
          <boxGeometry args={[1.5, 0.15, 0.3]} />
          <meshStandardMaterial color={['#ef4444', '#f59e0b', '#10b981', '#3b82f6'][i % 4]} />
        </mesh>
      ))}
    </group>
  )
}

/**
 * Voxel KL Tower - Blocky setup
 */
export function VoxelKLTower({ position = [0, 0, 0], scale = 1 }) {
  return (
    <group position={position} scale={scale * 1.5}>
      {/* Base */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[1.5, 1, 1.5]} />
        <meshStandardMaterial color="#64748b" />
      </mesh>
      {/* Shaft */}
      <mesh position={[0, 3, 0]}>
        <boxGeometry args={[0.6, 4, 0.6]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>
      {/* Observation Deck */}
      <mesh position={[0, 5.5, 0]}>
        <boxGeometry args={[1.4, 1.2, 1.4]} />
        <meshStandardMaterial color="#334155" roughness={0.2} metalness={0.6} />
      </mesh>
      {/* Spire */}
      <mesh position={[0, 7, 0]}>
        <boxGeometry args={[0.1, 1.8, 0.1]} />
        <meshStandardMaterial color="#ef4444" />
      </mesh>
    </group>
  )
}
