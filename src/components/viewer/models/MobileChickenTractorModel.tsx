import {
  BoxPart,
  ExplodableGroup,
  GroundTerrain,
  WirePanel,
  type ModelViewProps,
} from '../BuildingPrimitives'
import { getSharedMaterials } from '../materials'

export function MobileChickenTractorModel({ interiorMode, exploded }: ModelViewProps) {
  const mats = getSharedMaterials()
  // Total: 3.20m (-1.60 to +1.60), width 1.50m (-0.75 to +0.75), height 1.35m
  // Rear Shelter: x -1.60 to -0.40 (1.20m)
  // Front Grazing Run: x -0.40 to +1.60 (2.00m)

  return (
    <group>
      <GroundTerrain lengthM={3.2} widthM={1.5} padStyle="soil" />

      {/* Skid Chassis & Pull Handles */}
      <ExplodableGroup offset={[0, -0.2, 0]} exploded={exploded}>
        <BoxPart position={[0, 0.05, -0.72]} size={[3.2, 0.09, 0.04]} material={mats.woodDark} />
        <BoxPart position={[0, 0.05, 0.72]} size={[3.2, 0.09, 0.04]} material={mats.woodDark} />
        {[-1.58, -0.4, 0.6, 1.58].map((x, i) => (
          <BoxPart key={i} position={[x, 0.05, 0]} size={[0.04, 0.08, 1.44]} material={mats.woodDark} />
        ))}
        {/* Front Pull Handles */}
        <BoxPart position={[1.8, 0.1, -0.5]} size={[0.45, 0.04, 0.04]} material={mats.woodTrim} />
        <BoxPart position={[1.8, 0.1, 0.5]} size={[0.45, 0.04, 0.04]} material={mats.woodTrim} />
      </ExplodableGroup>

      {/* Rear Pneumatic Wheels & Axle */}
      <ExplodableGroup offset={[-0.35, 0, 0]} exploded={exploded}>
        <mesh position={[-1.35, 0.21, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.metal} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 1.72, 12]} />
        </mesh>
        {[-0.84, 0.84].map((z, i) => (
          <group key={i} position={[-1.35, 0.21, z]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.rubber} castShadow>
              <cylinderGeometry args={[0.2, 0.2, 0.07, 24]} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.metal}>
              <cylinderGeometry args={[0.09, 0.09, 0.08, 16]} />
            </mesh>
          </group>
        ))}
      </ExplodableGroup>

      {/* Upper Frame & Rear Shelter */}
      <ExplodableGroup offset={[0, 0.15, 0]} exploded={exploded}>
        {[
          [-1.58, 0.62, -0.72],
          [-0.4, 0.65, -0.72],
          [-1.58, 0.62, 0.72],
          [-0.4, 0.65, 0.72],
          [0.6, 0.52, -0.72],
          [1.58, 0.45, -0.72],
          [0.6, 0.52, 0.72],
          [1.58, 0.45, 0.72],
        ].map((p, idx) => (
          <BoxPart key={idx} position={[p[0], p[1], p[2]]} size={[0.045, p[1] * 2 - 0.1, 0.045]} material={mats.woodDark} />
        ))}
        {/* Top rails */}
        <BoxPart position={[0.6, 0.98, -0.72]} size={[2.0, 0.045, 0.045]} rotation={[0, 0, -0.14]} material={mats.woodDark} />
        <BoxPart position={[0.6, 0.98, 0.72]} size={[2.0, 0.045, 0.045]} rotation={[0, 0, -0.14]} material={mats.woodDark} />
        {/* Shelter elevated floor */}
        <BoxPart position={[-1.0, 0.42, 0]} size={[1.18, 0.035, 1.42]} material={mats.woodInterior} />
        {/* Shelter back & divider */}
        <BoxPart position={[-1.58, 0.84, 0]} size={[0.03, 0.84, 1.44]} material={mats.woodLight} />
        <BoxPart position={[-1.0, 0.84, -0.72]} size={[1.18, 0.84, 0.03]} material={mats.woodLight} />
        <BoxPart position={[-0.4, 0.92, 0]} size={[0.03, 0.68, 1.44]} material={mats.woodLight} />
      </ExplodableGroup>

      {/* Shelter Front Cladding (hidden in interior mode) */}
      <ExplodableGroup offset={[0, 0, 0.45]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <BoxPart position={[-1.0, 0.84, 0.72]} size={[1.18, 0.84, 0.03]} material={mats.woodLight} />
      </ExplodableGroup>

      {/* Interior Roosts & Nest */}
      <ExplodableGroup offset={[0, 0.25, 0]} exploded={exploded}>
        <BoxPart position={[-1.05, 0.64, 0]} size={[0.04, 0.035, 1.32]} material={mats.woodTrim} />
        <BoxPart position={[-1.4, 0.56, -0.32]} size={[0.32, 0.28, 0.65]} material={mats.woodDark} />
        <BoxPart
          position={[-0.12, 0.23, 0]}
          size={[0.65, 0.03, 0.25]}
          rotation={[0, 0, -0.62]}
          material={mats.woodInterior}
        />
      </ExplodableGroup>

      {/* Light Metal Roof */}
      <ExplodableGroup offset={[0, 0.6, 0]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <mesh position={[-0.85, 1.28, 0]} rotation={[0, 0, -0.1]} material={mats.roofMetalGreen} castShadow receiveShadow>
          <boxGeometry args={[1.65, 0.03, 1.62]} />
        </mesh>
      </ExplodableGroup>

      {/* Grazing Wire Mesh Panels */}
      <ExplodableGroup offset={[0.4, 0, 0]} exploded={exploded}>
        <WirePanel position={[0.6, 0.5, -0.72]} size={[1.95, 0.85]} />
        {!interiorMode && <WirePanel position={[0.6, 0.5, 0.72]} size={[1.95, 0.85]} />}
        <WirePanel position={[1.58, 0.44, 0]} size={[1.42, 0.8]} rotation={[0, Math.PI / 2, 0]} />
        {!interiorMode && (
          <WirePanel position={[0.6, 0.98, 0]} size={[1.95, 1.42]} rotation={[-Math.PI / 2, 0, -0.14]} />
        )}
      </ExplodableGroup>
    </group>
  )
}
