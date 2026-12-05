import {
  BoxPart,
  CleatedRamp,
  CylinderPart,
  ExplodableGroup,
  FramedDoor,
  FramedWirePanel,
  GroundTerrain,
  MonoSlopeSideWall,
  PoultryDrinker,
  PoultryFeeder,
  type ModelViewProps,
} from '../BuildingPrimitives'
import { getSharedMaterials } from '../materials'

export function ChickenCoopFamilyModel({ interiorMode, exploded }: ModelViewProps) {
  const mats = getSharedMaterials()
  // Exact dimensions: 4.50m (-2.25 to +2.25) x 2.40m (-1.20 to +1.20) x 2.35m high
  // Covered section (x: -2.25 to +1.00): high front +Z (y=2.24m), low rear -Z (y=1.76m), slope 11.8 deg (~12 deg)
  // Open-top run bay (x: +1.00 to +2.20): uniform 1.76m wall height with overhead wire-mesh enclosure & x=+1.00 bulkhead screen
  const roofSlopeX = -Math.atan2(0.48, 2.3)

  return (
    <group>
      <GroundTerrain lengthM={4.5} widthM={2.4} padStyle="soil" lively />

      {/* Main Timber Frame, Concrete Footings & Elevated Shelter Floor */}
      <ExplodableGroup offset={[0, -0.25, 0]} exploded={exploded}>
        {[
          [-2.2, 1.76, -1.15],
          [-1.22, 1.76, -1.15],
          [-0.25, 1.76, -1.15],
          [1.0, 1.76, -1.15],
          [2.2, 1.76, -1.15],
          [-2.2, 2.24, 1.15],
          [-1.22, 2.24, 1.15],
          [-0.25, 2.24, 1.15],
          [1.0, 2.24, 1.15],
          [2.2, 1.76, 1.15],
        ].map(([px, topY, pz], idx) => {
          const postH = topY - 0.08
          return (
            <group key={idx}>
              <BoxPart position={[px, 0.04, pz]} size={[0.16, 0.08, 0.16]} material={mats.concrete} />
              <BoxPart position={[px, 0.08 + postH / 2, pz]} size={[0.085, postH, 0.085]} material={mats.woodDark} />
            </group>
          )
        })}

        {/* Shelter floor joists & elevated floor deck (y=0.40) */}
        <BoxPart position={[-1.225, 0.355, -1.15]} size={[2.0, 0.08, 0.07]} material={mats.woodDark} />
        <BoxPart position={[-1.225, 0.355, 1.15]} size={[2.0, 0.08, 0.07]} material={mats.woodDark} />
        {[-2.18, -1.55, -0.9, -0.28].map((jx, i) => (
          <BoxPart key={i} position={[jx, 0.355, 0]} size={[0.055, 0.08, 2.26]} material={mats.woodDark} />
        ))}
        <BoxPart position={[-1.225, 0.4, 0]} size={[2.02, 0.04, 2.34]} material={mats.woodInterior} />

        {/* Treated ground sills + framed wire-mesh skirting beneath shelter (zero escape gaps under coop) */}
        <BoxPart position={[-2.2, 0.035, 0]} size={[0.06, 0.06, 2.32]} material={mats.woodDark} />
        <BoxPart position={[-1.225, 0.035, -1.15]} size={[1.98, 0.06, 0.06]} material={mats.woodDark} />
        <BoxPart position={[-1.225, 0.035, 1.15]} size={[1.98, 0.06, 0.06]} material={mats.woodDark} />
        <FramedWirePanel
          position={[-2.2, 0.195, 0]}
          size={[2.22, 0.28]}
          rotation={[0, Math.PI / 2, 0]}
          midVerticalBars={1}
          frameThickness={0.026}
        />
        <FramedWirePanel position={[-1.71, 0.195, -1.15]} size={[0.9, 0.28]} frameThickness={0.026} />
        <FramedWirePanel position={[-0.735, 0.195, -1.15]} size={[0.9, 0.28]} frameThickness={0.026} />
        {!interiorMode && (
          <>
            <FramedWirePanel position={[-1.71, 0.195, 1.15]} size={[0.9, 0.28]} frameThickness={0.026} />
            <FramedWirePanel position={[-0.735, 0.195, 1.15]} size={[0.9, 0.28]} frameThickness={0.026} />
          </>
        )}

        {/* Longitudinal header top plates */}
        <BoxPart position={[0, 1.76, -1.15]} size={[4.5, 0.07, 0.085]} material={mats.woodDark} />
        <BoxPart position={[-0.6, 2.24, 1.15]} size={[3.28, 0.07, 0.085]} material={mats.woodDark} />
        <BoxPart position={[1.6, 1.76, 1.15]} size={[1.26, 0.07, 0.085]} material={mats.woodDark} />
      </ExplodableGroup>

      {/* Shelter Rear, Left & Partition Walls */}
      <ExplodableGroup offset={[-0.4, 0, 0]} exploded={exploded}>
        <BoxPart position={[-1.225, 0.99, -1.15]} size={[1.95, 1.14, 0.042]} material={mats.woodLight} />
        <FramedWirePanel position={[-1.225, 1.64, -1.15]} size={[1.92, 0.17]} frameThickness={0.025} />

        {/* Left end wall (-X) sloping cleanly from back 1.73m to front 2.21m */}
        <BoxPart position={[-2.2, 1.06, 0]} size={[0.042, 1.28, 2.26]} material={mats.woodLight} />
        <MonoSlopeSideWall
          position={[-2.2, 1.7, 0]}
          width={2.26}
          backHeight={0.03}
          frontHeight={0.51}
          thickness={0.042}
          material={mats.woodLight}
        />

        {/* Right Partition Wall (-0.25) framed around chicken pop-hole */}
        <BoxPart position={[-0.25, 1.06, -0.58]} size={[0.042, 1.28, 1.12]} material={mats.woodLight} />
        <BoxPart position={[-0.25, 1.06, 0.72]} size={[0.042, 1.28, 0.86]} material={mats.woodLight} />
        <BoxPart position={[-0.25, 1.3, 0.14]} size={[0.042, 0.8, 0.36]} material={mats.woodLight} />
        <MonoSlopeSideWall
          position={[-0.25, 1.7, 0]}
          width={2.26}
          backHeight={0.03}
          frontHeight={0.51}
          thickness={0.042}
          material={mats.woodLight}
        />
        {/* Pop-hole trim & sliding door */}
        <BoxPart position={[-0.225, 0.66, -0.02]} size={[0.025, 0.48, 0.04]} material={mats.woodTrim} />
        <BoxPart position={[-0.225, 0.66, 0.3]} size={[0.025, 0.48, 0.04]} material={mats.woodTrim} />
        <BoxPart position={[-0.225, 0.9, 0.14]} size={[0.025, 0.04, 0.36]} material={mats.woodTrim} />
      </ExplodableGroup>

      {/* Front Wall & Human Maintenance Door (0.80 x 1.72m) (hidden in interior mode) */}
      <ExplodableGroup offset={[0, 0, 0.65]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <BoxPart position={[-1.645, 1.18, 1.15]} size={[1.11, 1.52, 0.042]} material={mats.woodLight} />
        <FramedWirePanel position={[-1.645, 2.06, 1.15]} size={[1.07, 0.24]} frameThickness={0.028} />
        <BoxPart position={[-0.69, 2.16, 1.15]} size={[0.84, 0.1, 0.042]} material={mats.woodLight} />
        <FramedDoor
          position={[-0.69, 1.28, 1.155]}
          size={[0.8, 1.72]}
          variant="wood-vent"
          hingeSide="right"
        />
      </ExplodableGroup>

      {/* Interior: 4 Removable Nest Boxes (B2), 3-Tier Roost Ladder (B3) & Ramp */}
      <ExplodableGroup offset={[0, 0.25, 0]} exploded={exploded}>
        <BoxPart position={[-1.96, 0.52, -0.35]} size={[0.4, 0.03, 1.32]} material={mats.woodDark} />
        <BoxPart position={[-1.96, 0.93, -0.35]} size={[0.42, 0.03, 1.34]} rotation={[0, 0, -0.15]} material={mats.woodInterior} />
        {[-1.0, -0.67, -0.34, -0.01, 0.31].map((nz, i) => (
          <BoxPart key={i} position={[-1.96, 0.72, nz]} size={[0.38, 0.39, 0.025]} material={mats.woodInterior} />
        ))}
        <BoxPart position={[-1.77, 0.58, -0.35]} size={[0.025, 0.1, 1.32]} material={mats.woodTrim} />
        <CylinderPart
          position={[-1.66, 0.56, -0.35]}
          radiusTop={0.016}
          height={1.32}
          rotation={[Math.PI / 2, 0, 0]}
          material={mats.woodTrim}
        />
        {[-0.85, 0.15].map((az, i) => (
          <BoxPart key={i} position={[-1.72, 0.535, az]} size={[0.16, 0.032, 0.035]} material={mats.woodDark} />
        ))}

        {/* 3-Tier Roost Ladder resting cleanly on shelter floor */}
        {[-0.95, 0.42].map((sz, i) => (
          <BoxPart
            key={i}
            position={[-1.14, 0.885, sz]}
            size={[1.38, 0.065, 0.035]}
            rotation={[0, 0, Math.atan2(0.24, 0.26)]}
            material={mats.woodDark}
          />
        ))}
        {[
          [-1.3, 0.74],
          [-1.04, 0.98],
          [-0.78, 1.22],
        ].map(([rx, ry], i) => (
          <CylinderPart
            key={i}
            position={[rx, ry, -0.265]}
            radiusTop={0.022}
            height={1.45}
            rotation={[Math.PI / 2, 0, 0]}
            material={mats.woodTrim}
          />
        ))}

        <CleatedRamp start={[-0.22, 0.4]} end={[0.55, 0.015]} z={0.14} width={0.34} cleatCount={7} />
      </ExplodableGroup>

      {/* Sloped Rafters, Purlins & Rain Roof over Shelter + Bay 1 (x: -2.40 to +1.18) */}
      <ExplodableGroup offset={[0, 0.8, 0]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        {[-2.2, -1.22, -0.25, 1.0].map((rx, idx) => (
          <BoxPart
            key={idx}
            position={[rx, 2.04, 0]}
            size={[0.055, 0.09, 2.78]}
            rotation={[roofSlopeX, 0, 0]}
            material={mats.woodDark}
          />
        ))}
        {[-1.12, -0.38, 0.38, 1.12].map((pz, i) => (
          <BoxPart
            key={i}
            position={[-0.6, 2.1 - pz * Math.tan(roofSlopeX), pz]}
            size={[3.56, 0.04, 0.045]}
            rotation={[roofSlopeX, 0, 0]}
            material={mats.woodDark}
          />
        ))}
        <mesh
          position={[-0.6, 2.155, 0]}
          rotation={[roofSlopeX, 0, 0]}
          material={mats.roofMetalGreen}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[3.62, 0.04, 2.86]} />
        </mesh>
        <BoxPart position={[-0.6, 2.43, 1.42]} size={[3.62, 0.08, 0.025]} material={mats.woodTrim} />
        <BoxPart position={[-0.6, 1.86, -1.42]} size={[3.62, 0.08, 0.025]} material={mats.woodTrim} />
      </ExplodableGroup>

      {/* Framed Wire-Mesh Run Enclosure (x: -0.25 to +2.20, 100% sealed perimeter + top) */}
      <ExplodableGroup offset={[0.55, 0, 0]} exploded={exploded}>
        <BoxPart position={[0.98, 0.035, -1.15]} size={[2.45, 0.06, 0.07]} material={mats.woodDark} />
        <BoxPart position={[0.98, 0.035, 1.15]} size={[2.45, 0.06, 0.07]} material={mats.woodDark} />
        <BoxPart position={[2.2, 0.035, 0]} size={[0.07, 0.06, 2.34]} material={mats.woodDark} />

        {/* Transition crossbeam at x=1.00 & wire-mesh bulkhead closing transition gap under sloped roof */}
        <BoxPart position={[1.0, 1.76, 0]} size={[0.07, 0.07, 2.26]} material={mats.woodDark} />
        <MonoSlopeSideWall
          position={[1.0, 1.76, 0]}
          width={2.26}
          backHeight={0.02}
          frontHeight={0.48}
          thickness={0.004}
          material={mats.wireMesh}
        />

        {/* Back Wire Mesh Panels (full height up to 1.73m plate) */}
        <FramedWirePanel position={[0.37, 0.9, -1.15]} size={[1.18, 1.67]} midHorizontalBars={1} />
        <FramedWirePanel position={[1.6, 0.9, -1.15]} size={[1.14, 1.67]} midHorizontalBars={1} />

        {/* Right End Wire Mesh (x=+2.20, full height 1.67m) */}
        <FramedWirePanel
          position={[2.2, 0.9, 0]}
          size={[2.22, 1.67]}
          rotation={[0, Math.PI / 2, 0]}
          midVerticalBars={1}
          midHorizontalBars={1}
        />

        {/* Front Run Wire Mesh + Hinged Maintenance Gate (Bay 1 tall 2.14m up to 2.20m plate; Bay 2 1.67m up to 1.73m plate) */}
        {!interiorMode && (
          <>
            <FramedWirePanel position={[0.37, 1.135, 1.15]} size={[1.18, 2.14]} midHorizontalBars={1} />
            <FramedDoor
              position={[1.6, 0.9, 1.15]}
              size={[1.12, 1.67]}
              variant="mesh"
              hingeSide="left"
            />
            {/* Top wire-mesh ceiling over uncovered Bay 2 (x: +1.00 to +2.20 at y=1.76m) */}
            <FramedWirePanel
              position={[1.6, 1.76, 0]}
              size={[1.14, 2.22]}
              rotation={[-Math.PI / 2, 0, 0]}
              midHorizontalBars={1}
            />
          </>
        )}

        <BoxPart position={[0.55, 1.98, 0]} size={[0.055, 0.06, 2.3]} rotation={[roofSlopeX, 0, 0]} material={mats.woodDark} />
        <PoultryFeeder position={[0.55, 0.14, -0.45]} ceilingY={1.88} />
        <PoultryDrinker position={[0.55, 0.14, 0.45]} ceilingY={2.07} />
      </ExplodableGroup>
    </group>
  )
}
