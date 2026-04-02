import React from 'react'
import VoxelCharacter from '../VoxelCharacter'
import FloatingText from '../shared/FloatingText'

function VoxelTradingDesk({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[2, 1, 1]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>
      {/* Monitors */}
      {[-0.6, 0, 0.6].map((x, i) => (
        <group key={i} position={[x, 1.2, 0.2]}>
          <mesh>
            <boxGeometry args={[0.5, 0.4, 0.1]} />
            <meshStandardMaterial color="#000000" />
          </mesh>
          <mesh position={[0, 0, 0.06]}>
            <boxGeometry args={[0.4, 0.3, 0.02]} />
            <meshStandardMaterial color={i === 1 ? "#ef4444" : "#22c55e"} emissive={i === 1 ? "#ef4444" : "#22c55e"} emissiveIntensity={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export default function TraderZone({ position, active }) {
  if (!active) return null
  return (
    <group position={position}>
      <VoxelCharacter variant="trader" position={[0, 1.8, 0]} scale={0.15} />
      
      <VoxelTradingDesk position={[1.5, 0, 0]} />

      <FloatingText text="Quantitative Trading" position={[0, 4.5, 0]} fontSize={0.5} color="#22c55e" />
      <pointLight position={[0, 4, 0]} intensity={1.2} color="#22c55e" distance={10} />
    </group>
  )
}
