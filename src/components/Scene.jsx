import React, { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useScroll, Stars } from '@react-three/drei'
import CameraController from './CameraController'
import Lighting from './Lighting'
import City from './City'
import Hotspots from './Hotspots'
import FlyingVehicles from './FlyingVehicles'

function Scene({ currentSection }) {
  const scroll = useScroll()
  const sceneRef = useRef()

  const cameraTargets = [
    { position: [0, 10, 22], lookAt: [0, 0, 0] },
    { position: [6, 5, 10], lookAt: [0, 2, 0] },
    { position: [-4, 4, 8], lookAt: [-1, 2, 0] },
    { position: [2, 7, 6], lookAt: [0, 4, -3] },
  ]

  useFrame((state) => {
    const scrollOffset = scroll.offset
    if (sceneRef.current) {
      sceneRef.current.rotation.y = scrollOffset * 0.2
    }
    // Very light fog to let background images show through
    state.scene.fog.density = 0.01 + scrollOffset * 0.005
  })

  return (
    <group ref={sceneRef}>
      {/* Transparent background so carousel shows through */}
      <color attach="background" args={['#000000']} />
      {/* Very light fog - mostly transparent */}
      <fog attach="fog" args={['#0a0a0f', 30, 80]} />
      <CameraController targets={cameraTargets} scroll={scroll} currentSection={currentSection} />
      <Lighting />
      <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
      <City scroll={scroll} />
      <FlyingVehicles />
      <Hotspots currentSection={currentSection} />
    </group>
  )
}

export default Scene
