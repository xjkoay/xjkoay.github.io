import React from 'react'
import VoxelCharacter from '../VoxelCharacter'
import FloatingText from '../shared/FloatingText'

function VoxelPingPongTable({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      {/* Table Surface */}
      <mesh position={[0, 0.8, 0]}>
        <boxGeometry args={[2, 0.1, 1.2]} />
        <meshStandardMaterial color="#0284c7" />
      </mesh>
      {/* Net */}
      <mesh position={[0, 0.9, 0]}>
        <boxGeometry args={[0.05, 0.15, 1.2]} />
        <meshStandardMaterial color="#f8fafc" />
      </mesh>
      {/* Legs */}
      {[[-0.9, -0.5], [0.9, -0.5], [-0.9, 0.5], [0.9, 0.5]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.4, z]}>
          <boxGeometry args={[0.1, 0.8, 0.1]} />
          <meshStandardMaterial color="#475569" />
        </mesh>
      ))}
    </group>
  )
}

export default function AthleteZone({ position, active }) {
  if (!active) return null
  return (
    <group position={position}>
      <VoxelCharacter variant="athlete" position={[0, 1.8, 0]} scale={0.15} />
      
      <VoxelPingPongTable position={[1.5, 0, -1]} />

      <FloatingText text="Athlete & Sports" position={[0, 4.5, 0]} fontSize={0.5} color="#f97316" />
      <pointLight position={[0, 4, 0]} intensity={1.2} color="#f97316" distance={10} />
    </group>
  )
}
