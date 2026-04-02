import { useState, useEffect, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Physics } from '@react-three/cannon'
import { PointerLockControls } from '@react-three/drei'
import Scene from './components/Scene'
import UI from './components/minecraft/UI'
import { useStore } from './hooks/useStore'
import './minecraft.css'

function App() {
  const [loaded, setLoaded] = useState(false)
  const activeDialog = useStore(state => state.activeDialog)

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 1500)
    return () => clearTimeout(timer)
  }, [])

  const loadingMessages = [
    "Generating terrain...",
    "Planting jungle trees...",
    "Spawning NPCs...",
    "Loading chunks...",
  ]
  const [loadingMessage, setLoadingMessage] = useState(loadingMessages[0])

  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingMessage(prev => {
        const currentIndex = loadingMessages.indexOf(prev)
        return loadingMessages[(currentIndex + 1) % loadingMessages.length]
      })
    }, 500)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      {/* Loading Screen */}
      <div className={`loading-screen ${loaded ? 'loaded' : ''}`}>
        <div className="loading-spinner" />
        <div className="loading-text">{loadingMessage}</div>
      </div>

      {/* 3D Canvas */}
      <div className="canvas-container">
        <Canvas
          camera={{ position: [0, 3, 5], fov: 70 }}
          dpr={[1, 1.5]}
          gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <Physics gravity={[0, -20, 0]}>
              <Scene />
              {!activeDialog && <PointerLockControls />}
            </Physics>
          </Suspense>
        </Canvas>
      </div>

      {/* Minecraft UI Overlay */}
      {loaded && <UI />}
    </>
  )
}

export default App
