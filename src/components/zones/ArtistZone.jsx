import React from 'react'
import VoxelCharacter from '../VoxelCharacter'
import FloatingText from '../shared/FloatingText'

function VoxelEasel({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      {/* Legs */}
      <mesh position={[-0.4, 0.5, 0]}>
        <boxGeometry args={[0.1, 1, 0.1]} />
        <meshStandardMaterial color="#78350f" />
      </mesh>
      <mesh position={[0.4, 0.5, 0]}>
        <boxGeometry args={[0.1, 1, 0.1]} />
        <meshStandardMaterial color="#78350f" />
      </mesh>
      <mesh position={[0, 0.5, -0.4]}>
        <boxGeometry args={[0.1, 1, 0.1]} />
        <meshStandardMaterial color="#78350f" />
      </mesh>
      {/* Canvas */}
      <mesh position={[0, 1, 0.1]}>
        <boxGeometry args={[1.2, 1, 0.1]} />
        <meshStandardMaterial color="#f8fafc" />
      </mesh>
      {/* Paint splotches */}
      <mesh position={[-0.2, 1.2, 0.16]}>
        <boxGeometry args={[0.2, 0.2, 0.05]} />
        <meshStandardMaterial color="#ef4444" />
      </mesh>
      <mesh position={[0.3, 0.8, 0.16]}>
        <boxGeometry args={[0.3, 0.2, 0.05]} />
        <meshStandardMaterial color="#3b82f6" />
      </mesh>
    </group>
  )
}

export default function ArtistZone({ position, active }) {
  if (!active) return null
  return (
    <group position={position}>
      <VoxelCharacter variant="artist" position={[0, 1.8, 0]} scale={0.15} />
      
      <VoxelEasel position={[-1.5, 0.1, 1]} />

      <FloatingText text="Creation & Art" position={[0, 4.5, 0]} fontSize={0.5} color="#ec4899" />
      <pointLight position={[0, 4, 0]} intensity={1.2} color="#ec4899" distance={10} />
    </group>
  )
}
