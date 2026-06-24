import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

function CameraController({ targets, scroll }) {
  const { camera } = useThree()
  const currentPos = useRef(new THREE.Vector3())
  const currentLookAt = useRef(new THREE.Vector3())
  const targetPos = useRef(new THREE.Vector3())
  const targetLookAt = useRef(new THREE.Vector3())
  const lerpFactor = 0.03

  useEffect(() => {
    if (targets[0]) {
      camera.position.set(...targets[0].position)
      currentPos.current.set(...targets[0].position)
      currentLookAt.current.set(...targets[0].lookAt)
    }
  }, [camera, targets])

  useFrame(() => {
    const scrollOffset = scroll.offset
    const sectionCount = targets.length
    const sectionSize = 1 / sectionCount
    const currentSectionIndex = Math.min(Math.floor(scrollOffset / sectionSize), sectionCount - 1)
    const sectionProgress = (scrollOffset - (currentSectionIndex * sectionSize)) / sectionSize

    const currentTarget = targets[currentSectionIndex]
    const nextTarget = targets[Math.min(currentSectionIndex + 1, sectionCount - 1)]

    if (currentTarget && nextTarget) {
      targetPos.current.lerpVectors(
        new THREE.Vector3(...currentTarget.position),
        new THREE.Vector3(...nextTarget.position),
        sectionProgress
      )
      targetLookAt.current.lerpVectors(
        new THREE.Vector3(...currentTarget.lookAt),
        new THREE.Vector3(...nextTarget.lookAt),
        sectionProgress
      )
    }

    currentPos.current.lerp(targetPos.current, lerpFactor)
    currentLookAt.current.lerp(targetLookAt.current, lerpFactor)
    camera.position.copy(currentPos.current)
    camera.lookAt(currentLookAt.current)
  })

  return null
}

export default CameraController
