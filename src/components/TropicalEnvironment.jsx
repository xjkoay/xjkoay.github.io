import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Fireflies - Magical rainforest ambiance
 */
export function Fireflies({ count = 100, bounds = [20, 15, 50] }) {
  const meshRef = useRef()
  const time = useRef(0)
  
  const { positions, colors, phases, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const phases = new Float32Array(count)
    const speeds = new Float32Array(count)

    const colorPalette = [
      new THREE.Color('#fef08a'),  // Impeccable bright warm gold
      new THREE.Color('#fef9c3'),  // Lighter glowing warm
      new THREE.Color('#34d399'),  // Neon green tint
    ]

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * bounds[0]
      positions[i * 3 + 1] = (Math.random() - 0.5) * bounds[1] * 0.5 + bounds[1] * 0.25
      positions[i * 3 + 2] = (Math.random() - 0.5) * bounds[2]

      const color = colorPalette[Math.floor(Math.random() * colorPalette.length)]
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b

      phases[i] = Math.random() * Math.PI * 2
      speeds[i] = 0.5 + Math.random() * 1.5
    }

    return { positions, colors, phases, speeds }
  }, [count, bounds])

  useFrame((state, delta) => {
    time.current += delta
    if (!meshRef.current) return
    const pos = meshRef.current.geometry.attributes.position.array
    
    for (let i = 0; i < count; i++) {
      // Gentle floating motion
      pos[i * 3] += Math.sin(time.current * speeds[i] + phases[i]) * 0.01
      pos[i * 3 + 1] += Math.cos(time.current * speeds[i] * 0.7 + phases[i]) * 0.005
      pos[i * 3 + 2] += Math.sin(time.current * speeds[i] * 0.5 + phases[i]) * 0.01
    }
    
    meshRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        vertexColors
        transparent
        opacity={0.9}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  )
}

/**
 * Floating Clouds - Authentic voxel clouds using boxes
 */
export function VoxelClouds({ count = 10, bounds = [30, 8, 60] }) {
  const clouds = useMemo(() => {
    return Array.from({ length: count }).map(() => ({
      position: [
        (Math.random() - 0.5) * bounds[0],
        Math.random() * bounds[1] + 16, // Move higher into the sky
        (Math.random() - 0.5) * bounds[2] - 30
      ],
      scale: 0.5 + Math.random() * 1,
      speed: 0.02 + Math.random() * 0.03,
    }))
  }, [count, bounds])

  return (
    <group>
      {clouds.map((cloud, i) => (
        <Cloud key={i} {...cloud} />
      ))}
    </group>
  )
}

function Cloud({ position, scale, speed }) {
  const ref = useRef()
  const time = useRef(0)
  
  useFrame((_, delta) => {
    time.current += delta
    if (ref.current) {
      ref.current.position.x += speed
      if (ref.current.position.x > 30) {
        ref.current.position.x = -30
      }
    }
  })

  const puffCount = 5
  const puffs = useMemo(() => {
    return Array.from({ length: puffCount }).map((_, i) => ({
      x: (i - (puffCount - 1) / 2) * 0.5,
      y: Math.sin(i) * 0.2,
      z: (Math.random() - 0.5) * 0.4,
      size: 0.4 + Math.random() * 0.3
    }))
  }, [])

  return (
    <group ref={ref} position={position} scale={scale}>
      {puffs.map((puff, i) => (
        <mesh key={i} position={[puff.x, puff.y, puff.z]}>
          <boxGeometry args={[puff.size * 2, puff.size * 1.5, puff.size * 1.5]} />
          <meshStandardMaterial color="#ffffff" roughness={1} />
        </mesh>
      ))}
    </group>
  )
}

/**
 * Tropical Flowers scattered around - Voxelized Hibiscus
 */
export function VoxelFlowers({ count = 20, bounds = [15, 2, 40] }) {
  const flowers = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      position: [
        (Math.random() - 0.5) * bounds[0],
        0,
        (Math.random() - 0.5) * bounds[2]
      ],
      color: ['#ef4444', '#f59e0b', '#d946ef', '#fcd34d'][Math.floor(Math.random() * 4)],
      scale: 0.5 + Math.random() * 0.5
    }))
  }, [count, bounds])

  return (
    <group>
      {flowers.map((flower, i) => (
        <VoxelHibiscus 
          key={i} 
          position={flower.position} 
          scale={flower.scale}
          animated={true}
          color={flower.color}
        />
      ))}
    </group>
  )
}

function VoxelHibiscus({ position, scale, animated, color = '#ef4444' }) {
  const groupRef = useRef()
  
  useFrame((state) => {
    if (animated && groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
    }
  })

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Voxel Stem */}
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[0.06, 0.4, 0.06]} />
        <meshStandardMaterial color="#16a34a" />
      </mesh>

      {/* Voxel Petals */}
      {Array.from({ length: 4 }).map((_, i) => {
        const angle = (i / 4) * Math.PI * 2
        return (
          <mesh 
            key={i} 
            position={[Math.cos(angle) * 0.15, 0.4, Math.sin(angle) * 0.15]}
            rotation={[0, angle, 0]}
          >
            <boxGeometry args={[0.2, 0.05, 0.2]} />
            <meshStandardMaterial color={color} roughness={0.8} />
          </mesh>
        )
      })}

      {/* Voxel Center Stamen */}
      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[0.1, 0.1, 0.1]} />
        <meshStandardMaterial color="#fcd34d" emissive="#fcd34d" emissiveIntensity={0.3} />
      </mesh>
    </group>
  )
}
