import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import VoxelCharacter from '../VoxelCharacter'
import FloatingText from '../shared/FloatingText'

function VoxelMicroscope({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.8, 0.2, 1.2]} />
        <meshStandardMaterial color="#475569" />
      </mesh>
      <mesh position={[0, 0.4, -0.4]}>
        <boxGeometry args={[0.4, 0.6, 0.4]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      <mesh position={[0, 0.9, 0]}>
        <boxGeometry args={[0.4, 0.4, 1.2]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>
      <mesh position={[0, 0.4, 0.2]}>
        <boxGeometry args={[0.2, 0.6, 0.2]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.8} />
      </mesh>
      <mesh position={[0, 0.4, 0.2]}>
        <boxGeometry args={[0.6, 0.05, 0.6]} />
        <meshStandardMaterial color="#38bdf8" transparent opacity={0.6} />
      </mesh>
    </group>
  )
}

function VoxelDNA({ position = [0, 0, 0], scale = 1 }) {
  const groupRef = useRef()
  useFrame((_, d) => {
    if (groupRef.current) groupRef.current.rotation.y += d * 0.5
  })
  
  return (
    <group ref={groupRef} position={position} scale={scale}>
      {Array.from({ length: 12 }).map((_, i) => {
        const offset = i * 0.4
        const angle = i * 0.5
        return (
          <group key={i} position={[0, offset, 0]}>
            <mesh position={[Math.cos(angle) * 0.5, 0, Math.sin(angle) * 0.5]}>
              <boxGeometry args={[0.2, 0.2, 0.2]} />
              <meshStandardMaterial color="#34d399" />
            </mesh>
            <mesh position={[-Math.cos(angle) * 0.5, 0, -Math.sin(angle) * 0.5]}>
              <boxGeometry args={[0.2, 0.2, 0.2]} />
              <meshStandardMaterial color="#38bdf8" />
            </mesh>
            <mesh position={[0, 0, 0]} rotation={[0, -angle, 0]}>
              <boxGeometry args={[1, 0.05, 0.05]} />
              <meshStandardMaterial color="#fcd34d" />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

export default function ScientistZone({ position, active }) {
  if (!active) return null
  return (
    <group position={position}>
      <VoxelCharacter variant="scientist" position={[0, 1.8, 0]} scale={0.15} />
      
      <Float speed={2} floatIntensity={0.5}>
        <VoxelDNA position={[-2, 1, 1]} scale={0.8} />
      </Float>
      
      <VoxelMicroscope position={[1.5, 0.1, 1]} />

      <FloatingText text="Cambridge Science" position={[0, 4.5, 0]} fontSize={0.5} color="#d4a843" />
      <pointLight position={[0, 4, 0]} intensity={1.2} color="#fef08a" distance={10} />
    </group>
  )
}
