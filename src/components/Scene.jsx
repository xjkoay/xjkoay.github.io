import React, { Suspense, useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import VoxelWorld from './VoxelWorld'
import { Player } from './minecraft/Player'
import { Ground } from './minecraft/Ground'
import NPC from './minecraft/NPC'
import { PORTFOLIO_DATA } from '../data/portfolioData'

// ===== Floating Voxel Clouds =====
function Cloud({ position, scale, speed }) {
  const ref = useRef()

  useFrame(() => {
    if (ref.current) {
      ref.current.position.x += speed
      if (ref.current.position.x > 40) ref.current.position.x = -40
    }
  })

  const puffs = useMemo(() => {
    return Array.from({ length: 6 }).map((_, i) => ({
      x: (i - 2.5) * 1.2,
      y: Math.sin(i * 0.7) * 0.3,
      z: (Math.random() - 0.5) * 1.5,
      w: 1.5 + Math.random() * 1,
      h: 0.8 + Math.random() * 0.4,
      d: 1 + Math.random() * 0.5
    }))
  }, [])

  return (
    <group ref={ref} position={position} scale={scale}>
      {puffs.map((p, i) => (
        <mesh key={i} position={[p.x, p.y, p.z]}>
          <boxGeometry args={[p.w, p.h, p.d]} />
          <meshLambertMaterial color="#ffffff" />
        </mesh>
      ))}
    </group>
  )
}

function Clouds() {
  const clouds = useMemo(() => {
    return Array.from({ length: 6 }).map(() => ({
      position: [
        (Math.random() - 0.5) * 60,
        18 + Math.random() * 8,
        (Math.random() - 0.5) * 60,
      ],
      scale: 0.8 + Math.random() * 0.6,
      speed: 0.01 + Math.random() * 0.02,
    }))
  }, [])

  return (
    <group>
      {clouds.map((c, i) => (
        <Cloud key={i} {...c} />
      ))}
    </group>
  )
}

// ===== Fireflies (lightweight point particles) =====
function Fireflies({ count = 40 }) {
  const meshRef = useRef()
  const time = useRef(0)

  const { positions, phases, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const phases = new Float32Array(count)
    const speeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40
      positions[i * 3 + 1] = 2 + Math.random() * 8
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40
      phases[i] = Math.random() * Math.PI * 2
      speeds[i] = 0.3 + Math.random() * 1
    }
    return { positions, phases, speeds }
  }, [count])

  useFrame((_, delta) => {
    time.current += delta
    if (!meshRef.current) return
    const pos = meshRef.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      pos[i * 3] += Math.sin(time.current * speeds[i] + phases[i]) * 0.008
      pos[i * 3 + 1] += Math.cos(time.current * speeds[i] * 0.7 + phases[i]) * 0.004
      pos[i * 3 + 2] += Math.sin(time.current * speeds[i] * 0.5 + phases[i]) * 0.008
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        color="#fef08a"
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  )
}

// ===== Sun mesh =====
function Sun() {
  return (
    <mesh position={[40, 35, -30]}>
      <boxGeometry args={[6, 6, 1]} />
      <meshBasicMaterial color="#ffe066" />
    </mesh>
  )
}

export default function Scene() {
  return (
    <>
      {/* Warm tropical sunlight */}
      <ambientLight intensity={0.5} color="#fff5e6" />
      <directionalLight
        position={[40, 35, -20]}
        intensity={2.5}
        color="#fef3c7"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-far={80}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
      />
      {/* Cool fill light from opposite side */}
      <directionalLight
        position={[-20, 20, 20]}
        intensity={0.3}
        color="#93c5fd"
      />
      {/* Subtle hemisphere light for natural sky bounce */}
      <hemisphereLight args={['#87ceeb', '#5b8c33', 0.3]} />

      {/* Sky + Fog */}
      <fog attach="fog" args={['#b4d7e8', 25, 70]} />
      <color attach="background" args={['#87ceeb']} />

      <Sun />
      <Clouds />
      <Fireflies count={40} />

      <Suspense fallback={null}>
        <VoxelWorld>
          {PORTFOLIO_DATA.map(data => (
            <NPC key={data.id} data={data} />
          ))}
        </VoxelWorld>
      </Suspense>

      <Ground />
      <Player />
    </>
  )
}
