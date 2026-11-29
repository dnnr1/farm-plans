import * as THREE from 'three'

function makeWoodTexture(baseHex: string, grainHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = baseHex
    ctx.fillRect(0, 0, 256, 256)
    ctx.strokeStyle = grainHex
    ctx.lineWidth = 2
    for (let i = 0; i < 36; i++) {
      const y = (i / 36) * 256
      ctx.globalAlpha = 0.12 + (i % 3) * 0.06
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.bezierCurveTo(85, y + (i % 2 === 0 ? 4 : -4), 170, y - 3, 256, y)
      ctx.stroke()
    }
    ctx.globalAlpha = 0.18
    ctx.strokeStyle = '#4A311D'
    ctx.lineWidth = 1.5
    for (let p = 64; p < 256; p += 64) {
      ctx.beginPath()
      ctx.moveTo(0, p)
      ctx.lineTo(256, p)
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
    ctx.strokeStyle = '#6D7A74'
    ctx.lineWidth = 3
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

function makeCorrugatedTexture(baseHex: string, ribHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 128
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = baseHex
    ctx.fillRect(0, 0, 128, 128)
    for (let x = 0; x < 128; x += 16) {
      ctx.fillStyle = ribHex
      ctx.globalAlpha = 0.28
      ctx.fillRect(x, 0, 6, 128)
    }
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(4, 2)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

let cachedMaterials: ReturnType<typeof createMaterials> | null = null

function createMaterials() {
  const woodLightTex = makeWoodTexture('#D4B187', '#A98258')
  const woodDarkTex = makeWoodTexture('#9C6F47', '#6E4A2B')
  const meshTex = makeWireMeshTexture()
  const roofTerraTex = makeCorrugatedTexture('#A85139', '#7B3624')
  const roofSlateTex = makeCorrugatedTexture('#4A5A53', '#2F3B36')

  return {
    woodLight: new THREE.MeshStandardMaterial({
      map: woodLightTex,
      roughness: 0.78,
      metalness: 0.04,
    }),
    woodDark: new THREE.MeshStandardMaterial({
      map: woodDarkTex,
      roughness: 0.82,
      metalness: 0.04,
    }),
    woodTrim: new THREE.MeshStandardMaterial({
      color: '#6F4E37',
      roughness: 0.75,
      metalness: 0.05,
    }),
    woodInterior: new THREE.MeshStandardMaterial({
      color: '#E3CAA5',
      roughness: 0.75,
      metalness: 0.02,
    }),
    roofTerracotta: new THREE.MeshStandardMaterial({
      map: roofTerraTex,
      roughness: 0.65,
      metalness: 0.12,
    }),
    roofMetalGreen: new THREE.MeshStandardMaterial({
      map: roofSlateTex,
      roughness: 0.45,
      metalness: 0.42,
    }),
    metal: new THREE.MeshStandardMaterial({
      color: '#5B6560',
      roughness: 0.35,
      metalness: 0.72,
    }),
    metalDark: new THREE.MeshStandardMaterial({
      color: '#2B312E',
      roughness: 0.42,
      metalness: 0.68,
    }),
    wireMesh: new THREE.MeshStandardMaterial({
      map: meshTex,
      transparent: true,
      alphaTest: 0.15,
      side: THREE.DoubleSide,
      roughness: 0.45,
      metalness: 0.5,
    }),
    concrete: new THREE.MeshStandardMaterial({
      color: '#B8B7B0',
      roughness: 0.92,
      metalness: 0.02,
    }),
    concreteDark: new THREE.MeshStandardMaterial({
      color: '#8E8E87',
      roughness: 0.9,
      metalness: 0.04,
    }),
    water: new THREE.MeshStandardMaterial({
      color: '#4E94B5',
      roughness: 0.15,
      metalness: 0.1,
      transparent: true,
      opacity: 0.85,
    }),
    rubber: new THREE.MeshStandardMaterial({
      color: '#242725',
      roughness: 0.88,
      metalness: 0.05,
    }),
    translucentRoof: new THREE.MeshStandardMaterial({
      color: '#DCE8E2',
      roughness: 0.3,
      metalness: 0.05,
      transparent: true,
      opacity: 0.55,
    }),
  }
}

export function getSharedMaterials() {
  if (!cachedMaterials) {
    cachedMaterials = createMaterials()
  }
  return cachedMaterials
}
