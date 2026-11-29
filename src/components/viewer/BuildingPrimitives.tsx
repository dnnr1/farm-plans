import { useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { getSharedMaterials } from './materials'

export interface ModelViewProps {
  interiorMode?: boolean
  exploded?: boolean
}

interface ExplodableProps {
  offset?: [number, number, number]
  exploded?: boolean
  hiddenInInterior?: boolean
  interiorMode?: boolean
  children: ReactNode
}

export function ExplodableGroup({
  offset = [0, 0, 0],
  exploded = false,
  hiddenInInterior = false,
  interiorMode = false,
  children,
}: ExplodableProps) {
  const groupRef = useRef<THREE.Group>(null)
  const target = useRef(new THREE.Vector3(0, 0, 0))

  useFrame((_, delta) => {
    if (!groupRef.current) return
    const factor = exploded ? 1 : 0
    target.current.set(offset[0] * factor, offset[1] * factor, offset[2] * factor)
    groupRef.current.position.lerp(target.current, Math.min(1, delta * 8))
  })

  if (hiddenInInterior && interiorMode) {
    return null
  }

  return <group ref={groupRef}>{children}</group>
}

interface BoxPartProps {
  position: [number, number, number]
  size: [number, number, number]
  rotation?: [number, number, number]
  material: THREE.Material
  castShadow?: boolean
  receiveShadow?: boolean
}

export function BoxPart({
  position,
  size,
  rotation = [0, 0, 0],
  material,
  castShadow = true,
  receiveShadow = true,
}: BoxPartProps) {
  return (
    <mesh
      position={position}
      rotation={rotation}
      material={material}
      castShadow={castShadow}
      receiveShadow={receiveShadow}
    >
      <boxGeometry args={size} />
    </mesh>
  )
}

interface WirePanelProps {
  position: [number, number, number]
  size: [number, number]
  rotation?: [number, number, number]
}

export function WirePanel({ position, size, rotation = [0, 0, 0] }: WirePanelProps) {
  const mats = getSharedMaterials()
  return (
    <mesh position={position} rotation={rotation} material={mats.wireMesh}>
      <planeGeometry args={size} />
    </mesh>
  )
}

interface GroundTerrainProps {
  lengthM: number
  widthM: number
  padStyle?: 'soil' | 'concrete' | 'gravel'
}

export function GroundTerrain({ lengthM, widthM, padStyle = 'soil' }: GroundTerrainProps) {
  const mats = getSharedMaterials()
  const padColor =
    padStyle === 'concrete' ? '#C7C5BD' : padStyle === 'gravel' ? '#B9B2A3' : '#C7B89E'

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <circleGeometry args={[Math.max(lengthM, widthM) * 1.6 + 2.5, 48]} />
        <meshStandardMaterial color="#87A678" roughness={0.96} />
      </mesh>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.008, 0]}
        receiveShadow
        material={padStyle === 'concrete' ? mats.concrete : undefined}
      >
        <planeGeometry args={[lengthM + 0.7, widthM + 0.7]} />
        {padStyle !== 'concrete' && <meshStandardMaterial color={padColor} roughness={0.95} />}
      </mesh>
    </group>
  )
}

interface GableRoofProps {
  center: [number, number, number]
  length: number
  width: number
  pitchAngleRad: number
  material: THREE.Material
  ridgeMaterial?: THREE.Material
  overhang?: number
}

export function GableRoof({
  center,
  length,
  width,
  pitchAngleRad,
  material,
  ridgeMaterial,
  overhang = 0.18,
}: GableRoofProps) {
  const mats = getSharedMaterials()
  const halfSpan = width / 2 + overhang
  const slopeWidth = halfSpan / Math.cos(pitchAngleRad)
  const ridgeDrop = (halfSpan * Math.tan(pitchAngleRad)) / 2
  const panelLen = length + overhang * 2

  return (
    <group position={center}>
      <mesh
        position={[0, -ridgeDrop, halfSpan / 2]}
        rotation={[pitchAngleRad, 0, 0]}
        material={material}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[panelLen, 0.045, slopeWidth]} />
      </mesh>
      <mesh
        position={[0, -ridgeDrop, -halfSpan / 2]}
        rotation={[-pitchAngleRad, 0, 0]}
        material={material}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[panelLen, 0.045, slopeWidth]} />
      </mesh>
      <mesh
        position={[0, 0.025, 0]}
        material={ridgeMaterial ?? mats.metalDark}
        castShadow
      >
        <boxGeometry args={[panelLen + 0.02, 0.05, 0.12]} />
      </mesh>
    </group>
  )
}
