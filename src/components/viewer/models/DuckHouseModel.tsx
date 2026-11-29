import {
  BoxPart,
  ExplodableGroup,
  GroundTerrain,
  WirePanel,
  type ModelViewProps,
} from '../BuildingPrimitives'
import { getSharedMaterials } from '../materials'

export function DuckHouseModel({ interiorMode, exploded }: ModelViewProps) {
  const mats = getSharedMaterials()
  // Total: 3.40m (-1.70 to +1.70), width 2.00m (-1.00 to +1.00), height 1.65m
  // Shelter: x -1.70 to -0.10 (1.60m), slatted floor at y=0.12
  // Outdoor pen + water basin: x -0.10 to +1.70 (1.80m)

  return (
    <group>
      <GroundTerrain lengthM={3.4} widthM={2.0} padStyle="gravel" />

      {/* Slatted Washable Floor Deck & Concrete Support Blocks */}
      <ExplodableGroup offset={[0, -0.2, 0]} exploded={exploded}>
        {[
          [-1.6, 0.04, -0.9],
          [-0.2, 0.04, -0.9],
          [-1.6, 0.04, 0.9],
          [-0.2, 0.04, 0.9],
        ].map((p, i) => (
          <BoxPart key={i} position={[p[0], p[1], p[2]]} size={[0.18, 0.08, 0.18]} material={mats.concrete} />
        ))}
        {/* Slatted planks (10 slats for washdown) */}
        {Array.from({ length: 10 }).map((_, idx) => {
          const z = -0.85 + idx * 0.19
          return (
            <BoxPart
              key={idx}
              position={[-0.9, 0.11, z]}
              size={[1.56, 0.035, 0.15]}
              material={mats.woodInterior}
            />
          )
        })}
        {/* Wide Low Duck Ramp */}
        <BoxPart
          position={[0.16, 0.065, 0.15]}
          size={[0.62, 0.035, 0.56]}
          rotation={[0, 0, -0.18]}
          material={mats.woodInterior}
        />
      </ExplodableGroup>

      {/* Shelter Walls with High Eave Ventilation Band */}
      <ExplodableGroup offset={[-0.35, 0, 0]} exploded={exploded}>
        {/* Corner posts */}
        {[
          [-1.66, 0.72, -0.96],
          [-0.14, 0.78, -0.96],
          [-1.66, 0.72, 0.96],
          [-0.14, 0.78, 0.96],
        ].map((p, i) => (
          <BoxPart key={i} position={[p[0], p[1], p[2]]} size={[0.06, p[1] * 2 - 0.1, 0.06]} material={mats.woodDark} />
        ))}
        {/* Back wall leaving top 18 cm screened vent gap */}
        <BoxPart position={[-0.9, 0.62, -0.96]} size={[1.54, 0.96, 0.04]} material={mats.woodLight} />
        <WirePanel position={[-0.9, 1.24, -0.96]} size={[1.48, 0.24]} />
        {/* Left wall */}
        <BoxPart position={[-1.66, 0.62, 0]} size={[0.04, 0.96, 1.92]} material={mats.woodLight} />
        {/* Right divider wall with wide low entry */}
        <BoxPart position={[-0.14, 1.02, 0]} size={[0.04, 0.66, 1.92]} material={mats.woodLight} />
        <BoxPart position={[-0.14, 0.4, -0.58]} size={[0.04, 0.58, 0.76]} material={mats.woodLight} />
        <BoxPart position={[-0.14, 0.4, 0.7]} size={[0.04, 0.58, 0.52]} material={mats.woodLight} />
      </ExplodableGroup>

      {/* Front Wall (hidden in interior mode) */}
      <ExplodableGroup offset={[0, 0, 0.5]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <BoxPart position={[-0.9, 0.64, 0.96]} size={[1.54, 1.0, 0.04]} material={mats.woodLight} />
        <WirePanel position={[-0.9, 1.28, 0.96]} size={[1.48, 0.24]} />
      </ExplodableGroup>

      {/* Interior Ground-Level Nest Corners */}
      <ExplodableGroup offset={[0, 0.2, 0]} exploded={exploded}>
        <BoxPart position={[-1.4, 0.26, -0.62]} size={[0.48, 0.26, 0.035]} material={mats.woodDark} />
        <BoxPart position={[-1.4, 0.26, -0.05]} size={[0.48, 0.26, 0.035]} material={mats.woodDark} />
        <BoxPart position={[-1.4, 0.26, 0.52]} size={[0.48, 0.26, 0.035]} material={mats.woodDark} />
      </ExplodableGroup>

      {/* Wide-Overhang Rain Roof */}
      <ExplodableGroup offset={[0, 0.7, 0]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <mesh position={[-0.85, 1.52, 0]} rotation={[0.24, 0, 0]} material={mats.roofTerracotta} castShadow receiveShadow>
          <boxGeometry args={[2.1, 0.045, 2.55]} />
        </mesh>
      </ExplodableGroup>

      {/* Outdoor Pen + Splash Water Basin */}
      <ExplodableGroup offset={[0.5, 0, 0]} exploded={exploded}>
        {[
          [0.8, 0.6, -0.96],
          [1.66, 0.6, -0.96],
          [0.8, 0.6, 0.96],
          [1.66, 0.6, 0.96],
        ].map((p, i) => (
          <BoxPart key={i} position={[p[0], p[1], p[2]]} size={[0.05, 1.2, 0.05]} material={mats.woodDark} />
        ))}
        <BoxPart position={[0.76, 1.18, -0.96]} size={[1.8, 0.05, 0.05]} material={mats.woodDark} />
        <BoxPart position={[0.76, 1.18, 0.96]} size={[1.8, 0.05, 0.05]} material={mats.woodDark} />
        <BoxPart position={[1.66, 1.18, 0]} size={[0.05, 0.05, 1.92]} material={mats.woodDark} />

        <WirePanel position={[0.76, 0.6, -0.96]} size={[1.76, 1.14]} />
        {!interiorMode && <WirePanel position={[0.76, 0.6, 0.96]} size={[1.76, 1.14]} />}
        <WirePanel position={[1.66, 0.6, 0]} size={[1.88, 1.14]} rotation={[0, Math.PI / 2, 0]} />

        {/* Splash Water Basin */}
        <BoxPart position={[1.18, 0.09, -0.15]} size={[0.75, 0.18, 0.58]} material={mats.concreteDark} />
        <BoxPart position={[1.18, 0.16, -0.15]} size={[0.66, 0.06, 0.48]} material={mats.water} />
      </ExplodableGroup>
    </group>
  )
}
