import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import VoxelCharacter from '../VoxelCharacter'
import FloatingText from '../shared/FloatingText'

function VoxelGlobe({ position = [0, 0, 0] }) {
  const groupRef = useRef()
  useFrame((_, d) => {
    if (groupRef.current) groupRef.current.rotation.y -= d * 0.3
  })

  return (
    <group position={position}>
      {/* Base */}
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[1, 0.2, 1]} />
        <meshStandardMaterial color="#78350f" />
      </mesh>
      {/* Stand arm */}
      <mesh position={[-0.4, 0.8, 0]}>
        <boxGeometry args={[0.1, 1.4, 0.1]} />
        <meshStandardMaterial color="#d4a843" />
      </mesh>
      {/* Globe itself (blocky 3x3x3 approx) */}
      <group ref={groupRef} position={[0, 1.2, 0]}>
        <mesh>
          <boxGeometry args={[1.2, 1.2, 1.2]} />
          <meshStandardMaterial color="#0ea5e9" />
        </mesh>
        {/* Landmass hints */}
        <mesh position={[0.61, 0.2, 0]}>
          <boxGeometry args={[0.05, 0.6, 0.4]} />
          <meshStandardMaterial color="#22c55e" />
        </mesh>
        <mesh position={[-0.61, 0, 0.2]}>
          <boxGeometry args={[0.05, 0.4, 0.8]} />
          <meshStandardMaterial color="#bef264" />
        </mesh>
      </group>
    </group>
  )
}

export default function TravelerZone({ position, active }) {
  if (!active) return null
  return (
    <group position={position}>
      <VoxelCharacter variant="traveler" position={[0, 1.8, 0]} scale={0.15} />
      
      <VoxelGlobe position={[1.5, 0, 1]} />

      <FloatingText text="World Traveler" position={[0, 4.5, 0]} fontSize={0.5} color="#14b8a6" />
      <pointLight position={[0, 4, 0]} intensity={1.2} color="#14b8a6" distance={10} />
    </group>
  )
}
