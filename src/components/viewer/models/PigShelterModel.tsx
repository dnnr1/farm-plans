import {
  BoxPart,
  ExplodableGroup,
  GroundTerrain,
  type ModelViewProps,
} from '../BuildingPrimitives'
import { getSharedMaterials } from '../materials'

export function PigShelterModel({ interiorMode, exploded }: ModelViewProps) {
  const mats = getSharedMaterials()
  // Total: 5.00m (-2.50 to +2.50), width 3.20m (-1.60 to +1.60), height 2.40m
  // 2 resting stalls in back/middle (z: -1.60 to +0.35), feeding aisle & drainage channel in front (z: +0.35 to +1.60)

  return (
    <group>
      <GroundTerrain lengthM={5.0} widthM={3.2} padStyle="concrete" />

      {/* Sloped Concrete Pad & Conceptual Front Drainage Channel */}
      <ExplodableGroup offset={[0, -0.25, 0]} exploded={exploded}>
        <BoxPart position={[0, 0.06, -0.12]} size={[5.0, 0.12, 2.86]} material={mats.concrete} />
        {/* Conceptual drainage channel along front */}
        <BoxPart position={[0, 0.03, 1.46]} size={[5.0, 0.06, 0.28]} material={mats.concreteDark} />
        <BoxPart position={[0, 0.06, 1.58]} size={[5.0, 0.12, 0.06]} material={mats.concrete} />
      </ExplodableGroup>

      {/* Low Masonry Walls (2 Bays) */}
      <ExplodableGroup offset={[-0.35, 0, 0]} exploded={exploded}>
        {/* Back masonry wall */}
        <BoxPart position={[0, 0.58, -1.52]} size={[4.96, 1.05, 0.14]} material={mats.concreteDark} />
        {/* Upper timber windbreak on back */}
        <BoxPart position={[0, 1.52, -1.52]} size={[4.96, 0.85, 0.05]} material={mats.woodLight} />
        {/* Left & Right side low walls */}
        <BoxPart position={[-2.43, 0.58, -0.05]} size={[0.14, 1.05, 2.95]} material={mats.concreteDark} />
        <BoxPart position={[2.43, 0.58, -0.05]} size={[0.14, 1.05, 2.95]} material={mats.concreteDark} />
        {/* Central bay divider wall */}
        <BoxPart position={[0, 0.58, -0.45]} size={[0.14, 1.05, 2.0]} material={mats.concreteDark} />
      </ExplodableGroup>

      {/* Heavy Timber Posts & Beams */}
      <ExplodableGroup offset={[0, 0.15, 0]} exploded={exploded}>
        {[
          [-2.42, 1.18, -1.5],
          [0, 1.18, -1.5],
          [2.42, 1.18, -1.5],
          [-2.42, 1.02, 0.45],
          [0, 1.02, 0.45],
          [2.42, 1.02, 0.45],
          [-2.42, 0.92, 1.45],
          [0, 0.92, 1.45],
          [2.42, 0.92, 1.45],
        ].map((p, idx) => (
          <BoxPart key={idx} position={[p[0], p[1], p[2]]} size={[0.12, p[1] * 2, 0.12]} material={mats.woodDark} />
        ))}
        {/* Roof beams */}
        {[-2.42, 0, 2.42].map((x, idx) => (
          <BoxPart
            key={idx}
            position={[x, 2.08, -0.02]}
            size={[0.1, 0.14, 3.25]}
            rotation={[0.19, 0, 0]}
            material={mats.woodDark}
          />
        ))}
      </ExplodableGroup>

      {/* Interior Feeding Trough & Pen Gates */}
      <ExplodableGroup offset={[0, 0.2, 0.35]} exploded={exploded}>
        {/* Linear concrete feeding troughs along front of each bay */}
        <BoxPart position={[-1.22, 0.22, 0.62]} size={[1.95, 0.24, 0.38]} material={mats.concrete} />
        <BoxPart position={[1.22, 0.22, 0.62]} size={[1.95, 0.24, 0.38]} material={mats.concrete} />
        {/* Heavy wooden gates separating feeding corridor */}
        <BoxPart position={[-1.22, 0.56, 0.45]} size={[2.25, 0.72, 0.06]} material={mats.woodTrim} />
        <BoxPart position={[1.22, 0.56, 0.45]} size={[2.25, 0.72, 0.06]} material={mats.woodTrim} />
        {/* Bedding platforms inside resting zone */}
        <BoxPart position={[-1.25, 0.14, -0.75]} size={[1.8, 0.05, 1.25]} material={mats.woodInterior} />
        <BoxPart position={[1.25, 0.14, -0.75]} size={[1.8, 0.05, 1.25]} material={mats.woodInterior} />
      </ExplodableGroup>

      {/* Front Perimeter Guard Rails (hidden in interior mode) */}
      <ExplodableGroup offset={[0, 0, 0.6]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <BoxPart position={[0, 0.75, 1.45]} size={[4.8, 0.09, 0.05]} material={mats.woodTrim} />
        <BoxPart position={[0, 0.42, 1.45]} size={[4.8, 0.09, 0.05]} material={mats.woodTrim} />
      </ExplodableGroup>

      {/* Mono-Slope Roof (hidden in interior mode) */}
      <ExplodableGroup offset={[0, 0.85, 0]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <mesh position={[0, 2.2, 0]} rotation={[0.19, 0, 0]} material={mats.roofMetalGreen} castShadow receiveShadow>
          <boxGeometry args={[5.4, 0.05, 3.6]} />
        </mesh>
      </ExplodableGroup>
    </group>
  )
}
