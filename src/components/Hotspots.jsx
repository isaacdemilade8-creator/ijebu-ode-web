import React, { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'

function Hotspot({ position, title, description }) {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  useFrame((state) => {
    const time = state.clock.elapsedTime
    if (meshRef.current) {
      meshRef.current.rotation.y = time * 2
      meshRef.current.scale.setScalar(hovered ? 1.3 : 1 + Math.sin(time * 3) * 0.1)
    }
  })

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true) }}
        onPointerOut={() => setHovered(false)}
        onClick={(e) => { e.stopPropagation(); setClicked(!clicked) }}
      >
        <octahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial color={hovered ? '#ffffff' : '#00f0ff'} emissive={hovered ? '#00f0ff' : '#00f0ff'} emissiveIntensity={hovered ? 2 : 1} transparent opacity={0.9} toneMapped={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.4, 0.5, 32]} />
        <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.5} transparent opacity={0.5} side={THREE.DoubleSide} />
      </mesh>
      <Html distanceFactor={10} position={[0, 0.8, 0]} style={{ pointerEvents: 'none', opacity: hovered || clicked ? 1 : 0, transition: 'opacity 0.3s ease' }}>
        <div className="glass-panel rounded-lg p-4 min-w-[200px]">
          <h3 className="text-neon-cyan font-futuristic text-sm font-bold mb-1">{title}</h3>
          <p className="text-gray-300 text-xs leading-relaxed">{description}</p>
        </div>
      </Html>
    </group>
  )
}

function Hotspots({ currentSection }) {
  const hotspots = [
    { position: [0, 6, 0], title: 'Vida-Tech Tower', description: 'Headquarters of Vida-Tech, the leading AI and fintech innovator transforming Ijebu-Ode.' },
    { position: [-8, 3, -5], title: 'Akarigbo Tech District', description: 'Named after the royal title, this district houses 200+ startups and the Vida-Tech Accelerator.' },
    { position: [5, 4, 8], title: 'Maglev Transit Hub', description: 'Hyperloop station connecting Ijebu-Ode to Lagos in 15 minutes, powered by Vida-Tech logistics AI.' },
    { position: [3, 7, -3], title: 'Oba Smart Palace', description: 'The historic palace reimagined with Vida-Tech smart governance and cultural preservation systems.' },
    { position: [-3, 5, 6], title: 'Vida Health Center', description: 'AI-driven healthcare hub providing telemedicine to all of Remoland, a Vida-Tech initiative.' },
  ]

  return (
    <group>
      {hotspots.map((hotspot, index) => (
        <Hotspot key={index} position={hotspot.position} title={hotspot.title} description={hotspot.description} />
      ))}
    </group>
  )
}

export default Hotspots
