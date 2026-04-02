import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

/**
 * Voxel Nasi Lemak
 */
export function VoxelNasiLemak({ position = [0, 0, 0], scale = 1 }) {
  const groupRef = useRef()
  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.5
  })
  return (
    <group ref={groupRef} position={position} scale={scale}>
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[0.8, 0.05, 0.8]} />
        <meshStandardMaterial color="#166534" />
      </mesh>
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[0.4, 0.3, 0.4]} />
        <meshStandardMaterial color="#f8fafc" />
      </mesh>
      <mesh position={[0.2, 0.15, 0.2]}>
        <boxGeometry args={[0.2, 0.15, 0.2]} />
        <meshStandardMaterial color="#dc2626" />
      </mesh>
      <mesh position={[-0.2, 0.1, 0.2]}>
        <boxGeometry args={[0.1, 0.1, 0.1]} />
        <meshStandardMaterial color="#d97706" />
      </mesh>
    </group>
  )
}

/**
 * Voxel Durian - King of Fruits
 */
export function VoxelDurian({ position = [0, 0, 0], scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh>
        <boxGeometry args={[0.6, 0.8, 0.6]} />
        <meshStandardMaterial color="#65a30d" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[0.1, 0.2, 0.1]} />
        <meshStandardMaterial color="#4a3a1a" />
      </mesh>
    </group>
  )
}

/**
 * Voxel Satay Skewers
 */
export function VoxelSatay({ position = [0, 0, 0], scale = 1, count = 3 }) {
  return (
    <group position={position} scale={scale}>
      {Array.from({ length: count }).map((_, i) => {
        const offset = (i - (count - 1) / 2) * 0.15
        return (
          <group key={i} position={[offset, 0, 0]}>
            <mesh position={[0, 0.3, 0]}>
              <boxGeometry args={[0.04, 0.8, 0.04]} />
              <meshStandardMaterial color="#fcd34d" />
            </mesh>
            <mesh position={[0, 0.5, 0]}>
              <boxGeometry args={[0.12, 0.4, 0.12]} />
              <meshStandardMaterial color="#ea580c" />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

/**
 * Voxel Teh Tarik
 */
export function VoxelTehTarik({ position = [0, 0, 0], scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh>
        <boxGeometry args={[0.3, 0.5, 0.3]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.3} />
      </mesh>
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[0.28, 0.4, 0.28]} />
        <meshStandardMaterial color="#d97706" transparent opacity={0.9} />
      </mesh>
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[0.28, 0.1, 0.28]} />
        <meshStandardMaterial color="#fef08a" />
      </mesh>
    </group>
  )
}

/**
 * Voxel Cendol
 */
export function VoxelCendol({ position = [0, 0, 0], scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh>
        <boxGeometry args={[0.5, 0.3, 0.5]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[0.48, 0.1, 0.48]} />
        <meshStandardMaterial color="#22c55e" />
      </mesh>
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[0.48, 0.1, 0.48]} />
        <meshStandardMaterial color="#78350f" />
      </mesh>
    </group>
  )
}
