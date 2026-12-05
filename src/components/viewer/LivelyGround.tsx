import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function mulberry32(seed: number) {
  let a = seed >>> 0
  return function next() {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

let cachedMeadowTexture: THREE.CanvasTexture | null = null
let cachedMulchTexture: THREE.CanvasTexture | null = null
let cachedRiverGravelTexture: THREE.CanvasTexture | null = null

function getMeadowCanvasTexture(): THREE.CanvasTexture {
  if (cachedMeadowTexture) return cachedMeadowTexture
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 1024
  const ctx = canvas.getContext('2d')
  if (ctx) {
    // Rich sunlit Ghibli pastoral meadow base gradient
    const grad = ctx.createRadialGradient(512, 512, 60, 512, 512, 512)
    grad.addColorStop(0, '#98BE70')
    grad.addColorStop(0.45, '#82AC5D')
    grad.addColorStop(0.82, '#6E994E')
    grad.addColorStop(1, '#7CA163')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 1024, 1024)

    const rand = mulberry32(104729)
    // Dappled warm sunlight & lush clover patches
    for (let i = 0; i < 320; i++) {
      const x = rand() * 1024
      const y = rand() * 1024
      const r = 16 + rand() * 58
      ctx.fillStyle =
        i % 4 === 0 ? '#B2D483' : i % 4 === 1 ? '#679248' : i % 4 === 2 ? '#9CC372' : '#8AB462'
      ctx.globalAlpha = 0.18
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
    }

    // Soft warm earthen halo around the central coop pad & front footpath
    ctx.globalAlpha = 0.22
    const pathGrad = ctx.createRadialGradient(512, 585, 20, 512, 585, 175)
    pathGrad.addColorStop(0, '#C5B189')
    pathGrad.addColorStop(1, 'rgba(197, 177, 137, 0)')
    ctx.fillStyle = pathGrad
    ctx.fillRect(300, 400, 440, 370)

    // Fine painterly grass strokes & tiny sunlit clover speckles
    for (let i = 0; i < 4800; i++) {
      const x = rand() * 1024
      const y = rand() * 1024
      ctx.fillStyle = i % 3 === 0 ? '#58823D' : i % 3 === 1 ? '#B8D88B' : '#749F52'
      ctx.globalAlpha = 0.28
      ctx.fillRect(x, y, 2.2, 5 + rand() * 6)
    }

    for (let i = 0; i < 450; i++) {
      const x = rand() * 1024
      const y = rand() * 1024
      ctx.fillStyle = i % 2 === 0 ? '#FFFDF2' : '#F8DC6B'
      ctx.globalAlpha = 0.35
      ctx.beginPath()
      ctx.arc(x, y, 1.6 + rand() * 1.8, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  cachedMeadowTexture = tex
  return tex
}

function getMulchSoilTexture(): THREE.CanvasTexture {
  if (cachedMulchTexture) return cachedMulchTexture
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = '#B8A07E'
    ctx.fillRect(0, 0, 256, 256)
    const rand = mulberry32(88213)
    // Earthy soil + golden straw/shavings flecks
    for (let i = 0; i < 900; i++) {
      const x = rand() * 256
      const y = rand() * 256
      ctx.fillStyle = i % 3 === 0 ? '#D8BE86' : i % 3 === 1 ? '#9E8564' : '#C9AE7C'
      ctx.globalAlpha = 0.42
      ctx.fillRect(x, y, 2 + rand() * 4, 1.5 + rand() * 2)
    }
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(3, 2)
  tex.colorSpace = THREE.SRGBColorSpace
  cachedMulchTexture = tex
  return tex
}

function getRiverGravelTexture(): THREE.CanvasTexture {
  if (cachedRiverGravelTexture) return cachedRiverGravelTexture
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = '#ABA69B'
    ctx.fillRect(0, 0, 256, 256)
    const rand = mulberry32(55109)
    const tones = ['#C5C1B7', '#8F8B81', '#B8B3A8', '#9D988E', '#D0CCC2']
    for (let i = 0; i < 1100; i++) {
      const x = rand() * 256
      const y = rand() * 256
      const rx = 1.8 + rand() * 3.4
      const ry = 1.4 + rand() * 2.6
      ctx.fillStyle = tones[i % tones.length]
      ctx.globalAlpha = 0.55
      ctx.beginPath()
      ctx.ellipse(x, y, rx, ry, rand() * Math.PI, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(3, 2)
  tex.colorSpace = THREE.SRGBColorSpace
  cachedRiverGravelTexture = tex
  return tex
}

export type LivelyPadStyle = 'soil' | 'concrete' | 'gravel' | 'pasture'

interface GrassBladeData {
  x: number
  z: number
  scaleY: number
  scaleXZ: number
  rotY: number
  tiltX: number
  phase: number
  colorHex: string
}

interface FlowerData {
  x: number
  y: number
  z: number
  scale: number
  colorHex: string
}

interface LivelyGroundProps {
  lengthM: number
  widthM: number
  padStyle?: LivelyPadStyle
}

export function LivelyGround({ lengthM, widthM, padStyle = 'soil' }: LivelyGroundProps) {
  const grassRef = useRef<THREE.InstancedMesh>(null)
  const flowerRef = useRef<THREE.InstancedMesh>(null)
  const strawRef = useRef<THREE.InstancedMesh>(null)

  const meadowTex = useMemo(() => getMeadowCanvasTexture(), [])
  const mulchTex = useMemo(() => getMulchSoilTexture(), [])
  const gravelTex = useMemo(() => getRiverGravelTexture(), [])

  const hx = lengthM / 2
  const hz = widthM / 2
  const outerRadius = Math.max(lengthM, widthM) * 1.55 + 2.35
  // Extra left offset only for compact coop's external nest box; symmetric apron for other models
  const hasLeftProjection = padStyle === 'soil' && Math.abs(lengthM - 3.0) < 0.05 && Math.abs(widthM - 1.8) < 0.05
  const padCenterX = hasLeftProjection ? -0.04 : 0
  const padLen = lengthM + (hasLeftProjection ? 0.6 : 0.54)
  const padWid = widthM + 0.52
  const showStraw = padStyle === 'soil' || padStyle === 'pasture'
  const showDustBath = padStyle === 'soil' && lengthM >= 2.8 && lengthM <= 4.8

  const { grassBlades, flowers, strawWisps, steppingStones, riverPebbles } = useMemo(() => {
    const seed = Math.round(lengthM * 1000 + widthM * 317) + 42077
    const rand = mulberry32(seed)
    const grassColors = ['#659848', '#7CB05A', '#94C36C', '#56863C', '#A8CF7C']
    const flowerColors = ['#FFFDF5', '#F7D45E', '#FFFDF5', '#F2A7B5', '#D6C4F0']

    const blades: GrassBladeData[] = []
    const blooms: FlowerData[] = []

    const isInsideExclusion = (x: number, z: number) => {
      if (padStyle === 'pasture') {
        // Only clear skid runner strips so grazed clover can still dot the mobile pasture
        if (Math.abs(x) < hx + 0.14 && Math.abs(Math.abs(z) - 0.72) < 0.14) return true
      } else if (
        x > padCenterX - padLen / 2 - 0.1 &&
        x < padCenterX + padLen / 2 + 0.1 &&
        z > -padWid / 2 - 0.1 &&
        z < padWid / 2 + 0.1
      ) {
        return true
      }
      // Clear front stepping-stone garden walkway zone
      if (x > -hx * 0.68 && x < hx * 0.82 && z >= hz + 0.2 && z < hz + 1.65) {
        return true
      }
      return false
    }

    // For pasture (Mobile Chicken Tractor), add short grazed grass tufts inside the run
    if (padStyle === 'pasture') {
      for (let g = 0; g < 26; g++) {
        const gx = -hx + 0.25 + rand() * (lengthM - 0.5)
        const gz = -hz + 0.22 + rand() * (widthM - 0.44)
        for (let b = 0; b < 3; b++) {
          blades.push({
            x: gx + (rand() - 0.5) * 0.16,
            z: gz + (rand() - 0.5) * 0.16,
            scaleY: 0.42 + rand() * 0.32,
            scaleXZ: 0.75 + rand() * 0.35,
            rotY: rand() * Math.PI * 2,
            tiltX: 0.16 + rand() * 0.2,
            phase: rand() * Math.PI * 2,
            colorHex: grassColors[Math.floor(rand() * grassColors.length)],
          })
        }
      }
    }

    // Scale meadow clump count & radius dynamically to structure dimensions
    const targetClumps = Math.round(115 + (lengthM + widthM) * 9)
    const minMeadowR = Math.min(hx, hz) * 0.92
    const maxMeadowR = Math.min(outerRadius - 0.55, Math.hypot(hx, hz) + 2.35)
    let attempts = 0
    let clumpsPlaced = 0
    while (clumpsPlaced < targetClumps && attempts < targetClumps * 12) {
      attempts++
      const angle = rand() * Math.PI * 2
      const dist = minMeadowR + Math.pow(rand(), 0.72) * (maxMeadowR - minMeadowR)
      const cx = Math.cos(angle) * dist
      const cz = Math.sin(angle) * dist
      if (isInsideExclusion(cx, cz)) continue

      clumpsPlaced++
      const bladesInClump = 5 + Math.floor(rand() * 3)
      for (let b = 0; b < bladesInClump; b++) {
        const bx = cx + (rand() - 0.5) * 0.26
        const bz = cz + (rand() - 0.5) * 0.26
        if (isInsideExclusion(bx, bz)) continue
        blades.push({
          x: bx,
          z: bz,
          scaleY: 0.78 + rand() * 0.88,
          scaleXZ: 0.88 + rand() * 0.52,
          rotY: rand() * Math.PI * 2,
          tiltX: 0.12 + rand() * 0.24,
          phase: rand() * Math.PI * 2,
          colorHex: grassColors[Math.floor(rand() * grassColors.length)],
        })
      }

      if (rand() < 0.68) {
        const count = 1 + (rand() < 0.45 ? 1 : 0)
        for (let f = 0; f < count; f++) {
          const fx = cx + (rand() - 0.5) * 0.22
          const fz = cz + (rand() - 0.5) * 0.22
          if (isInsideExclusion(fx, fz)) continue
          blooms.push({
            x: fx,
            y: 0.055 + rand() * 0.065,
            z: fz,
            scale: 0.78 + rand() * 0.55,
            colorHex: flowerColors[Math.floor(rand() * flowerColors.length)],
          })
        }
      }
    }

    // Golden straw & wood shavings scattered on soil/pasture enclosures
    const wisps: Array<{ x: number; z: number; rotY: number; scale: number; colorHex: string }> = []
    if (showStraw) {
      const strawTones = ['#DFC17B', '#D3B066', '#E8CE8E']
      const wispCount = padStyle === 'pasture' ? 55 : 95
      for (let s = 0; s < wispCount; s++) {
        const sx = -hx + 0.16 + rand() * (lengthM - 0.32)
        const sz = -hz + 0.15 + rand() * (widthM - 0.3)
        wisps.push({
          x: sx,
          z: sz,
          rotY: rand() * Math.PI,
          scale: 0.72 + rand() * 0.75,
          colorHex: strawTones[s % strawTones.length],
        })
      }
    }

    // Stepping stones tailored to the building's front doorway geometry
    let stones: Array<{ x: number; z: number; rx: number; rz: number; rot: number; color: string }>
    if (widthM >= 3.8) {
      // Wide central double-door flagstone walkway (e.g. Utility Barn / Shed)
      stones = [
        { x: -0.28, z: hz + 0.5, rx: 0.27, rz: 0.18, rot: 0.06, color: '#A8A499' },
        { x: 0.28, z: hz + 0.5, rx: 0.27, rz: 0.18, rot: -0.05, color: '#9E9A90' },
        { x: -0.24, z: hz + 0.92, rx: 0.25, rz: 0.17, rot: -0.12, color: '#B2AEA3' },
        { x: 0.25, z: hz + 0.94, rx: 0.25, rz: 0.17, rot: 0.14, color: '#A5A196' },
        { x: 0.0, z: hz + 1.36, rx: 0.28, rz: 0.18, rot: 0.08, color: '#ACA89D' },
      ]
    } else if (lengthM <= 2.7) {
      // Compact front tending apron for elevated hutches & modular quail tiers
      stones = [
        { x: -0.48, z: hz + 0.48, rx: 0.21, rz: 0.15, rot: -0.1, color: '#A6A297' },
        { x: 0.0, z: hz + 0.48, rx: 0.23, rz: 0.16, rot: 0.08, color: '#B2AEA3' },
        { x: 0.48, z: hz + 0.48, rx: 0.21, rz: 0.15, rot: 0.16, color: '#9D998F' },
        { x: 0.05, z: hz + 0.88, rx: 0.22, rz: 0.16, rot: -0.2, color: '#ACA89D' },
        { x: 0.14, z: hz + 1.26, rx: 0.22, rz: 0.16, rot: 0.15, color: '#A39F94' },
      ]
    } else {
      // Branching garden path leading to shelter door (-X) and run/corridor gate (+X)
      const leftDoorX = -hx * 0.42
      const rightGateX = hx * 0.58
      stones = [
        { x: hx * 0.1, z: hz + 1.46, rx: 0.23, rz: 0.17, rot: 0.18, color: '#AAA69B' },
        { x: -hx * 0.06, z: hz + 1.12, rx: 0.21, rz: 0.16, rot: -0.28, color: '#9D998F' },
        { x: leftDoorX * 0.68, z: hz + 0.8, rx: 0.2, rz: 0.15, rot: 0.15, color: '#B2AEA3' },
        { x: leftDoorX, z: hz + 0.48, rx: 0.23, rz: 0.16, rot: -0.06, color: '#A5A196' },
        { x: rightGateX * 0.58, z: hz + 0.96, rx: 0.2, rz: 0.15, rot: 0.38, color: '#B0ACA0' },
        { x: rightGateX, z: hz + 0.52, rx: 0.22, rz: 0.16, rot: -0.2, color: '#9E9A90' },
      ]
    }

    // Decorative rounded river pebbles along gravel/concrete aprons
    const pebbles: Array<{ x: number; z: number; s: number; color: string }> = []
    if (padStyle === 'gravel' || padStyle === 'concrete') {
      const pColors = ['#9A968C', '#B4B0A5', '#88857C']
      for (let p = 0; p < 14; p++) {
        const side = p % 2 === 0 ? 1 : -1
        const px = -hx * 0.85 + rand() * (lengthM * 0.85)
        const pz = side * (padWid / 2 + 0.08 + rand() * 0.12)
        pebbles.push({
          x: px,
          z: pz,
          s: 0.04 + rand() * 0.035,
          color: pColors[p % pColors.length],
        })
      }
    }

    return {
      grassBlades: blades,
      flowers: blooms,
      strawWisps: wisps,
      steppingStones: stones,
      riverPebbles: pebbles,
    }
  }, [hx, hz, lengthM, outerRadius, padCenterX, padLen, padStyle, padWid, showStraw, widthM])

  const dummy = useMemo(() => new THREE.Object3D(), [])

  useLayoutEffect(() => {
    const color = new THREE.Color()

    if (grassRef.current) {
      grassBlades.forEach((b, idx) => {
        dummy.position.set(b.x, 0.055 * b.scaleY - 0.015, b.z)
        dummy.rotation.set(b.tiltX, b.rotY, 0)
        dummy.scale.set(b.scaleXZ, b.scaleY, b.scaleXZ)
        dummy.updateMatrix()
        grassRef.current!.setMatrixAt(idx, dummy.matrix)
        color.set(b.colorHex)
        grassRef.current!.setColorAt(idx, color)
      })
      grassRef.current.instanceMatrix.needsUpdate = true
      if (grassRef.current.instanceColor) grassRef.current.instanceColor.needsUpdate = true
    }

    if (flowerRef.current) {
      flowers.forEach((f, idx) => {
        dummy.position.set(f.x, f.y, f.z)
        dummy.rotation.set(0, idx * 1.1, 0)
        dummy.scale.setScalar(f.scale)
        dummy.updateMatrix()
        flowerRef.current!.setMatrixAt(idx, dummy.matrix)
        color.set(f.colorHex)
        flowerRef.current!.setColorAt(idx, color)
      })
      flowerRef.current.instanceMatrix.needsUpdate = true
      if (flowerRef.current.instanceColor) flowerRef.current.instanceColor.needsUpdate = true
    }

    if (strawRef.current) {
      strawWisps.forEach((w, idx) => {
        dummy.position.set(w.x, -0.004, w.z)
        dummy.rotation.set(0, w.rotY, 0)
        dummy.scale.set(w.scale, 1, w.scale)
        dummy.updateMatrix()
        strawRef.current!.setMatrixAt(idx, dummy.matrix)
        color.set(w.colorHex)
        strawRef.current!.setColorAt(idx, color)
      })
      strawRef.current.instanceMatrix.needsUpdate = true
      if (strawRef.current.instanceColor) strawRef.current.instanceColor.needsUpdate = true
    }
  }, [dummy, flowers, grassBlades, strawWisps])

  // Gentle breeze animation on grass tufts
  useFrame(({ clock }) => {
    if (!grassRef.current) return
    const t = clock.getElapsedTime()
    for (let i = 0; i < grassBlades.length; i++) {
      const b = grassBlades[i]
      const sway = Math.sin(t * 1.65 + b.phase + b.x * 0.7) * 0.065
      dummy.position.set(b.x, 0.055 * b.scaleY - 0.015, b.z)
      dummy.rotation.set(b.tiltX + sway, b.rotY, sway * 0.5)
      dummy.scale.set(b.scaleXZ, b.scaleY, b.scaleXZ)
      dummy.updateMatrix()
      grassRef.current.setMatrixAt(i, dummy.matrix)
    }
    grassRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <group>
      {/* Sunlit painterly meadow base */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <circleGeometry args={[outerRadius, 64]} />
        <meshStandardMaterial map={meadowTex} roughness={0.93} />
      </mesh>

      {/* Mobile tractor faint wheel/skid pasture tracks */}
      {padStyle === 'pasture' &&
        [-0.76, 0.76].map((tz, i) => (
          <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-0.45, -0.014, tz]} receiveShadow>
            <planeGeometry args={[lengthM + 1.3, 0.12]} />
            <meshStandardMaterial color="#759B52" roughness={0.96} />
          </mesh>
        ))}

      {/* Prepared foundation pad (soil+mulch, washed river gravel, or crushed stone sub-base around concrete) */}
      {padStyle !== 'pasture' && (
        <>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[padCenterX, -0.009, 0]} receiveShadow>
            <planeGeometry args={[padLen, padWid]} />
            <meshStandardMaterial
              map={padStyle === 'soil' ? mulchTex : gravelTex}
              color={padStyle === 'concrete' ? '#DEDAD0' : '#FFFFFF'}
              roughness={0.95}
            />
          </mesh>

          {/* 4-sided landscape edging framing the prepared pad */}
          <mesh position={[padCenterX, -0.003, padWid / 2]} receiveShadow castShadow>
            <boxGeometry args={[padLen + 0.04, 0.024, 0.04]} />
            <meshStandardMaterial
              color={padStyle === 'soil' ? '#7C5A3C' : '#858077'}
              roughness={0.88}
            />
          </mesh>
          <mesh position={[padCenterX, -0.003, -padWid / 2]} receiveShadow castShadow>
            <boxGeometry args={[padLen + 0.04, 0.024, 0.04]} />
            <meshStandardMaterial
              color={padStyle === 'soil' ? '#7C5A3C' : '#858077'}
              roughness={0.88}
            />
          </mesh>
          <mesh position={[padCenterX - padLen / 2, -0.003, 0]} receiveShadow castShadow>
            <boxGeometry args={[0.04, 0.024, padWid]} />
            <meshStandardMaterial
              color={padStyle === 'soil' ? '#7C5A3C' : '#858077'}
              roughness={0.88}
            />
          </mesh>
          <mesh position={[padCenterX + padLen / 2, -0.003, 0]} receiveShadow castShadow>
            <boxGeometry args={[0.04, 0.024, padWid]} />
            <meshStandardMaterial
              color={padStyle === 'soil' ? '#7C5A3C' : '#858077'}
              roughness={0.88}
            />
          </mesh>
        </>
      )}

      {/* Shallow hen dust-bath hollow inside poultry runs */}
      {showDustBath && (
        <>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[hx * 0.28, -0.006, -hz * 0.35]} receiveShadow>
            <circleGeometry args={[0.26, 24]} />
            <meshStandardMaterial color="#C8B28B" roughness={0.98} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[hx * 0.28, -0.005, -hz * 0.35]} receiveShadow>
            <ringGeometry args={[0.23, 0.29, 24]} />
            <meshStandardMaterial color="#A88F6B" roughness={0.96} />
          </mesh>
        </>
      )}

      {/* Smooth river pebbles bordering gravel & concrete pads */}
      {riverPebbles.map((pb, idx) => (
        <mesh
          key={`pb-${idx}`}
          position={[pb.x, pb.s * 0.35 - 0.008, pb.z]}
          scale={[1.35, 0.62, 1.05]}
          castShadow
          receiveShadow
        >
          <dodecahedronGeometry args={[pb.s, 0]} />
          <meshStandardMaterial color={pb.color} roughness={0.9} />
        </mesh>
      ))}

      {/* Garden stepping stones leading to doors */}
      {steppingStones.map((st, idx) => (
        <mesh
          key={idx}
          position={[st.x, -0.006, st.z]}
          rotation={[0, st.rot, 0]}
          scale={[st.rx, 1, st.rz]}
          receiveShadow
          castShadow
        >
          <cylinderGeometry args={[1, 1.08, 0.024, 7]} />
          <meshStandardMaterial color={st.color} roughness={0.9} />
        </mesh>
      ))}

      {/* Scenic Ghibli-style lush shrubs & mossy stones at outer corners (clear of dimension cotas) */}
      <group position={[-hx - 0.95, 0, -hz - 0.65]}>
        <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
          <dodecahedronGeometry args={[0.26, 1]} />
          <meshStandardMaterial color="#5A8C44" roughness={0.88} />
        </mesh>
        <mesh position={[0.22, 0.12, 0.14]} castShadow receiveShadow>
          <dodecahedronGeometry args={[0.19, 1]} />
          <meshStandardMaterial color="#72A455" roughness={0.88} />
        </mesh>
        <mesh position={[-0.18, 0.1, 0.18]} castShadow receiveShadow>
          <dodecahedronGeometry args={[0.16, 1]} />
          <meshStandardMaterial color="#84B565" roughness={0.88} />
        </mesh>
        {/* Tiny bush blossoms */}
        <mesh position={[0.06, 0.3, 0.08]}>
          <dodecahedronGeometry args={[0.035, 0]} />
          <meshStandardMaterial color="#F6B8C4" roughness={0.7} />
        </mesh>
        <mesh position={[0.24, 0.22, 0.18]}>
          <dodecahedronGeometry args={[0.03, 0]} />
          <meshStandardMaterial color="#FFFDF2" roughness={0.7} />
        </mesh>
      </group>

      <group position={[hx + 0.85, 0, -hz - 0.72]}>
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <dodecahedronGeometry args={[0.22, 1]} />
          <meshStandardMaterial color="#67994E" roughness={0.88} />
        </mesh>
        <mesh position={[-0.2, 0.1, 0.1]} castShadow receiveShadow>
          <dodecahedronGeometry args={[0.16, 1]} />
          <meshStandardMaterial color="#83B463" roughness={0.88} />
        </mesh>
        {/* Mossy garden stone */}
        <mesh position={[0.22, 0.05, 0.16]} scale={[1.3, 0.7, 1]} castShadow receiveShadow>
          <dodecahedronGeometry args={[0.12, 0]} />
          <meshStandardMaterial color="#8E8D84" roughness={0.92} />
        </mesh>
      </group>

      <group position={[-hx - 0.85, 0, hz + 0.78]}>
        <mesh position={[0, 0.05, 0]} scale={[1.35, 0.68, 1.05]} castShadow receiveShadow>
          <dodecahedronGeometry args={[0.13, 0]} />
          <meshStandardMaterial color="#96948A" roughness={0.92} />
        </mesh>
        <mesh position={[-0.16, 0.11, -0.1]} castShadow receiveShadow>
          <dodecahedronGeometry args={[0.15, 1]} />
          <meshStandardMaterial color="#76A858" roughness={0.88} />
        </mesh>
      </group>

      <group position={[hx + 0.92, 0, hz + 0.82]}>
        <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
          <dodecahedronGeometry args={[0.18, 1]} />
          <meshStandardMaterial color="#6EA052" roughness={0.88} />
        </mesh>
        <mesh position={[0.18, 0.08, -0.12]} castShadow receiveShadow>
          <dodecahedronGeometry args={[0.13, 1]} />
          <meshStandardMaterial color="#87B867" roughness={0.88} />
        </mesh>
        <mesh position={[0.04, 0.24, 0.05]}>
          <dodecahedronGeometry args={[0.03, 0]} />
          <meshStandardMaterial color="#F7D45E" roughness={0.7} />
        </mesh>
      </group>

      {/* Instanced 3D Grass Blades */}
      <instancedMesh
        ref={grassRef}
        args={[undefined, undefined, grassBlades.length]}
        castShadow
        receiveShadow
        frustumCulled={false}
      >
        <coneGeometry args={[0.022, 0.14, 4]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.82} />
      </instancedMesh>

      {/* Instanced Wildflowers & Clover Blossoms */}
      <instancedMesh
        ref={flowerRef}
        args={[undefined, undefined, flowers.length]}
        frustumCulled={false}
      >
        <dodecahedronGeometry args={[0.024, 0]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.65} />
      </instancedMesh>

      {/* Instanced Golden Straw Litter inside Soil/Pasture Enclosures */}
      {strawWisps.length > 0 && (
        <instancedMesh
          ref={strawRef}
          args={[undefined, undefined, strawWisps.length]}
          receiveShadow
          frustumCulled={false}
        >
          <boxGeometry args={[0.11, 0.006, 0.016]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.9} />
        </instancedMesh>
      )}
    </group>
  )
}
