import { useMemo } from 'react'

// Chibi Minecraft character — big head, small body, cute proportions
// ~8 boxes per character instead of 600

const PALETTES = {
  scientist: { skin: '#e8c49a', hair: '#1a1a2e', shirt: '#ffffff', pants: '#1e293b', shoes: '#111', accessory: '#4ade80' },
  engineer:  { skin: '#e8c49a', hair: '#1a1a2e', shirt: '#3b82f6', pants: '#1e293b', shoes: '#111', accessory: '#f59e0b' },
  artist:    { skin: '#e8c49a', hair: '#6b2c1a', shirt: '#e11d48', pants: '#7c3aed', shoes: '#111', accessory: '#f59e0b' },
  ceo:       { skin: '#e8c49a', hair: '#1a1a2e', shirt: '#1e293b', pants: '#334155', shoes: '#111', accessory: '#f59e0b' },
  chef:      { skin: '#e8c49a', hair: '#1a1a2e', shirt: '#ffffff', pants: '#1e293b', shoes: '#111', accessory: '#ef4444' },
  athlete:   { skin: '#e8c49a', hair: '#1a1a2e', shirt: '#dc2626', pants: '#ffffff', shoes: '#111', accessory: '#f59e0b' },
  trader:    { skin: '#e8c49a', hair: '#1a1a2e', shirt: '#166534', pants: '#1e293b', shoes: '#111', accessory: '#22c55e' },
  traveler:  { skin: '#e8c49a', hair: '#1a1a2e', shirt: '#0891b2', pants: '#a8a29e', shoes: '#111', accessory: '#f8fafc' },
  anime:     { skin: '#e8c49a', hair: '#facc15', shirt: '#9333ea', pants: '#1e293b', shoes: '#111', accessory: '#38bdf8' },
}

function B({ position, args, color }) {
  return (
    <mesh position={position} castShadow>
      <boxGeometry args={args} />
      <meshLambertMaterial color={color} />
    </mesh>
  )
}

export default function VoxelCharacter({ variant = 'scientist', position = [0, 0, 0], scale = 1 }) {
  const c = PALETTES[variant] || PALETTES.scientist

  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* === HEAD (chibi: oversized) === */}
      <B position={[0, 9, 0]} args={[5, 5, 5]} color={c.skin} />
      {/* Hair */}
      <B position={[0, 11.8, -0.2]} args={[5.2, 0.8, 5.4]} color={c.hair} />
      {/* Hair sides */}
      <B position={[-2.6, 9, -0.5]} args={[0.3, 4, 4.5]} color={c.hair} />
      <B position={[2.6, 9, -0.5]} args={[0.3, 4, 4.5]} color={c.hair} />
      {/* Hair back */}
      <B position={[0, 9, -2.8]} args={[5.2, 5, 0.5]} color={c.hair} />

      {/* Eyes — big pixel eyes for cute look */}
      <B position={[-1.2, 9.5, 2.55]} args={[1, 1.2, 0.2]} color="#ffffff" />
      <B position={[1.2, 9.5, 2.55]} args={[1, 1.2, 0.2]} color="#ffffff" />
      {/* Pupils */}
      <B position={[-1.0, 9.4, 2.7]} args={[0.6, 0.7, 0.1]} color="#1a1a2e" />
      <B position={[1.0, 9.4, 2.7]} args={[0.6, 0.7, 0.1]} color="#1a1a2e" />
      {/* Pupil highlights */}
      <B position={[-0.8, 9.7, 2.8]} args={[0.2, 0.2, 0.05]} color="#ffffff" />
      <B position={[1.2, 9.7, 2.8]} args={[0.2, 0.2, 0.05]} color="#ffffff" />
      {/* Mouth — small happy smile */}
      <B position={[0, 8, 2.55]} args={[1.5, 0.3, 0.15]} color="#c47a5a" />

      {/* === BODY === */}
      <B position={[0, 4.5, 0]} args={[4, 4, 2.5]} color={c.shirt} />
      {/* Accessory stripe on shirt */}
      <B position={[0, 5, 1.3]} args={[2, 0.5, 0.1]} color={c.accessory} />

      {/* === ARMS === */}
      <B position={[-3, 4.5, 0]} args={[2, 3.5, 2]} color={c.shirt} />
      <B position={[3, 4.5, 0]} args={[2, 3.5, 2]} color={c.shirt} />
      {/* Hands */}
      <B position={[-3, 2.2, 0]} args={[1.8, 1.2, 1.8]} color={c.skin} />
      <B position={[3, 2.2, 0]} args={[1.8, 1.2, 1.8]} color={c.skin} />

      {/* === LEGS === */}
      <B position={[-1.2, 1, 0]} args={[1.8, 3, 2.2]} color={c.pants} />
      <B position={[1.2, 1, 0]} args={[1.8, 3, 2.2]} color={c.pants} />
      {/* Shoes */}
      <B position={[-1.2, -0.5, 0.3]} args={[1.8, 0.8, 2.8]} color={c.shoes} />
      <B position={[1.2, -0.5, 0.3]} args={[1.8, 0.8, 2.8]} color={c.shoes} />

      {/* === VARIANT ACCESSORIES === */}
      {variant === 'scientist' && <>
        <B position={[-1.2, 10, 2.6]} args={[0.8, 0.4, 0.2]} color="#38bdf8" />
        <B position={[1.2, 10, 2.6]} args={[0.8, 0.4, 0.2]} color="#38bdf8" />
        <B position={[0, 4, 1.5]} args={[3.5, 5, 0.2]} color="#f0f0f0" />
      </>}
      {variant === 'chef' && <>
        <B position={[0, 12.8, 0]} args={[4, 2, 4]} color="#ffffff" />
        <B position={[0, 14, 0]} args={[3, 1, 3]} color="#ffffff" />
      </>}
      {variant === 'athlete' && <B position={[0, 11.5, 0.5]} args={[5.5, 0.8, 5.5]} color={c.accessory} />}
      {variant === 'artist' && <B position={[1.5, 12.5, 0]} args={[4, 1.5, 4]} color="#e11d48" />}
      {variant === 'ceo' && <>
        <B position={[0, 5.5, 1.35]} args={[1, 2.5, 0.15]} color={c.accessory} />
      </>}
      {variant === 'anime' && <B position={[0, 12.5, 0]} args={[5.5, 1, 5.5]} color={c.accessory} />}
    </group>
  )
}
