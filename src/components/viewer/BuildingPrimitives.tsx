import { useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { LivelyGround, type LivelyPadStyle } from './LivelyGround'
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

interface CylinderPartProps {
  position: [number, number, number]
  radiusTop: number
  radiusBottom?: number
  height: number
  radialSegments?: number
  rotation?: [number, number, number]
  material: THREE.Material
  castShadow?: boolean
  receiveShadow?: boolean
}

export function CylinderPart({
  position,
  radiusTop,
  radiusBottom = radiusTop,
  height,
  radialSegments = 16,
  rotation = [0, 0, 0],
  material,
  castShadow = true,
  receiveShadow = true,
}: CylinderPartProps) {
  return (
    <mesh
      position={position}
      rotation={rotation}
      material={material}
      castShadow={castShadow}
      receiveShadow={receiveShadow}
    >
      <cylinderGeometry args={[radiusTop, radiusBottom, height, radialSegments]} />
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

interface FramedWirePanelProps {
  position: [number, number, number]
  size: [number, number]
  rotation?: [number, number, number]
  frameThickness?: number
  frameDepth?: number
  midVerticalBars?: number
  midHorizontalBars?: number
  frameMaterial?: THREE.Material
}

export function FramedWirePanel({
  position,
  size,
  rotation = [0, 0, 0],
  frameThickness = 0.038,
  frameDepth = 0.038,
  midVerticalBars = 0,
  midHorizontalBars = 0,
  frameMaterial,
}: FramedWirePanelProps) {
  const mats = getSharedMaterials()
  const mat = frameMaterial ?? mats.woodDark
  const [w, h] = size
  const innerW = Math.max(0.05, w - frameThickness * 2)
  const innerH = Math.max(0.05, h - frameThickness * 2)

  return (
    <group position={position} rotation={rotation}>
      <mesh material={mats.wireMesh}>
        <planeGeometry args={[innerW + 0.01, innerH + 0.01]} />
      </mesh>
      {/* Top & bottom rails */}
      <BoxPart position={[0, h / 2 - frameThickness / 2, 0]} size={[w, frameThickness, frameDepth]} material={mat} />
      <BoxPart position={[0, -h / 2 + frameThickness / 2, 0]} size={[w, frameThickness, frameDepth]} material={mat} />
      {/* Left & right stiles */}
      <BoxPart position={[-w / 2 + frameThickness / 2, 0, 0]} size={[frameThickness, innerH, frameDepth]} material={mat} />
      <BoxPart position={[w / 2 - frameThickness / 2, 0, 0]} size={[frameThickness, innerH, frameDepth]} material={mat} />
      {/* Optional intermediate muntin bars */}
      {Array.from({ length: midVerticalBars }).map((_, idx) => {
        const x = -w / 2 + ((idx + 1) * w) / (midVerticalBars + 1)
        return (
          <BoxPart
            key={`v-${idx}`}
            position={[x, 0, 0]}
            size={[frameThickness * 0.8, innerH, frameDepth * 0.85]}
            material={mat}
          />
        )
      })}
      {Array.from({ length: midHorizontalBars }).map((_, idx) => {
        const y = -h / 2 + ((idx + 1) * h) / (midHorizontalBars + 1)
        return (
          <BoxPart
            key={`h-${idx}`}
            position={[0, y, 0]}
            size={[innerW, frameThickness * 0.8, frameDepth * 0.85]}
            material={mat}
          />
        )
      })}
    </group>
  )
}

interface FramedDoorProps {
  position: [number, number, number]
  size: [number, number]
  rotation?: [number, number, number]
  variant?: 'wood' | 'mesh' | 'wood-vent'
  hingeSide?: 'left' | 'right'
  zBrace?: boolean
}

export function FramedDoor({
  position,
  size,
  rotation = [0, 0, 0],
  variant = 'wood',
  hingeSide = 'left',
  zBrace = true,
}: FramedDoorProps) {
  const mats = getSharedMaterials()
  const [w, h] = size
  const jamb = 0.036
  const depth = 0.044
  const leafW = Math.max(0.12, w - jamb * 2 - 0.008)
  const leafH = Math.max(0.12, h - jamb * 2 - 0.008)
  const hingeX = hingeSide === 'left' ? -leafW / 2 + 0.015 : leafW / 2 - 0.015
  const latchX = hingeSide === 'left' ? leafW / 2 - 0.03 : -leafW / 2 + 0.03
  const diagLen = Math.hypot(Math.max(0.05, leafW - 0.08), Math.max(0.05, leafH * 0.64))
  const diagAngle = Math.atan2(leafH * 0.64, Math.max(0.05, leafW - 0.08)) * (hingeSide === 'left' ? 1 : -1)

  return (
    <group position={position} rotation={rotation}>
      {/* Fixed outer jamb frame */}
      <BoxPart position={[0, h / 2 - jamb / 2, 0]} size={[w, jamb, depth]} material={mats.woodTrim} />
      <BoxPart position={[0, -h / 2 + jamb / 2, 0]} size={[w, jamb, depth]} material={mats.woodTrim} />
      <BoxPart position={[-w / 2 + jamb / 2, 0, 0]} size={[jamb, h - jamb * 2, depth]} material={mats.woodTrim} />
      <BoxPart position={[w / 2 - jamb / 2, 0, 0]} size={[jamb, h - jamb * 2, depth]} material={mats.woodTrim} />

      {/* Recessed door leaf clear of outer jamb corners */}
      <group position={[0, 0, 0.004]}>
        {variant === 'wood' && (
          <BoxPart position={[0, 0, -0.008]} size={[leafW, leafH, 0.024]} material={mats.woodLight} />
        )}
        {variant === 'mesh' && (
          <mesh position={[0, 0, -0.005]} material={mats.wireMesh}>
            <planeGeometry args={[leafW - 0.06, leafH - 0.06]} />
          </mesh>
        )}
        {variant === 'wood-vent' && (
          <>
            <BoxPart position={[0, -leafH * 0.19, -0.008]} size={[leafW, leafH * 0.62, 0.024]} material={mats.woodLight} />
            <mesh position={[0, leafH * 0.28, -0.004]} material={mats.wireMesh}>
              <planeGeometry args={[leafW - 0.07, leafH * 0.34]} />
            </mesh>
            <BoxPart position={[0, leafH * 0.11, 0]} size={[leafW, 0.04, 0.032]} material={mats.woodTrim} />
          </>
        )}

        {/* Leaf perimeter stiles & rails */}
        <BoxPart position={[0, leafH / 2 - 0.022, 0]} size={[leafW, 0.044, 0.03]} material={mats.woodTrim} />
        <BoxPart position={[0, -leafH / 2 + 0.022, 0]} size={[leafW, 0.044, 0.03]} material={mats.woodTrim} />
        <BoxPart position={[-leafW / 2 + 0.022, 0, 0]} size={[0.044, leafH - 0.08, 0.03]} material={mats.woodTrim} />
        <BoxPart position={[leafW / 2 - 0.022, 0, 0]} size={[0.044, leafH - 0.08, 0.03]} material={mats.woodTrim} />

        {/* Anti-sag diagonal brace */}
        {zBrace && (
          <BoxPart
            position={[0, 0, 0.014]}
            size={[diagLen, 0.036, 0.016]}
            rotation={[0, 0, diagAngle]}
            material={mats.woodDark}
          />
        )}

        {/* Strap hinges */}
        {[-leafH * 0.32, leafH * 0.32].map((hy, i) => (
          <BoxPart
            key={i}
            position={[hingeX + (hingeSide === 'left' ? 0.04 : -0.04), hy, 0.024]}
            size={[0.11, 0.026, 0.008]}
            material={mats.metalDark}
          />
        ))}

        {/* Barrel bolt latch + pull handle */}
        <BoxPart position={[latchX, 0.02, 0.026]} size={[0.08, 0.024, 0.015]} material={mats.metalDark} />
        <BoxPart position={[latchX, -0.06, 0.034]} size={[0.022, 0.09, 0.024]} material={mats.metal} />
      </group>
    </group>
  )
}

const gableGeometryCache = new Map<string, THREE.ExtrudeGeometry>()
const monoWallGeometryCache = new Map<string, THREE.ExtrudeGeometry>()

function getMonoSideWallGeometry(
  width: number,
  backRise: number,
  frontRise: number,
  thickness: number,
) {
  const key = `${width.toFixed(3)}-${backRise.toFixed(3)}-${frontRise.toFixed(3)}-${thickness.toFixed(3)}`
  const existing = monoWallGeometryCache.get(key)
  if (existing) return existing

  const halfW = width / 2
  const shape = new THREE.Shape()
  // Note: rotated [0, Math.PI/2, 0], local -X maps to world +Z and local +X maps to world -Z
  shape.moveTo(-halfW, 0)
  shape.lineTo(halfW, 0)
  shape.lineTo(halfW, Math.max(0.01, backRise))
  shape.lineTo(-halfW, Math.max(0.01, frontRise))
  shape.closePath()

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: false,
    curveSegments: 1,
  })
  geo.translate(0, 0, -thickness / 2)

  const uv = geo.attributes.uv
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, uv.getX(i) * 0.55, uv.getY(i) * 0.55)
  }
  uv.needsUpdate = true
  geo.computeVertexNormals()
  monoWallGeometryCache.set(key, geo)
  return geo
}

interface MonoSlopeSideWallProps {
  position: [number, number, number]
  width: number
  backHeight: number
  frontHeight: number
  thickness?: number
  material: THREE.Material
}

export function MonoSlopeSideWall({
  position,
  width,
  backHeight,
  frontHeight,
  thickness = 0.04,
  material,
}: MonoSlopeSideWallProps) {
  const geometry = getMonoSideWallGeometry(width, backHeight, frontHeight, thickness)
  return (
    <mesh
      position={position}
      geometry={geometry}
      rotation={[0, Math.PI / 2, 0]}
      material={material}
      castShadow
      receiveShadow
    />
  )
}

function getGableExtrudeGeometry(width: number, pitchAngleRad: number, thickness: number) {
  const key = `${width.toFixed(3)}-${pitchAngleRad.toFixed(4)}-${thickness.toFixed(3)}`
  const existing = gableGeometryCache.get(key)
  if (existing) return existing

  const halfW = width / 2
  const rise = halfW * Math.tan(pitchAngleRad)
  const shape = new THREE.Shape()
  shape.moveTo(-halfW, 0)
  shape.lineTo(halfW, 0)
  shape.lineTo(0, rise)
  shape.closePath()

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: false,
    curveSegments: 1,
  })
  geo.translate(0, 0, -thickness / 2)

  // Scale UVs so wood grain aligns proportionally to meters
  const uv = geo.attributes.uv
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, uv.getX(i) * 0.55, uv.getY(i) * 0.55)
  }
  uv.needsUpdate = true
  geo.computeVertexNormals()
  gableGeometryCache.set(key, geo)
  return geo
}

interface GableEndWallProps {
  position: [number, number, number]
  width: number
  pitchAngleRad: number
  thickness?: number
  material: THREE.Material
  withVentLouver?: boolean
}

export function GableEndWall({
  position,
  width,
  pitchAngleRad,
  thickness = 0.045,
  material,
  withVentLouver = false,
}: GableEndWallProps) {
  const mats = getSharedMaterials()
  const geometry = getGableExtrudeGeometry(width, pitchAngleRad, thickness)
  const rise = (width / 2) * Math.tan(pitchAngleRad)

  return (
    <group position={position}>
      <mesh
        geometry={geometry}
        rotation={[0, Math.PI / 2, 0]}
        material={material}
        castShadow
        receiveShadow
      />
      {withVentLouver && rise > 0.28 && (
        <group position={[0, rise * 0.45, 0]}>
          <BoxPart position={[0, 0, 0]} size={[thickness + 0.02, 0.16, 0.24]} material={mats.woodTrim} />
          <mesh position={[thickness / 2 + 0.012, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={mats.wireMesh}>
            <planeGeometry args={[0.18, 0.11]} />
          </mesh>
          <mesh position={[-thickness / 2 - 0.012, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={mats.wireMesh}>
            <planeGeometry args={[0.18, 0.11]} />
          </mesh>
        </group>
      )}
    </group>
  )
}

interface RoofTrussProps {
  position: [number, number, number]
  width: number
  pitchAngleRad: number
  overhang?: number
  withKingPost?: boolean
  withTieBeam?: boolean
  rafterDepth?: number
  rafterWidth?: number
  material?: THREE.Material
}

export function RoofTruss({
  position,
  width,
  pitchAngleRad,
  overhang = 0.18,
  withKingPost = true,
  withTieBeam = true,
  rafterDepth = 0.07,
  rafterWidth = 0.045,
  material,
}: RoofTrussProps) {
  const mats = getSharedMaterials()
  const mat = material ?? mats.woodDark
  const halfSpan = width / 2 + overhang
  const rafterLen = halfSpan / Math.cos(pitchAngleRad)
  const peakRise = (width / 2) * Math.tan(pitchAngleRad)
  const midDrop = (halfSpan * Math.tan(pitchAngleRad)) / 2

  return (
    <group position={position}>
      {/* Left & Right sloped rafters */}
      <BoxPart
        position={[0, peakRise - midDrop - rafterDepth / 2, halfSpan / 2]}
        size={[rafterWidth, rafterDepth, rafterLen]}
        rotation={[pitchAngleRad, 0, 0]}
        material={mat}
      />
      <BoxPart
        position={[0, peakRise - midDrop - rafterDepth / 2, -halfSpan / 2]}
        size={[rafterWidth, rafterDepth, rafterLen]}
        rotation={[-pitchAngleRad, 0, 0]}
        material={mat}
      />
      {/* Bottom tie chord */}
      {withTieBeam && (
        <BoxPart
          position={[0, rafterDepth / 2 - 0.01, 0]}
          size={[rafterWidth, rafterDepth * 0.9, width]}
          material={mat}
        />
      )}
      {/* Vertical king post & diagonal struts for wider trusses */}
      {withKingPost && peakRise > 0.25 && (
        <BoxPart
          position={[0, peakRise / 2, 0]}
          size={[rafterWidth, peakRise - 0.04, rafterWidth]}
          material={mat}
        />
      )}
    </group>
  )
}

interface GroundTerrainProps {
  lengthM: number
  widthM: number
  padStyle?: LivelyPadStyle
  lively?: boolean
}

export function GroundTerrain({
  lengthM,
  widthM,
  padStyle = 'soil',
  lively = true,
}: GroundTerrainProps) {
  const mats = getSharedMaterials()

  if (lively) {
    return <LivelyGround lengthM={lengthM} widthM={widthM} padStyle={padStyle} />
  }

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.025, 0]} material={mats.turf} receiveShadow>
        <circleGeometry args={[Math.max(lengthM, widthM) * 1.55 + 2.4, 56]} />
      </mesh>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.01, 0]}
        receiveShadow
        material={padStyle === 'concrete' ? mats.concrete : padStyle === 'gravel' ? mats.gravel : undefined}
      >
        <planeGeometry args={[lengthM + 0.65, widthM + 0.65]} />
        {padStyle === 'soil' && <meshStandardMaterial color="#BDAC90" roughness={0.96} />}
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
  fasciaMaterial?: THREE.Material
  overhang?: number
}

export function GableRoof({
  center,
  length,
  width,
  pitchAngleRad,
  material,
  ridgeMaterial,
  fasciaMaterial,
  overhang = 0.18,
}: GableRoofProps) {
  const mats = getSharedMaterials()
  const halfSpan = width / 2 + overhang
  const slopeWidth = halfSpan / Math.cos(pitchAngleRad)
  const ridgeDrop = (halfSpan * Math.tan(pitchAngleRad)) / 2
  const eaveDrop = halfSpan * Math.tan(pitchAngleRad)
  const panelLen = length + overhang * 2
  const trimMat = fasciaMaterial ?? mats.woodTrim

  return (
    <group position={center}>
      {/* Two roof slopes */}
      <mesh
        position={[0, -ridgeDrop, halfSpan / 2]}
        rotation={[pitchAngleRad, 0, 0]}
        material={material}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[panelLen, 0.04, slopeWidth]} />
      </mesh>
      <mesh
        position={[0, -ridgeDrop, -halfSpan / 2]}
        rotation={[-pitchAngleRad, 0, 0]}
        material={material}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[panelLen, 0.04, slopeWidth]} />
      </mesh>

      {/* Ridge cap flashing */}
      <mesh position={[0, 0.024, 0]} material={ridgeMaterial ?? mats.metalDark} castShadow>
        <boxGeometry args={[panelLen + 0.03, 0.042, 0.14]} />
      </mesh>

      {/* Front & back eave fascia boards */}
      <BoxPart
        position={[0, -eaveDrop - 0.02, halfSpan]}
        size={[panelLen, 0.075, 0.024]}
        material={trimMat}
      />
      <BoxPart
        position={[0, -eaveDrop - 0.02, -halfSpan]}
        size={[panelLen, 0.075, 0.024]}
        material={trimMat}
      />

      {/* Left & right gable rake trim */}
      {[-panelLen / 2, panelLen / 2].map((rx, idx) => (
        <group key={idx} position={[rx, 0, 0]}>
          <BoxPart
            position={[0, -ridgeDrop - 0.015, halfSpan / 2]}
            size={[0.024, 0.07, slopeWidth]}
            rotation={[pitchAngleRad, 0, 0]}
            material={trimMat}
          />
          <BoxPart
            position={[0, -ridgeDrop - 0.015, -halfSpan / 2]}
            size={[0.024, 0.07, slopeWidth]}
            rotation={[-pitchAngleRad, 0, 0]}
            material={trimMat}
          />
        </group>
      ))}
    </group>
  )
}

interface CleatedRampProps {
  start: [number, number]
  end: [number, number]
  z: number
  width: number
  cleatCount?: number
}

export function CleatedRamp({ start, end, z, width, cleatCount = 6 }: CleatedRampProps) {
  const mats = getSharedMaterials()
  const [sx, sy] = start
  const [ex, ey] = end
  const dx = ex - sx
  const dy = ey - sy
  const length = Math.hypot(dx, dy)
  const angleZ = Math.atan2(dy, dx)
  const midX = (sx + ex) / 2
  const midY = (sy + ey) / 2

  return (
    <group position={[midX, midY, z]} rotation={[0, 0, angleZ]}>
      <BoxPart position={[0, 0, 0]} size={[length, 0.028, width]} material={mats.woodInterior} />
      {Array.from({ length: cleatCount }).map((_, idx) => {
        const cx = -length * 0.4 + ((idx + 0.5) / cleatCount) * length * 0.8
        return (
          <BoxPart
            key={idx}
            position={[cx, 0.02, 0]}
            size={[0.024, 0.018, width - 0.03]}
            material={mats.woodTrim}
          />
        )
      })}
    </group>
  )
}

export function PoultryFeeder({
  position,
  ceilingY = 1.48,
}: {
  position: [number, number, number]
  ceilingY?: number
}) {
  const mats = getSharedMaterials()
  const baseY = position[1]
  const cableStart = 0.35
  const cableEnd = Math.max(cableStart + 0.05, ceilingY - baseY)
  const cableLen = cableEnd - cableStart
  return (
    <group position={position}>
      {/* Suspension wire anchored continuously up to overhead beam/frame */}
      <CylinderPart
        position={[0, cableStart + cableLen / 2, 0]}
        radiusTop={0.005}
        height={cableLen}
        material={mats.metal}
      />
      {/* Base feeding pan */}
      <CylinderPart position={[0, 0.05, 0]} radiusTop={0.17} radiusBottom={0.14} height={0.06} material={mats.plasticRed} />
      {/* Feed hopper cylinder */}
      <CylinderPart position={[0, 0.19, 0]} radiusTop={0.11} radiusBottom={0.12} height={0.26} material={mats.plasticWhite} />
      {/* Conical lid */}
      <CylinderPart position={[0, 0.34, 0]} radiusTop={0.03} radiusBottom={0.125} height={0.05} material={mats.plasticRed} />
    </group>
  )
}

export function PoultryDrinker({
  position,
  ceilingY = 1.48,
}: {
  position: [number, number, number]
  ceilingY?: number
}) {
  const mats = getSharedMaterials()
  const baseY = position[1]
  const cableStart = 0.29
  const cableEnd = Math.max(cableStart + 0.05, ceilingY - baseY)
  const cableLen = cableEnd - cableStart
  return (
    <group position={position}>
      <CylinderPart
        position={[0, cableStart + cableLen / 2, 0]}
        radiusTop={0.005}
        height={cableLen}
        material={mats.metal}
      />
      <CylinderPart position={[0, 0.04, 0]} radiusTop={0.15} radiusBottom={0.13} height={0.05} material={mats.plasticRed} />
      <CylinderPart position={[0, 0.16, 0]} radiusTop={0.08} radiusBottom={0.13} height={0.22} material={mats.plasticRed} />
      <CylinderPart position={[0, 0.28, 0]} radiusTop={0.04} radiusBottom={0.08} height={0.04} material={mats.plasticWhite} />
    </group>
  )
}
