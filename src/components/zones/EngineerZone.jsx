import React, { useRef } from 'react'
import { Float } from '@react-three/drei'
import VoxelCharacter from '../VoxelCharacter'
import FloatingText from '../shared/FloatingText'

function VoxelServerRack({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[1.2, 2, 0.8]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>
      {/* Blinking lights */}
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i} position={[0.2 - Math.random() * 0.4, 0.2 + i * 0.3, 0.41]}>
          <boxGeometry args={[0.1, 0.05, 0.05]} />
          <meshStandardMaterial color={Math.random() > 0.5 ? "#22c55e" : "#ef4444"} emissive={Math.random() > 0.5 ? "#22c55e" : "#ef4444"} />
        </mesh>
      ))}
    </group>
  )
}

export default function EngineerZone({ position, active }) {
  if (!active) return null
  return (
    <group position={position}>
      <VoxelCharacter variant="engineer" position={[0, 1.8, 0]} scale={0.15} />
      
      <VoxelServerRack position={[-1.5, 0, -1]} />
      <VoxelServerRack position={[1.5, 0, -1.2]} />

      <FloatingText text="Software Engineering" position={[0, 4.5, 0]} fontSize={0.5} color="#38bdf8" />
      <pointLight position={[0, 4, 0]} intensity={1.2} color="#38bdf8" distance={10} />
    </group>
  )
}
