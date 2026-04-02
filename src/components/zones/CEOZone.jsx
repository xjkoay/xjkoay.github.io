import React from 'react'
import VoxelCharacter from '../VoxelCharacter'
import FloatingText from '../shared/FloatingText'
import { VoxelPetronasTowers } from '../MalaysianLandmarks'

export default function CEOZone({ position, active }) {
  if (!active) return null
  return (
    <group position={position}>
      <VoxelCharacter variant="ceo" position={[0, 1.8, 0]} scale={0.15} />
      
      {/* Use the blocky Petronas Towers from landmarks as a backdrop prop */}
      <VoxelPetronasTowers position={[0, 0, -5]} scale={1.5} />

      <FloatingText text="CEO & Visionary" position={[0, 4.5, 0]} fontSize={0.5} color="#d4a843" />
      <pointLight position={[0, 4, 0]} intensity={1.5} color="#d4a843" distance={15} />
    </group>
  )
}
