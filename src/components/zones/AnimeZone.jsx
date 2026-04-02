import React from 'react'
import VoxelCharacter from '../VoxelCharacter'
import FloatingText from '../shared/FloatingText'

function VoxelMechaSword({ position = [0, 0, 0], rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Handle */}
      <mesh position={[0, -0.6, 0]}>
        <boxGeometry args={[0.1, 0.5, 0.1]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>
      {/* Crossguard */}
      <mesh position={[0, -0.3, 0]}>
        <boxGeometry args={[0.6, 0.1, 0.1]} />
        <meshStandardMaterial color="#eab308" />
      </mesh>
      {/* Blade */}
      <mesh position={[0, 0.6, 0]}>
        <boxGeometry args={[0.2, 1.8, 0.05]} />
        <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.5} />
      </mesh>
    </group>
  )
}

export default function AnimeZone({ position, active }) {
  if (!active) return null
  return (
    <group position={position}>
      <VoxelCharacter variant="anime" position={[0, 1.8, 0]} scale={0.15} />
      
      <VoxelMechaSword position={[-1.5, 1, 1]} rotation={[0, 0, 0.5]} />
      <VoxelMechaSword position={[1.5, 1, 1]} rotation={[0, 0, -0.5]} />

      <FloatingText text="Anime Otaku" position={[0, 4.5, 0]} fontSize={0.5} color="#a855f7" />
      <pointLight position={[0, 4, 0]} intensity={1.2} color="#a855f7" distance={10} />
    </group>
  )
}
