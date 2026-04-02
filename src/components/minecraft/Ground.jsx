import { useMemo } from 'react'
import { useHeightfield } from '@react-three/cannon'
import { getHeight, ISLAND_CX, ISLAND_CZ, ISLAND_R } from '../../utils/terrain'

export const Ground = () => {
  const ext = ISLAND_R + 6
  const size = ext * 2 + 1

  const heights = useMemo(() => {
    const data = []
    for (let i = 0; i < size; i++) {
      const row = []
      for (let j = 0; j < size; j++) {
        const x = ISLAND_CX - ext + i
        const z = ISLAND_CZ - ext + j
        const h = getHeight(x, z)
        row.push(h + 0.5) // +0.5 so player stands on top face of block
      }
      data.push(row)
    }
    return data
  }, [])

  const [ref] = useHeightfield(() => ({
    args: [heights, { elementSize: 1 }],
    position: [ISLAND_CX - ext, 0, ISLAND_CZ + ext],
    rotation: [-Math.PI / 2, 0, 0],
  }))

  return <mesh ref={ref} visible={false} />
}
