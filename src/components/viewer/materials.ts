import * as THREE from 'three'

function makeWoodTexture(
  baseHex: string,
  grainHex: string,
  plankSeamHex: string,
  plankCount = 4,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = baseHex
    ctx.fillRect(0, 0, 256, 256)

    // Subtle plank shade variation
    const plankH = 256 / plankCount
    for (let p = 0; p < plankCount; p++) {
      if (p % 2 === 1) {
        ctx.fillStyle = 'rgba(0,0,0,0.035)'
        ctx.fillRect(0, p * plankH, 256, plankH)
      }
    }

    // Organic wood fibers
    ctx.strokeStyle = grainHex
    ctx.lineWidth = 1.6
    for (let i = 0; i < 44; i++) {
      const y = (i / 44) * 256
      ctx.globalAlpha = 0.11 + (i % 4) * 0.045
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.bezierCurveTo(
        80,
        y + (i % 2 === 0 ? 3.5 : -3.5),
        175,
        y + (i % 3 === 0 ? -2.5 : 2.5),
        256,
        y,
      )
      ctx.stroke()
    }

    // Plank tongue-and-groove shadow joints
    ctx.globalAlpha = 0.3
    ctx.strokeStyle = plankSeamHex
    ctx.lineWidth = 1.8
    for (let p = 1; p < plankCount; p++) {
      const py = p * plankH
      ctx.beginPath()
      ctx.moveTo(0, py)
      ctx.lineTo(256, py)
      ctx.stroke()
    }
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function makeWireMeshTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 128
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.clearRect(0, 0, 128, 128)
    ctx.strokeStyle = '#53605A'
    ctx.lineWidth = 3.2
    const step = 16
    for (let x = 0; x <= 128; x += step) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, 128)
      ctx.stroke()
    }
    for (let y = 0; y <= 128; y += step) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(128, y)
      ctx.stroke()
    }
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(8, 6)
  return tex
}

function makeCorrugatedTexture(
  baseHex: string,
  ribDarkHex: string,
  ribLightHex: string,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = baseHex
    ctx.fillRect(0, 0, 256, 256)
    for (let x = 0; x < 256; x += 16) {
      ctx.fillStyle = ribDarkHex
      ctx.globalAlpha = 0.28
      ctx.fillRect(x, 0, 5, 256)
      ctx.fillStyle = ribLightHex
      ctx.globalAlpha = 0.14
      ctx.fillRect(x + 6, 0, 3, 256)
    }
    // Horizontal sheet overlap seams
    ctx.globalAlpha = 0.22
    ctx.fillStyle = ribDarkHex
    ctx.fillRect(0, 126, 256, 3)
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(5, 2)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function makeMasonryTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = '#9D9C94'
    ctx.fillRect(0, 0, 256, 256)
    const rows = 8
    const cols = 4
    const rowH = 256 / rows
    const colW = 256 / cols

    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (colW / 2)
      for (let c = -1; c <= cols; c++) {
        const x = c * colW + offset
        const y = r * rowH
        const tone = (r * 7 + c * 13) % 3
        ctx.fillStyle = tone === 0 ? '#A8A7A0' : tone === 1 ? '#9E9D95' : '#96958E'
        ctx.fillRect(x + 2, y + 2, colW - 4, rowH - 4)
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(3, 1.5)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function makeConcreteTexture(baseHex: string, speckHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = baseHex
    ctx.fillRect(0, 0, 256, 256)
    ctx.fillStyle = speckHex
    for (let i = 0; i < 650; i++) {
      const x = (i * 73) % 256
      const y = (i * 137) % 256
      const size = (i % 3) + 1
      ctx.globalAlpha = 0.08 + (i % 4) * 0.03
      ctx.fillRect(x, y, size, size)
    }
    // Control joint hairline grid
    ctx.globalAlpha = 0.16
    ctx.strokeStyle = '#6E6E68'
    ctx.lineWidth = 1.5
    ctx.strokeRect(0, 0, 256, 256)
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(3, 2)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function makeTurfTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = '#85A375'
    ctx.fillRect(0, 0, 256, 256)
    for (let i = 0; i < 900; i++) {
      const x = (i * 53) % 256
      const y = (i * 97) % 256
      ctx.fillStyle = i % 2 === 0 ? '#749265' : '#96B586'
      ctx.globalAlpha = 0.28
      ctx.fillRect(x, y, 2, 3)
    }
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(6, 6)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function makeGravelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = '#B7B0A1'
    ctx.fillRect(0, 0, 256, 256)
    const tones = ['#9D978A', '#C8C1B4', '#8A8478', '#AAA395']
    for (let i = 0; i < 800; i++) {
      const x = (i * 41) % 256
      const y = (i * 89) % 256
      ctx.fillStyle = tones[i % tones.length]
      ctx.globalAlpha = 0.55
      ctx.fillRect(x, y, 3 + (i % 3), 2 + (i % 3))
    }
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(4, 3)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

let cachedMaterials: ReturnType<typeof createMaterials> | null = null

function createMaterials() {
  const woodLightTex = makeWoodTexture('#D4B187', '#A98258', '#6B482B', 5)
  const woodDarkTex = makeWoodTexture('#966840', '#694425', '#442A15', 3)
  const woodTrimTex = makeWoodTexture('#724E32', '#4D321D', '#352010', 2)
  const woodInteriorTex = makeWoodTexture('#E3CAA5', '#C7A67A', '#9A784E', 4)
  const meshTex = makeWireMeshTexture()
  const roofTerraTex = makeCorrugatedTexture('#A85139', '#6B2B1B', '#C96D54')
  const roofGreenTex = makeCorrugatedTexture('#2D6A4F', '#183C2B', '#488A6C')
  const roofZincTex = makeCorrugatedTexture('#8F9893', '#5F6863', '#B8C0BC')
  const masonryTex = makeMasonryTexture()
  const concreteTex = makeConcreteTexture('#BEBDB5', '#8C8C84')
  const turfTex = makeTurfTexture()
  const gravelTex = makeGravelTexture()

  return {
    woodLight: new THREE.MeshStandardMaterial({
      map: woodLightTex,
      roughness: 0.78,
      metalness: 0.03,
    }),
    woodDark: new THREE.MeshStandardMaterial({
      map: woodDarkTex,
      roughness: 0.82,
      metalness: 0.04,
    }),
    woodTrim: new THREE.MeshStandardMaterial({
      map: woodTrimTex,
      roughness: 0.74,
      metalness: 0.05,
    }),
    woodInterior: new THREE.MeshStandardMaterial({
      map: woodInteriorTex,
      roughness: 0.75,
      metalness: 0.02,
    }),
    roofTerracotta: new THREE.MeshStandardMaterial({
      map: roofTerraTex,
      roughness: 0.62,
      metalness: 0.12,
    }),
    roofMetalGreen: new THREE.MeshStandardMaterial({
      map: roofGreenTex,
      roughness: 0.42,
      metalness: 0.45,
    }),
    roofZinc: new THREE.MeshStandardMaterial({
      map: roofZincTex,
      roughness: 0.36,
      metalness: 0.65,
    }),
    masonryBlock: new THREE.MeshStandardMaterial({
      map: masonryTex,
      roughness: 0.9,
      metalness: 0.03,
    }),
    metal: new THREE.MeshStandardMaterial({
      color: '#7E8782',
      roughness: 0.34,
      metalness: 0.76,
    }),
    metalDark: new THREE.MeshStandardMaterial({
      color: '#2B312E',
      roughness: 0.42,
      metalness: 0.68,
    }),
    wireMesh: new THREE.MeshStandardMaterial({
      map: meshTex,
      transparent: true,
      alphaTest: 0.18,
      side: THREE.DoubleSide,
      roughness: 0.45,
      metalness: 0.52,
    }),
    concrete: new THREE.MeshStandardMaterial({
      map: concreteTex,
      roughness: 0.92,
      metalness: 0.02,
    }),
    concreteDark: new THREE.MeshStandardMaterial({
      color: '#7F807A',
      roughness: 0.9,
      metalness: 0.04,
    }),
    turf: new THREE.MeshStandardMaterial({
      map: turfTex,
      roughness: 0.96,
      metalness: 0,
    }),
    gravel: new THREE.MeshStandardMaterial({
      map: gravelTex,
      roughness: 0.95,
      metalness: 0.02,
    }),
    water: new THREE.MeshStandardMaterial({
      color: '#4690B2',
      roughness: 0.12,
      metalness: 0.12,
      transparent: true,
      opacity: 0.86,
    }),
    rubber: new THREE.MeshStandardMaterial({
      color: '#242725',
      roughness: 0.88,
      metalness: 0.05,
    }),
    translucentRoof: new THREE.MeshStandardMaterial({
      color: '#DCEEE6',
      roughness: 0.28,
      metalness: 0.05,
      transparent: true,
      opacity: 0.58,
    }),
    glass: new THREE.MeshStandardMaterial({
      color: '#B8D4CE',
      roughness: 0.15,
      metalness: 0.15,
      transparent: true,
      opacity: 0.52,
    }),
    plasticRed: new THREE.MeshStandardMaterial({
      color: '#B84032',
      roughness: 0.45,
      metalness: 0.05,
    }),
    plasticWhite: new THREE.MeshStandardMaterial({
      color: '#ECE9E0',
      roughness: 0.45,
      metalness: 0.04,
    }),
  }
}

export function getSharedMaterials() {
  if (!cachedMaterials) {
    cachedMaterials = createMaterials()
  }
  return cachedMaterials
}
