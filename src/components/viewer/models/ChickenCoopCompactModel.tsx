import {
  BoxPart,
  ExplodableGroup,
  GableRoof,
  GroundTerrain,
  WirePanel,
  type ModelViewProps,
} from '../BuildingPrimitives'
import { getSharedMaterials } from '../materials'

export function ChickenCoopCompactModel({ interiorMode, exploded }: ModelViewProps) {
  const mats = getSharedMaterials()
  // Exact total: length 3.0m (-1.5 to 1.5), width 1.8m (-0.9 to 0.9), peak 2.10m
  // Shelter: x from -1.5 to -0.3 (length 1.2m), floor at y=0.45, wall top at y=1.60, peak y=2.10
  // Run: x from -0.3 to 1.5 (length 1.8m), height 1.50m
  const shelterCenterX = -0.9
  const runCenterX = 0.6

  return (
    <group>
      <GroundTerrain lengthM={3.0} widthM={1.8} padStyle="soil" />

      {/* Foundation & Elevated Base */}
      <ExplodableGroup offset={[0, -0.25, 0]} exploded={exploded}>
        {[
          [-1.44, 0.225, -0.84],
          [-0.36, 0.225, -0.84],
          [-1.44, 0.225, 0.84],
          [-0.36, 0.225, 0.84],
        ].map((pos, idx) => (
          <group key={idx}>
            <BoxPart position={[pos[0], 0.04, pos[2]]} size={[0.16, 0.08, 0.16]} material={mats.concrete} />
            <BoxPart position={[pos[0], 0.8, pos[2]]} size={[0.07, 1.52, 0.07]} material={mats.woodDark} />
          </group>
        ))}
        {/* Elevated shelter floor */}
        <BoxPart position={[shelterCenterX, 0.46, 0]} size={[1.2, 0.05, 1.8]} material={mats.woodInterior} />
      </ExplodableGroup>

      {/* Shelter Back, Side & Interior Divider Walls */}
      <ExplodableGroup offset={[-0.35, 0, 0]} exploded={exploded}>
        <BoxPart position={[shelterCenterX, 1.04, -0.88]} size={[1.16, 1.12, 0.04]} material={mats.woodLight} />
        {/* Right divider wall with chicken pop-hole */}
        <BoxPart position={[-0.32, 1.24, 0]} size={[0.04, 0.72, 1.76]} material={mats.woodLight} />
        <BoxPart position={[-0.32, 0.68, -0.45]} size={[0.04, 0.4, 0.86]} material={mats.woodLight} />
        <BoxPart position={[-0.32, 0.68, 0.55]} size={[0.04, 0.4, 0.66]} material={mats.woodLight} />
        {/* Left wall with nest-box cutout */}
        <BoxPart position={[-1.48, 1.26, 0]} size={[0.04, 0.68, 1.76]} material={mats.woodLight} />
        <BoxPart position={[-1.48, 0.7, -0.58]} size={[0.04, 0.44, 0.6]} material={mats.woodLight} />
        <BoxPart position={[-1.48, 0.7, 0.58]} size={[0.04, 0.44, 0.6]} material={mats.woodLight} />
        {/* Gable triangles approximated cleanly */}
        <BoxPart position={[-1.48, 1.75, 0]} size={[0.04, 0.32, 1.1]} material={mats.woodLight} />
        <BoxPart position={[-0.32, 1.75, 0]} size={[0.04, 0.32, 1.1]} material={mats.woodLight} />
      </ExplodableGroup>

      {/* Front Wall & Access Door (hidden in interior mode) */}
      <ExplodableGroup offset={[0, 0, 0.55]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <BoxPart position={[shelterCenterX, 1.04, 0.88]} size={[1.16, 1.12, 0.04]} material={mats.woodLight} />
        {/* Maintenance door frame on front */}
        <BoxPart position={[-0.9, 1.04, 0.905]} size={[0.56, 0.86, 0.03]} material={mats.woodTrim} />
        <BoxPart position={[-0.68, 1.04, 0.925]} size={[0.06, 0.04, 0.02]} material={mats.metalDark} />
      </ExplodableGroup>

      {/* 2 External Nest Boxes on Left (-X) */}
      <ExplodableGroup offset={[-0.65, 0.1, 0]} exploded={exploded}>
        <BoxPart position={[-1.66, 0.64, 0]} size={[0.35, 0.36, 0.72]} material={mats.woodDark} />
        <BoxPart position={[-1.66, 0.66, 0]} size={[0.33, 0.32, 0.03]} material={mats.woodInterior} />
        <BoxPart
          position={[-1.67, 0.86, 0]}
          size={[0.42, 0.04, 0.78]}
          rotation={[0, 0, 0.22]}
          material={mats.roofTerracotta}
        />
      </ExplodableGroup>

      {/* Interior Components: 2 Roosts & Ramp */}
      <ExplodableGroup offset={[0, 0.2, 0]} exploded={exploded}>
        <BoxPart position={[shelterCenterX + 0.12, 0.85, 0]} size={[0.05, 0.04, 1.64]} material={mats.woodTrim} />
        <BoxPart position={[shelterCenterX - 0.18, 1.02, 0]} size={[0.05, 0.04, 1.64]} material={mats.woodTrim} />
        {/* Ramp from pop-hole into run */}
        <BoxPart
          position={[0.04, 0.25, 0.1]}
          size={[0.78, 0.035, 0.28]}
          rotation={[0, 0, -0.58]}
          material={mats.woodInterior}
        />
      </ExplodableGroup>

      {/* Gable Roof (hidden in interior mode) */}
      <ExplodableGroup offset={[0, 0.75, 0]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <GableRoof
          center={[shelterCenterX, 2.08, 0]}
          length={1.24}
          width={1.82}
          pitchAngleRad={0.48}
          material={mats.roofTerracotta}
        />
      </ExplodableGroup>

      {/* Fenced Run Area (x: -0.3 to 1.5, width 1.8m, height 1.50m) */}
      <ExplodableGroup offset={[0.55, 0, 0]} exploded={exploded}>
        {[
          [1.46, 0.75, -0.86],
          [1.46, 0.75, 0.86],
          [0.58, 0.75, -0.86],
          [0.58, 0.75, 0.86],
        ].map((p, i) => (
          <BoxPart key={i} position={[p[0], p[1], p[2]]} size={[0.05, 1.5, 0.05]} material={mats.woodDark} />
        ))}
        {/* Top & bottom rails */}
        <BoxPart position={[runCenterX, 1.48, -0.86]} size={[1.8, 0.05, 0.05]} material={mats.woodDark} />
        <BoxPart position={[runCenterX, 1.48, 0.86]} size={[1.8, 0.05, 0.05]} material={mats.woodDark} />
        <BoxPart position={[runCenterX, 0.04, -0.86]} size={[1.8, 0.06, 0.05]} material={mats.woodDark} />
        <BoxPart position={[runCenterX, 0.04, 0.86]} size={[1.8, 0.06, 0.05]} material={mats.woodDark} />
        <BoxPart position={[1.46, 1.48, 0]} size={[0.05, 0.05, 1.76]} material={mats.woodDark} />
        <BoxPart position={[1.46, 0.04, 0]} size={[0.05, 0.06, 1.76]} material={mats.woodDark} />

        {/* Wire Mesh Panels */}
        <WirePanel position={[runCenterX, 0.75, -0.86]} size={[1.76, 1.42]} />
        {!interiorMode && <WirePanel position={[runCenterX, 0.75, 0.86]} size={[1.76, 1.42]} />}
        <WirePanel position={[1.46, 0.75, 0]} size={[1.72, 1.42]} rotation={[0, Math.PI / 2, 0]} />
        {!interiorMode && (
          <WirePanel position={[runCenterX, 1.49, 0]} size={[1.76, 1.72]} rotation={[-Math.PI / 2, 0, 0]} />
        )}

        {/* Run Front Access Door Frame */}
        <BoxPart position={[0.25, 0.75, 0.88]} size={[0.04, 1.42, 0.04]} material={mats.woodTrim} />
        <BoxPart position={[0.92, 0.75, 0.88]} size={[0.04, 1.42, 0.04]} material={mats.woodTrim} />
      </ExplodableGroup>
    </group>
  )
}
