import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'

function FlyingVehicles() {
  const vehiclesRef = useRef()
  const vehicleCount = 12
  const vehicles = useMemo(() => {
    const data = []
    for (let i = 0; i < vehicleCount; i++) {
      data.push({
        id: i,
        radius: 8 + Math.random() * 15,
        height: 5 + Math.random() * 10,
        speed: 0.2 + Math.random() * 0.5,
        offset: Math.random() * Math.PI * 2,
        yOffset: Math.random() * 0.5,
        color: ['#00f0ff', '#ff00ff', '#ff6b00', '#00ff88'][Math.floor(Math.random() * 4)],
        size: 0.3 + Math.random() * 0.4,
      })
    }
    return data
  }, [])

  useFrame((state) => {
    const time = state.clock.elapsedTime
    vehiclesRef.current?.children.forEach((child, i) => {
      const v = vehicles[i]
      if (!v) return
      const angle = time * v.speed + v.offset
      child.position.x = Math.cos(angle) * v.radius
      child.position.z = Math.sin(angle) * v.radius
      child.position.y = v.height + Math.sin(time * 2 + v.offset) * v.yOffset
      child.rotation.y = -angle + Math.PI / 2
      child.rotation.z = Math.sin(time * 3 + v.offset) * 0.1
    })
  })

  return (
    <group ref={vehiclesRef}>
      {vehicles.map((v) => (
        <group key={v.id}>
          <mesh>
            <capsuleGeometry args={[v.size * 0.3, v.size, 4, 8]} />
            <meshStandardMaterial color={v.color} emissive={v.color} emissiveIntensity={0.5} metalness={0.9} roughness={0.1} />
          </mesh>
          <mesh position={[-v.size * 0.5, 0, 0]}>
            <sphereGeometry args={[v.size * 0.2, 8, 8]} />
            <meshStandardMaterial color="#ffffff" emissive={v.color} emissiveIntensity={2} toneMapped={false} />
          </mesh>
          <pointLight color={v.color} intensity={0.5} distance={5} decay={2} />
        </group>
      ))}
    </group>
  )
}

export default FlyingVehicles
