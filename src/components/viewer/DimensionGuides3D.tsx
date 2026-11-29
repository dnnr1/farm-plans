import { useEffect, useMemo } from 'react'
import { Line } from '@react-three/drei'
import * as THREE from 'three'
import { formatLength } from '@/lib/units'
import type { UnitSystem } from '@/types/project'

interface LabelSpriteProps {
  text: string
  bg: string
  position: [number, number, number]
}

function LabelSprite({ text, bg, position }: LabelSpriteProps) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 320
    canvas.height = 80
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.clearRect(0, 0, 320, 80)
      ctx.fillStyle = bg
      ctx.beginPath()
      ctx.roundRect(12, 12, 296, 56, 16)
      ctx.fill()

      ctx.fillStyle = '#FFFFFF'
      ctx.font = '600 28px "JetBrains Mono", monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(text, 160, 41)
    }
    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [bg, text])

  useEffect(() => {
    return () => {
      texture.dispose()
    }
  }, [texture])

  return (
    <sprite position={position} scale={[1.15, 0.29, 1]}>
      <spriteMaterial map={texture} transparent depthTest={false} />
    </sprite>
  )
}

interface DimensionGuides3DProps {
  lengthM: number
  widthM: number
  heightM: number
  unit: UnitSystem
  visible: boolean
}

export function DimensionGuides3D({
  lengthM,
  widthM,
  heightM,
  unit,
  visible,
}: DimensionGuides3DProps) {
  if (!visible) return null

  const hx = lengthM / 2
  const hz = widthM / 2
  const offset = 0.35

  return (
    <group>
      {/* Length dimension along front Z+ */}
      <Line
        points={[
          [-hx, 0.03, hz + offset],
          [hx, 0.03, hz + offset],
        ]}
        color="#1B4332"
        lineWidth={1.8}
      />
      <Line
        points={[
          [-hx, 0.03, hz + 0.1],
          [-hx, 0.03, hz + offset + 0.08],
        ]}
        color="#1B4332"
        lineWidth={1.2}
      />
      <Line
        points={[
          [hx, 0.03, hz + 0.1],
          [hx, 0.03, hz + offset + 0.08],
        ]}
        color="#1B4332"
        lineWidth={1.2}
      />
      <LabelSprite
        text={`C: ${formatLength(lengthM, unit)}`}
        bg="#1B4332"
        position={[0, 0.22, hz + offset + 0.16]}
      />

      {/* Width dimension along right X+ */}
      <Line
        points={[
          [hx + offset, 0.03, -hz],
          [hx + offset, 0.03, hz],
        ]}
        color="#8B5E3C"
        lineWidth={1.8}
      />
      <Line
        points={[
          [hx + 0.1, 0.03, -hz],
          [hx + offset + 0.08, 0.03, -hz],
        ]}
        color="#8B5E3C"
        lineWidth={1.2}
      />
      <Line
        points={[
          [hx + 0.1, 0.03, hz],
          [hx + offset + 0.08, 0.03, hz],
        ]}
        color="#8B5E3C"
        lineWidth={1.2}
      />
      <LabelSprite
        text={`L: ${formatLength(widthM, unit)}`}
        bg="#8B5E3C"
        position={[hx + offset + 0.16, 0.22, 0]}
      />

      {/* Height dimension */}
      <Line
        points={[
          [-hx - offset, 0, -hz],
          [-hx - offset, heightM, -hz],
        ]}
        color="#2D6A4F"
        lineWidth={1.8}
      />
      <LabelSprite
        text={`H: ${formatLength(heightM, unit)}`}
        bg="#2D6A4F"
        position={[-hx - offset - 0.12, heightM / 2, -hz]}
      />
    </group>
  )
}
