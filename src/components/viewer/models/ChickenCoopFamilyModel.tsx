import {
  BoxPart,
  ExplodableGroup,
  GroundTerrain,
  WirePanel,
  type ModelViewProps,
} from '../BuildingPrimitives'
import { getSharedMaterials } from '../materials'

export function ChickenCoopFamilyModel({ interiorMode, exploded }: ModelViewProps) {
  const mats = getSharedMaterials()
  // Total: 4.50m (-2.25 to +2.25), width 2.40m (-1.2 to +1.2), max height 2.35m
  // Shelter: x -2.25 to -0.25 (2.0m), floor y=0.40, roof slopes front-to-back or gable
  // Run: x -0.25 to +2.25 (2.5m) with rain overhang extending over first half

  return (
    <group>
      <GroundTerrain lengthM={4.5} widthM={2.4} padStyle="soil" />

      {/* Main Timber Frame & Base */}
      <ExplodableGroup offset={[0, -0.25, 0]} exploded={exploded}>
        {[
          [-2.2, 1.05, -1.15],
          [-0.25, 1.05, -1.15],
          [1.0, 0.95, -1.15],
          [2.2, 0.95, -1.15],
          [-2.2, 1.15, 1.15],
          [-0.25, 1.15, 1.15],
          [1.0, 1.05, 1.15],
          [2.2, 1.05, 1.15],
        ].map((p, idx) => (
          <group key={idx}>
            <BoxPart position={[p[0], 0.04, p[2]]} size={[0.16, 0.08, 0.16]} material={mats.concrete} />
            <BoxPart position={[p[0], p[1], p[2]]} size={[0.08, p[1] * 2, 0.08]} material={mats.woodDark} />
          </group>
        ))}
        {/* Elevated shelter floor */}
        <BoxPart position={[-1.25, 0.42, 0]} size={[2.0, 0.05, 2.35]} material={mats.woodInterior} />
      </ExplodableGroup>

      {/* Shelter Rear, Left & Partition Walls */}
      <ExplodableGroup offset={[-0.4, 0, 0]} exploded={exploded}>
        <BoxPart position={[-1.25, 1.25, -1.15]} size={[1.95, 1.62, 0.045]} material={mats.woodLight} />
        <BoxPart position={[-2.2, 1.25, 0]} size={[0.045, 1.62, 2.3]} material={mats.woodLight} />
        {/* Partition with pop-hole */}
        <BoxPart position={[-0.25, 1.45, 0]} size={[0.045, 1.25, 2.3]} material={mats.woodLight} />
        <BoxPart position={[-0.25, 0.64, -0.6]} size={[0.045, 0.42, 1.1]} material={mats.woodLight} />
        <BoxPart position={[-0.25, 0.64, 0.65]} size={[0.045, 0.42, 1.0]} material={mats.woodLight} />
      </ExplodableGroup>

      {/* Front Wall & Maintenance Door (hidden in interior mode) */}
      <ExplodableGroup offset={[0, 0, 0.65]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <BoxPart position={[-1.65, 1.28, 1.15]} size={[1.12, 1.7, 0.045]} material={mats.woodLight} />
        {/* Human Maintenance Door (0.80 x 1.75m) */}
        <BoxPart position={[-0.68, 1.28, 1.16]} size={[0.78, 1.7, 0.045]} material={mats.woodTrim} />
        <BoxPart position={[-0.36, 1.2, 1.19]} size={[0.05, 0.14, 0.03]} material={mats.metalDark} />
      </ExplodableGroup>

      {/* Interior: 4 Removable Nest Boxes & 3-Tier Roost Ladder */}
      <ExplodableGroup offset={[0, 0.25, 0]} exploded={exploded}>
        {/* 4 Removable Nest Boxes along back/side */}
        <BoxPart position={[-1.92, 0.68, -0.35]} size={[0.4, 0.42, 1.3]} material={mats.woodDark} />
        {[-0.68, -0.35, -0.02].map((z, i) => (
          <BoxPart key={i} position={[-1.92, 0.68, z]} size={[0.38, 0.38, 0.03]} material={mats.woodInterior} />
        ))}
        {/* 3 Tiered Roosts */}
        {[
          [-1.3, 0.72],
          [-1.05, 0.96],
          [-0.8, 1.2],
        ].map(([x, y], i) => (
          <BoxPart key={i} position={[x, y, -0.25]} size={[0.05, 0.045, 1.45]} material={mats.woodTrim} />
        ))}
        {/* Ramp */}
        <BoxPart
          position={[0.15, 0.24, 0.1]}
          size={[0.85, 0.04, 0.35]}
          rotation={[0, 0, -0.52]}
          material={mats.woodInterior}
        />
      </ExplodableGroup>

      {/* Sloped Rain-Protective Roof over shelter + half run */}
      <ExplodableGroup offset={[0, 0.8, 0]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <mesh position={[-0.45, 2.22, 0]} rotation={[0.14, 0, 0]} material={mats.roofMetalGreen} castShadow receiveShadow>
          <boxGeometry args={[3.9, 0.05, 2.75]} />
        </mesh>
        {/* Purlins */}
        {[-0.8, 0, 0.8].map((z, i) => (
          <BoxPart key={i} position={[-0.45, 2.15 - z * 0.14, z]} size={[3.8, 0.06, 0.06]} material={mats.woodDark} />
        ))}
      </ExplodableGroup>

      {/* Run Enclosure (x: -0.25 to +2.25) */}
      <ExplodableGroup offset={[0.55, 0, 0]} exploded={exploded}>
        <BoxPart position={[1.0, 1.9, -1.15]} size={[2.5, 0.07, 0.07]} material={mats.woodDark} />
        <BoxPart position={[1.0, 2.05, 1.15]} size={[2.5, 0.07, 0.07]} material={mats.woodDark} />
        <BoxPart position={[1.0, 0.04, -1.15]} size={[2.5, 0.07, 0.07]} material={mats.woodDark} />
        <BoxPart position={[1.0, 0.04, 1.15]} size={[2.5, 0.07, 0.07]} material={mats.woodDark} />
        <BoxPart position={[2.2, 1.9, 0]} size={[0.07, 0.07, 2.3]} material={mats.woodDark} />
        <BoxPart position={[2.2, 0.04, 0]} size={[0.07, 0.07, 2.3]} material={mats.woodDark} />

        <WirePanel position={[1.0, 0.96, -1.15]} size={[2.45, 1.82]} />
        {!interiorMode && <WirePanel position={[1.0, 1.02, 1.15]} size={[2.45, 1.92]} />}
        <WirePanel position={[2.2, 0.96, 0]} size={[2.26, 1.82]} rotation={[0, Math.PI / 2, 0]} />
        {!interiorMode && (
          <WirePanel position={[1.65, 1.94, 0]} size={[1.15, 2.26]} rotation={[-Math.PI / 2, 0, 0]} />
        )}
      </ExplodableGroup>
    </group>
  )
}
