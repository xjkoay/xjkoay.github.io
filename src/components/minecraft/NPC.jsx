import React, { useState, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useStore } from '../../hooks/useStore'
import { Html } from '@react-three/drei'
import VoxelCharacter from '../VoxelCharacter'

// ===== Per-character props from original zone files =====

function VoxelMicroscope({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0, 0]}><boxGeometry args={[0.8, 0.15, 1]} /><meshLambertMaterial color="#475569" /></mesh>
      <mesh position={[0, 0.5, -0.3]}><boxGeometry args={[0.3, 0.8, 0.3]} /><meshLambertMaterial color="#334155" /></mesh>
      <mesh position={[0, 0.3, 0.2]}><boxGeometry args={[0.15, 0.5, 0.15]} /><meshLambertMaterial color="#94a3b8" /></mesh>
    </group>
  )
}

function VoxelServerRack({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.7, 0]}><boxGeometry args={[0.8, 1.4, 0.5]} /><meshLambertMaterial color="#1e293b" /></mesh>
      {[0.3, 0.6, 0.9, 1.2].map((y, i) => (
        <mesh key={i} position={[0.2, y, 0.26]}>
          <boxGeometry args={[0.08, 0.04, 0.04]} />
          <meshLambertMaterial color={i % 2 === 0 ? '#22c55e' : '#ef4444'} />
        </mesh>
      ))}
    </group>
  )
}

function VoxelEasel({ position }) {
  return (
    <group position={position}>
      <mesh position={[-0.3, 0.4, 0]}><boxGeometry args={[0.06, 0.8, 0.06]} /><meshLambertMaterial color="#78350f" /></mesh>
      <mesh position={[0.3, 0.4, 0]}><boxGeometry args={[0.06, 0.8, 0.06]} /><meshLambertMaterial color="#78350f" /></mesh>
      <mesh position={[0, 0.8, 0.05]}><boxGeometry args={[0.9, 0.7, 0.06]} /><meshLambertMaterial color="#f8fafc" /></mesh>
      <mesh position={[-0.15, 0.95, 0.1]}><boxGeometry args={[0.15, 0.15, 0.03]} /><meshLambertMaterial color="#ef4444" /></mesh>
      <mesh position={[0.2, 0.7, 0.1]}><boxGeometry args={[0.2, 0.12, 0.03]} /><meshLambertMaterial color="#3b82f6" /></mesh>
    </group>
  )
}

function VoxelTradingDesk({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.4, 0]}><boxGeometry args={[1.2, 0.8, 0.6]} /><meshLambertMaterial color="#1f2937" /></mesh>
      {[-0.3, 0.3].map((x, i) => (
        <group key={i} position={[x, 0.95, 0.15]}>
          <mesh><boxGeometry args={[0.35, 0.25, 0.06]} /><meshLambertMaterial color="#000" /></mesh>
          <mesh position={[0, 0, 0.04]}><boxGeometry args={[0.28, 0.18, 0.02]} /><meshLambertMaterial color={i === 0 ? '#22c55e' : '#ef4444'} /></mesh>
        </group>
      ))}
    </group>
  )
}

function VoxelPingPong({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.55, 0]}><boxGeometry args={[1.4, 0.06, 0.8]} /><meshLambertMaterial color="#0284c7" /></mesh>
      <mesh position={[0, 0.62, 0]}><boxGeometry args={[0.03, 0.1, 0.8]} /><meshLambertMaterial color="#f8fafc" /></mesh>
      {[[-0.6, -0.3], [0.6, -0.3], [-0.6, 0.3], [0.6, 0.3]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.26, z]}><boxGeometry args={[0.06, 0.5, 0.06]} /><meshLambertMaterial color="#475569" /></mesh>
      ))}
    </group>
  )
}

function VoxelStove({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.35, 0]}><boxGeometry args={[1, 0.7, 0.6]} /><meshLambertMaterial color="#e2e8f0" /></mesh>
      <mesh position={[0.2, 0.75, 0]}><boxGeometry args={[0.35, 0.3, 0.35]} /><meshLambertMaterial color="#cbd5e1" /></mesh>
      <mesh position={[0.2, 0.88, 0]}><boxGeometry args={[0.28, 0.06, 0.28]} /><meshLambertMaterial color="#fb923c" /></mesh>
    </group>
  )
}

function VoxelSword({ position, rotation }) {
  return (
    <group position={position} rotation={rotation || [0, 0, 0.4]}>
      <mesh position={[0, -0.4, 0]}><boxGeometry args={[0.08, 0.35, 0.08]} /><meshLambertMaterial color="#1e293b" /></mesh>
      <mesh position={[0, -0.2, 0]}><boxGeometry args={[0.4, 0.06, 0.06]} /><meshLambertMaterial color="#eab308" /></mesh>
      <mesh position={[0, 0.4, 0]}><boxGeometry args={[0.12, 1.2, 0.03]} /><meshLambertMaterial color="#38bdf8" /></mesh>
    </group>
  )
}

function VoxelGlobe({ position }) {
  const ref = useRef()
  useFrame((_, d) => { if (ref.current) ref.current.rotation.y += d * 0.3 })
  return (
    <group position={position}>
      <mesh position={[0, 0, 0]}><boxGeometry args={[0.5, 0.1, 0.5]} /><meshLambertMaterial color="#78350f" /></mesh>
      <mesh position={[0, 0.4, 0]}><boxGeometry args={[0.06, 0.7, 0.06]} /><meshLambertMaterial color="#d4a843" /></mesh>
      <group ref={ref} position={[0, 0.85, 0]}>
        <mesh><boxGeometry args={[0.7, 0.7, 0.7]} /><meshLambertMaterial color="#0ea5e9" /></mesh>
        <mesh position={[0.36, 0.1, 0]}><boxGeometry args={[0.03, 0.3, 0.25]} /><meshLambertMaterial color="#22c55e" /></mesh>
      </group>
    </group>
  )
}

function VoxelNasiLemak({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0, 0]}><boxGeometry args={[0.6, 0.05, 0.6]} /><meshLambertMaterial color="#e8d5b5" /></mesh>
      <mesh position={[0, 0.15, 0]}><boxGeometry args={[0.35, 0.25, 0.35]} /><meshLambertMaterial color="#ffffff" /></mesh>
      <mesh position={[0.2, 0.12, 0.15]}><boxGeometry args={[0.12, 0.08, 0.12]} /><meshLambertMaterial color="#dc2626" /></mesh>
      <mesh position={[-0.15, 0.1, -0.1]}><boxGeometry args={[0.15, 0.1, 0.1]} /><meshLambertMaterial color="#854d0e" /></mesh>
    </group>
  )
}

const PROP_MAP = {
  scientist: (p) => <VoxelMicroscope position={[p[0]+1.5, p[1], p[2]]} />,
  engineer: (p) => <><VoxelServerRack position={[p[0]-1.5, p[1], p[2]-0.5]} /><VoxelServerRack position={[p[0]-1.5, p[1], p[2]+0.5]} /></>,
  artist: (p) => <VoxelEasel position={[p[0]+1.2, p[1]+0.1, p[2]]} />,
  trader: (p) => <VoxelTradingDesk position={[p[0]+1.5, p[1], p[2]]} />,
  athlete: (p) => <VoxelPingPong position={[p[0]-1.5, p[1]+0.3, p[2]]} />,
  chef: (p) => <><VoxelStove position={[p[0]+1.5, p[1], p[2]]} /><VoxelNasiLemak position={[p[0]+1, p[1]+0.6, p[2]+0.5]} /></>,
  anime: (p) => <><VoxelSword position={[p[0]-1.2, p[1]+0.8, p[2]+0.5]} /><VoxelSword position={[p[0]+1.2, p[1]+0.8, p[2]+0.5]} rotation={[0, 0, -0.4]} /></>,
  traveler: (p) => <VoxelGlobe position={[p[0]+1.3, p[1], p[2]]} />,
  ceo: (p) => <group position={[p[0], p[1], p[2]-3]}>
    {/* Mini Petronas Towers */}
    <mesh position={[-0.4, 2.5, 0]}><boxGeometry args={[0.6, 5, 0.6]} /><meshLambertMaterial color="#94a3b8" /></mesh>
    <mesh position={[0.4, 2.5, 0]}><boxGeometry args={[0.6, 5, 0.6]} /><meshLambertMaterial color="#94a3b8" /></mesh>
    <mesh position={[0, 2.5, 0]}><boxGeometry args={[0.3, 0.3, 0.3]} /><meshLambertMaterial color="#d4a843" /></mesh>
    <mesh position={[-0.4, 5.2, 0]}><boxGeometry args={[0.3, 0.6, 0.3]} /><meshLambertMaterial color="#cbd5e1" /></mesh>
    <mesh position={[0.4, 5.2, 0]}><boxGeometry args={[0.3, 0.6, 0.3]} /><meshLambertMaterial color="#cbd5e1" /></mesh>
  </group>,
}

export default function NPC({ data }) {
  const { setActiveDialog } = useStore()
  const [hovered, setHovered] = useState(false)

  const handleClick = (e) => {
    e.stopPropagation()
    document.exitPointerLock?.()
    setActiveDialog(data.id)
  }

  const props = PROP_MAP[data.id]

  return (
    <group
      position={data.position}
      onClick={handleClick}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true) }}
      onPointerOut={() => setHovered(false)}
    >
      <VoxelCharacter variant={data.id} position={[0, 0, 0]} scale={0.08} />

      {/* Per-character props */}
      {props && props(data.position.map(() => 0))}

      {/* Nametag */}
      <Html position={[0, 1.8, 0]} center style={{ pointerEvents: 'none' }}>
        <div className="mc-nametag">{data.icon} {data.label}</div>
      </Html>

      {hovered && (
        <Html position={[0, 2.4, 0]} center style={{ pointerEvents: 'none' }}>
          <div className="mc-hint-tag">[Click] Talk to {data.label}</div>
        </Html>
      )}
    </group>
  )
}
