import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

function Lighting() {
  const lightRef1 = useRef()
  const lightRef2 = useRef()
  const lightRef3 = useRef()

  useFrame((state) => {
    const time = state.clock.elapsedTime
    if (lightRef1.current) {
      lightRef1.current.intensity = 1.5 + Math.sin(time * 0.5) * 0.3
      lightRef1.current.position.x = Math.sin(time * 0.2) * 10
      lightRef1.current.position.z = Math.cos(time * 0.2) * 10
    }
    if (lightRef2.current) {
      lightRef2.current.intensity = 2 + Math.sin(time * 0.7 + 1) * 0.5
    }
    if (lightRef3.current) {
      lightRef3.current.position.y = 8 + Math.sin(time * 0.3) * 2
    }
  })

  return (
    <>
      <ambientLight intensity={0.15} color="#1a1a3a" />
      <directionalLight position={[10, 20, 10]} intensity={0.5} color="#4a90d9" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <pointLight ref={lightRef1} position={[-10, 5, -10]} intensity={1.5} color="#00f0ff" distance={30} decay={2} />
      <pointLight ref={lightRef2} position={[10, 3, 5]} intensity={2} color="#ff00ff" distance={25} decay={2} />
      <pointLight ref={lightRef3} position={[0, 8, -15]} intensity={1} color="#b300ff" distance={40} decay={2} />
      <pointLight position={[-5, 2, 8]} intensity={0.8} color="#ff6b00" distance={20} decay={2} />
      <hemisphereLight args={['#1a1a3a', '#0a0a0f', 0.3]} />
      <spotLight position={[0, 0.1, 0]} angle={Math.PI / 4} penumbra={0.5} intensity={0.5} color="#00f0ff" distance={50} castShadow />
      <spotLight position={[5, 0.1, 5]} angle={Math.PI / 5} penumbra={0.7} intensity={0.3} color="#ff00ff" distance={40} />
    </>
  )
}

export default Lighting
