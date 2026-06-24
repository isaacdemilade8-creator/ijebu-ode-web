import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Building({ position, height, width, color, neonColor }) {
  const meshRef = useRef()
  const neonRef = useRef()

  useFrame((state) => {
    const time = state.clock.elapsedTime
    if (meshRef.current) {
      meshRef.current.material.emissiveIntensity = 0.3 + Math.sin(time * 0.5 + position[0]) * 0.1
    }
    if (neonRef.current) {
      neonRef.current.material.emissiveIntensity = 0.8 + Math.sin(time * 2 + position[2]) * 0.4
    }
  })

  return (
    <group position={position}>
      <mesh ref={meshRef} castShadow receiveShadow position={[0, height / 2, 0]}>
        <boxGeometry args={[width, height, width]} />
        <meshStandardMaterial color={color} emissive={neonColor} emissiveIntensity={0.3} roughness={0.2} metalness={0.8} />
      </mesh>
      <mesh ref={neonRef} position={[0, height * 0.7, width / 2 + 0.02]}>
        <boxGeometry args={[width * 0.8, height * 0.05, 0.05]} />
        <meshStandardMaterial color={neonColor} emissive={neonColor} emissiveIntensity={1.2} toneMapped={false} />
      </mesh>
      <mesh position={[0, height + 0.5, 0]}>
        <cylinderGeometry args={[0.02, 0.05, 1, 4]} />
        <meshStandardMaterial color={neonColor} emissive={neonColor} emissiveIntensity={2} toneMapped={false} />
      </mesh>
      <WindowLights position={position} height={height} width={width} />
    </group>
  )
}

function WindowLights({ position, height, width }) {
  const count = Math.floor(height * 2)
  const meshRef = useRef()

  const { positions, colors } = useMemo(() => {
    const pos = []
    const cols = []
    for (let i = 0; i < count; i++) {
      const y = (i / count) * height - height / 2 + 0.5
      const x = (Math.random() - 0.5) * width * 0.8
      const z = width / 2 + 0.03
      pos.push(x, y, z)
      const rand = Math.random()
      if (rand > 0.7) { cols.push(0, 0.94, 1) }
      else if (rand > 0.4) { cols.push(1, 0.8, 0.2) }
      else { cols.push(0.05, 0.05, 0.1) }
    }
    return { positions: new Float32Array(pos), colors: new Float32Array(cols) }
  }, [count, height, width])

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.elapsedTime
      const colorArray = meshRef.current.geometry.attributes.color.array
      for (let i = 0; i < count; i++) {
        if (Math.random() > 0.995) {
          const rand = Math.random()
          if (rand > 0.7) { colorArray[i * 3] = 0; colorArray[i * 3 + 1] = 0.94; colorArray[i * 3 + 2] = 1 }
          else if (rand > 0.4) { colorArray[i * 3] = 1; colorArray[i * 3 + 1] = 0.8; colorArray[i * 3 + 2] = 0.2 }
          else { colorArray[i * 3] = 0.05; colorArray[i * 3 + 1] = 0.05; colorArray[i * 3 + 2] = 0.1 }
        }
      }
      meshRef.current.geometry.attributes.color.needsUpdate = true
    }
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.08} vertexColors emissive={1} emissiveIntensity={0.5} toneMapped={false} />
    </points>
  )
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
      <planeGeometry args={[100, 100]} />
      <meshStandardMaterial color="#0d0d15" roughness={0.1} metalness={0.9} />
    </mesh>
  )
}

function GridLines() {
  const gridRef = useRef()
  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.material.opacity = 0.3 + Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
  })
  return <gridHelper ref={gridRef} args={[100, 50, '#00f0ff', '#1a1a2e']} position={[0, 0.01, 0]} />
}

function HolographicBillboard({ position, text }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.5) * 0.2
    }
  })
  return (
    <group ref={ref} position={position}>
      <mesh>
        <boxGeometry args={[3, 1.5, 0.1]} />
        <meshStandardMaterial color="#111" emissive="#00f0ff" emissiveIntensity={0.2} transparent opacity={0.8} />
      </mesh>
      <mesh position={[0, 0, 0.06]}>
        <planeGeometry args={[3.1, 1.6]} />
        <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={1} transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

function DataParticles() {
  const particlesRef = useRef()
  const count = 200
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40
      pos[i * 3 + 1] = Math.random() * 20
      pos[i * 3 + 2] = (Math.random() - 0.5) * 40
    }
    return pos
  }, [])

  useFrame((state) => {
    if (particlesRef.current) {
      const time = state.clock.elapsedTime
      const pos = particlesRef.current.geometry.attributes.position.array
      for (let i = 0; i < count; i++) {
        pos[i * 3 + 1] += Math.sin(time + i) * 0.01
        if (pos[i * 3 + 1] > 20) pos[i * 3 + 1] = 0
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true
      particlesRef.current.rotation.y = time * 0.02
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#00f0ff" transparent opacity={0.6} sizeAttenuation />
    </points>
  )
}

function City({ scroll }) {
  const buildings = useMemo(() => {
    const configs = []
    const colors = ['#1a1a2e', '#16213e', '#0f3460', '#1a1a3a', '#2d1b69']
    const neonColors = ['#00f0ff', '#ff00ff', '#b300ff', '#ff6b00', '#00ff88']
    for (let i = 0; i < 15; i++) {
      const angle = (i / 15) * Math.PI * 2
      const radius = 3 + Math.random() * 4
      configs.push({
        position: [Math.cos(angle) * radius, 0, Math.sin(angle) * radius],
        height: 5 + Math.random() * 12,
        width: 0.8 + Math.random() * 1.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        neonColor: neonColors[Math.floor(Math.random() * neonColors.length)],
      })
    }
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2 + 0.5
      const radius = 8 + Math.random() * 6
      configs.push({
        position: [Math.cos(angle) * radius, 0, Math.sin(angle) * radius],
        height: 3 + Math.random() * 6,
        width: 0.6 + Math.random() * 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        neonColor: neonColors[Math.floor(Math.random() * neonColors.length)],
      })
    }
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2
      const radius = 2 + Math.random() * 2
      configs.push({
        position: [-8 + Math.cos(angle) * radius, 0, -5 + Math.sin(angle) * radius],
        height: 4 + Math.random() * 8,
        width: 0.5 + Math.random() * 0.8,
        color: '#0a0a1a',
        neonColor: '#00f0ff',
      })
    }
    return configs
  }, [])

  const billboards = useMemo(() => [
    { position: [5, 8, 5], text: 'IJEBU 2075' },
    { position: [-6, 10, -3], text: 'VIDA-TECH' },
    { position: [3, 12, -8], text: 'FUTURE' },
  ], [])

  return (
    <group>
      <Ground />
      <GridLines />
      {buildings.map((building, index) => (
        <Building key={index} position={building.position} height={building.height} width={building.width} color={building.color} neonColor={building.neonColor} />
      ))}
      {billboards.map((billboard, index) => (
        <HolographicBillboard key={`billboard-${index}`} position={billboard.position} text={billboard.text} />
      ))}
      <DataParticles />
    </group>
  )
}

export default City
