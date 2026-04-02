import React from 'react'
import VoxelCharacter from '../VoxelCharacter'
import FloatingText from '../shared/FloatingText'

function VoxelStove({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      {/* Oven body */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[1.5, 1, 1]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>
      {/* Stove grates */}
      {[-0.4, 0.4].map((x) => (
        <mesh key={x} position={[x, 1.05, 0]}>
          <boxGeometry args={[0.6, 0.1, 0.6]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
      ))}
      {/* Voxel Pot */}
      <mesh position={[0.4, 1.25, 0]}>
        <boxGeometry args={[0.5, 0.4, 0.5]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>
      {/* Soup inside pot */}
      <mesh position={[0.4, 1.4, 0]}>
        <boxGeometry args={[0.4, 0.1, 0.4]} />
        <meshStandardMaterial color="#fb923c" />
      </mesh>
    </group>
  )
}

export default function ChefZone({ position, active }) {
  if (!active) return null
  return (
    <group position={position}>
      <VoxelCharacter variant="chef" position={[0, 1.8, 0]} scale={0.15} />
      
      <VoxelStove position={[-1.5, 0, 0]} />

      <FloatingText text="Culinary Arts" position={[0, 4.5, 0]} fontSize={0.5} color="#fb923c" />
      <pointLight position={[0, 4, 0]} intensity={1.2} color="#fb923c" distance={10} />
    </group>
  )
}
