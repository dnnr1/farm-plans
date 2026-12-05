import {
  BoxPart,
  CleatedRamp,
  CylinderPart,
  ExplodableGroup,
  FramedDoor,
  FramedWirePanel,
  GableEndWall,
  GableRoof,
  GroundTerrain,
  PoultryDrinker,
  PoultryFeeder,
  RoofTruss,
  type ModelViewProps,
} from '../BuildingPrimitives'
import { getSharedMaterials } from '../materials'

export function ChickenCoopCompactModel({ interiorMode, exploded }: ModelViewProps) {
  const mats = getSharedMaterials()
  // Exact dimensions: 3.00m (X: -1.50 to +1.50) x 1.80m (Z: -0.90 to +0.90) x 2.10m peak
  // Shelter: x -1.50 to -0.30 (1.20m), floor y=0.45m, eave top y=1.58m, pitch 28 deg (0.4887 rad)
  // Run: x -0.30 to +1.50 (1.80m), height 1.50m
  const shelterCenterX = -0.9
  const runCenterX = 0.6
  const pitchRad = (28 * Math.PI) / 180
  const eaveY = 1.58

  return (
    <group>
      <GroundTerrain lengthM={3.0} widthM={1.8} padStyle="soil" lively />

      {/* Foundation Concrete Pads, Corner Posts & Elevated Floor Frame */}
      <ExplodableGroup offset={[0, -0.25, 0]} exploded={exploded}>
        {[
          [-1.465, -0.865],
          [-0.335, -0.865],
          [-1.465, 0.865],
          [-0.335, 0.865],
        ].map(([px, pz], idx) => (
          <group key={idx}>
            <BoxPart position={[px, 0.035, pz]} size={[0.16, 0.07, 0.16]} material={mats.concrete} />
            <BoxPart position={[px, 0.825, pz]} size={[0.07, 1.51, 0.07]} material={mats.woodDark} />
          </group>
        ))}

        {/* Perimeter floor joists + interior joists at y=0.39..0.44 */}
        <BoxPart position={[shelterCenterX, 0.405, -0.865]} size={[1.18, 0.08, 0.05]} material={mats.woodDark} />
        <BoxPart position={[shelterCenterX, 0.405, 0.865]} size={[1.18, 0.08, 0.05]} material={mats.woodDark} />
        {[-1.465, -1.08, -0.72, -0.335].map((jx, i) => (
          <BoxPart key={i} position={[jx, 0.405, 0]} size={[0.045, 0.08, 1.72]} material={mats.woodDark} />
        ))}

        {/* Top plates along eave lines */}
        <BoxPart position={[shelterCenterX, 1.555, -0.865]} size={[1.2, 0.05, 0.07]} material={mats.woodDark} />
        <BoxPart position={[shelterCenterX, 1.555, 0.865]} size={[1.2, 0.05, 0.07]} material={mats.woodDark} />

        {/* Elevated marine plywood floor deck (top at y=0.468) */}
        <BoxPart position={[shelterCenterX, 0.45, 0]} size={[1.2, 0.035, 1.78]} material={mats.woodInterior} />

        {/* Treated ground sills + framed wire-mesh containment beneath shelter (shaded under-coop bay) */}
        <BoxPart position={[-1.465, 0.035, 0]} size={[0.055, 0.06, 1.74]} material={mats.woodDark} />
        <BoxPart position={[shelterCenterX, 0.035, -0.865]} size={[1.18, 0.06, 0.055]} material={mats.woodDark} />
        <BoxPart position={[shelterCenterX, 0.035, 0.865]} size={[1.18, 0.06, 0.055]} material={mats.woodDark} />
        <FramedWirePanel
          position={[-1.465, 0.22, 0]}
          size={[1.66, 0.34]}
          rotation={[0, Math.PI / 2, 0]}
          midVerticalBars={1}
          frameThickness={0.028}
        />
        <FramedWirePanel position={[shelterCenterX, 0.22, -0.865]} size={[1.06, 0.34]} frameThickness={0.028} />
        {!interiorMode && (
          <FramedWirePanel position={[shelterCenterX, 0.22, 0.865]} size={[1.06, 0.34]} frameThickness={0.028} />
        )}
      </ExplodableGroup>

      {/* Shelter Back, Side, Partition & Gable End Walls */}
      <ExplodableGroup offset={[-0.35, 0, 0]} exploded={exploded}>
        {/* Back wall (-Z) with screened upper eave vent */}
        <BoxPart position={[shelterCenterX, 0.95, -0.87]} size={[1.16, 0.96, 0.035]} material={mats.woodLight} />
        <FramedWirePanel position={[shelterCenterX, 1.485, -0.87]} size={[1.12, 0.12]} frameThickness={0.024} />

        {/* Left end wall (-X) framed around external nest box opening (z: -0.36 to +0.36, y: 0.46 to 0.85) */}
        <BoxPart position={[-1.47, 0.995, -0.62]} size={[0.035, 1.06, 0.52]} material={mats.woodLight} />
        <BoxPart position={[-1.47, 0.995, 0.62]} size={[0.035, 1.06, 0.52]} material={mats.woodLight} />
        <BoxPart position={[-1.47, 1.19, 0]} size={[0.035, 0.67, 0.72]} material={mats.woodLight} />

        {/* Right partition wall (-0.325) with framed chicken pop-hole (z: -0.01 to +0.31, y: 0.47 to 0.85) */}
        <BoxPart position={[-0.325, 0.995, -0.445]} size={[0.035, 1.06, 0.87]} material={mats.woodLight} />
        <BoxPart position={[-0.325, 0.995, 0.59]} size={[0.035, 1.06, 0.58]} material={mats.woodLight} />
        <BoxPart position={[-0.325, 1.19, 0.15]} size={[0.035, 0.67, 0.34]} material={mats.woodLight} />
        {/* Pop-hole trim + sliding guillotine door (open position) */}
        <BoxPart position={[-0.305, 0.66, -0.02]} size={[0.025, 0.42, 0.035]} material={mats.woodTrim} />
        <BoxPart position={[-0.305, 0.66, 0.32]} size={[0.025, 0.42, 0.035]} material={mats.woodTrim} />
        <BoxPart position={[-0.305, 0.86, 0.15]} size={[0.025, 0.035, 0.375]} material={mats.woodTrim} />
        <BoxPart position={[-0.30, 0.92, 0.15]} size={[0.018, 0.34, 0.3]} material={mats.woodInterior} />

        {/* True triangular gable end walls with screened ventilation louvers */}
        <GableEndWall
          position={[-1.47, eaveY, 0]}
          width={1.78}
          pitchAngleRad={pitchRad}
          thickness={0.036}
          material={mats.woodLight}
          withVentLouver
        />
        <GableEndWall
          position={[-0.325, eaveY, 0]}
          width={1.78}
          pitchAngleRad={pitchRad}
          thickness={0.036}
          material={mats.woodLight}
          withVentLouver
        />
      </ExplodableGroup>

      {/* Front Wall & Hinged Maintenance Door (hidden in interior mode) */}
      <ExplodableGroup offset={[0, 0, 0.55]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <BoxPart position={[-1.21, 0.95, 0.87]} size={[0.54, 0.96, 0.035]} material={mats.woodLight} />
        <FramedWirePanel position={[-1.21, 1.485, 0.87]} size={[0.52, 0.12]} frameThickness={0.024} />
        <BoxPart position={[-0.64, 1.475, 0.87]} size={[0.62, 0.145, 0.035]} material={mats.woodLight} />
        {/* Real Framed Maintenance Door (0.60 x 0.94m) */}
        <FramedDoor
          position={[-0.64, 0.94, 0.875]}
          size={[0.6, 0.94]}
          variant="wood-vent"
          hingeSide="right"
        />
      </ExplodableGroup>

      {/* External Double Nest Box Module (A2: 0.72 x 0.35 x 0.38m) */}
      <ExplodableGroup offset={[-0.65, 0.1, 0]} exploded={exploded}>
        <BoxPart position={[-1.66, 0.47, 0]} size={[0.36, 0.028, 0.74]} material={mats.woodDark} />
        <BoxPart position={[-1.83, 0.64, 0]} size={[0.028, 0.34, 0.74]} material={mats.woodLight} />
        <BoxPart position={[-1.66, 0.66, -0.355]} size={[0.36, 0.38, 0.028]} material={mats.woodLight} />
        <BoxPart position={[-1.66, 0.66, 0.355]} size={[0.36, 0.38, 0.028]} material={mats.woodLight} />
        {/* Center divider creating 2 nests + inner front retention lip */}
        <BoxPart position={[-1.66, 0.65, 0]} size={[0.33, 0.32, 0.024]} material={mats.woodInterior} />
        <BoxPart position={[-1.51, 0.52, 0]} size={[0.024, 0.08, 0.7]} material={mats.woodInterior} />
        {/* Sloped hinged waterproof lid flush to shelter wall */}
        <BoxPart
          position={[-1.665, 0.85, 0]}
          size={[0.42, 0.032, 0.8]}
          rotation={[0, 0, 0.2]}
          material={mats.roofTerracotta}
        />
        {/* Strap hinges & latch on nest box */}
        {[-0.22, 0.22].map((hz, i) => (
          <BoxPart key={i} position={[-1.49, 0.89, hz]} size={[0.09, 0.015, 0.03]} material={mats.metalDark} />
        ))}
        <BoxPart position={[-1.855, 0.76, 0]} size={[0.018, 0.06, 0.03]} material={mats.metalDark} />
      </ExplodableGroup>

      {/* Interior: 2 Rounded Hardwood Roosts (A3) & Cleated Access Ramp */}
      <ExplodableGroup offset={[0, 0.2, 0]} exploded={exploded}>
        <CylinderPart
          position={[-0.78, 0.72, 0]}
          radiusTop={0.022}
          height={1.68}
          rotation={[Math.PI / 2, 0, 0]}
          material={mats.woodTrim}
        />
        <CylinderPart
          position={[-1.08, 0.9, 0]}
          radiusTop={0.022}
          height={1.68}
          rotation={[Math.PI / 2, 0, 0]}
          material={mats.woodTrim}
        />
        {/* Roost end mounting brackets */}
        {[-0.84, 0.84].map((rz, i) => (
          <BoxPart
            key={i}
            position={[-0.93, 0.81, rz]}
            size={[0.48, 0.05, 0.025]}
            rotation={[0, 0, -0.5]}
            material={mats.woodDark}
          />
        ))}
        {/* Precision cleated ramp from pop-hole sill to run floor */}
        <CleatedRamp start={[-0.31, 0.45]} end={[0.46, 0.015]} z={0.15} width={0.28} cleatCount={6} />
      </ExplodableGroup>

      {/* Roof Framing Trusses & Purlins (visible inside & exploded!) */}
      <ExplodableGroup offset={[0, 0.5, 0]} exploded={exploded} hiddenInInterior={false}>
        {[-1.45, -0.9, -0.35].map((rx, i) => (
          <RoofTruss
            key={i}
            position={[rx, eaveY, 0]}
            width={1.78}
            pitchAngleRad={pitchRad}
            overhang={0.18}
            withKingPost={i === 1}
            withTieBeam={i === 1}
          />
        ))}
        {/* Longitudinal roof purlins cleanly seated atop rafters below sheathing */}
        {[-0.48, 0.48].map((pz, i) => (
          <BoxPart
            key={i}
            position={[shelterCenterX, eaveY + 0.235, pz]}
            size={[1.48, 0.035, 0.036]}
            material={mats.woodDark}
          />
        ))}
      </ExplodableGroup>

      {/* Gable Roof Sheathing & Flashing cleanly above purlins (hidden in interior mode) */}
      <ExplodableGroup offset={[0, 0.85, 0]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <GableRoof
          center={[shelterCenterX, 2.11, 0]}
          length={1.24}
          width={1.8}
          pitchAngleRad={pitchRad}
          material={mats.roofTerracotta}
          overhang={0.18}
        />
      </ExplodableGroup>

      {/* Fenced Wire-Mesh Run Area (A4: 1.80 x 1.80 x 1.50m) */}
      <ExplodableGroup offset={[0.55, 0, 0]} exploded={exploded}>
        {/* Concrete pads & corner/mid posts */}
        {[
          [0.58, -0.865],
          [1.465, -0.865],
          [0.58, 0.865],
          [1.465, 0.865],
        ].map(([px, pz], i) => (
          <group key={i}>
            <BoxPart position={[px, 0.03, pz]} size={[0.14, 0.06, 0.14]} material={mats.concrete} />
            <BoxPart position={[px, 0.77, pz]} size={[0.055, 1.44, 0.055]} material={mats.woodDark} />
          </group>
        ))}

        {/* Pressure-treated bottom sill beams & top plates */}
        <BoxPart position={[runCenterX, 0.035, -0.865]} size={[1.8, 0.06, 0.055]} material={mats.woodDark} />
        <BoxPart position={[runCenterX, 0.035, 0.865]} size={[1.8, 0.06, 0.055]} material={mats.woodDark} />
        <BoxPart position={[1.465, 0.035, 0]} size={[0.055, 0.06, 1.78]} material={mats.woodDark} />
        <BoxPart position={[runCenterX, 1.47, -0.865]} size={[1.8, 0.055, 0.055]} material={mats.woodDark} />
        <BoxPart position={[runCenterX, 1.47, 0.865]} size={[1.8, 0.055, 0.055]} material={mats.woodDark} />
        <BoxPart position={[1.465, 1.47, 0]} size={[0.055, 0.055, 1.78]} material={mats.woodDark} />

        {/* Framed Wire Mesh Panels (Back, Right End) */}
        <FramedWirePanel position={[0.125, 0.75, -0.865]} size={[0.86, 1.38]} />
        <FramedWirePanel position={[1.02, 0.75, -0.865]} size={[0.84, 1.38]} />
        <FramedWirePanel
          position={[1.465, 0.75, 0]}
          size={[1.68, 1.38]}
          rotation={[0, Math.PI / 2, 0]}
          midVerticalBars={1}
        />

        {/* Front Run Framed Panel + Real Hinged Wire Mesh Door */}
        {!interiorMode && (
          <>
            <FramedWirePanel position={[0.125, 0.75, 0.865]} size={[0.86, 1.38]} />
            <FramedDoor
              position={[1.02, 0.75, 0.865]}
              size={[0.84, 1.38]}
              variant="mesh"
              hingeSide="left"
            />
            {/* Top Wire Mesh Roof Joist + Framed Panels */}
            <BoxPart position={[0.58, 1.47, 0]} size={[0.05, 0.05, 1.72]} material={mats.woodDark} />
            <FramedWirePanel position={[0.125, 1.495, 0]} size={[0.86, 1.7]} rotation={[-Math.PI / 2, 0, 0]} />
            <FramedWirePanel position={[1.02, 1.495, 0]} size={[0.84, 1.7]} rotation={[-Math.PI / 2, 0, 0]} />
          </>
        )}

        {/* Overhead hanger crossbar + Hanging Gravity Feeder & Bell Drinker */}
        <BoxPart position={[0.98, 1.46, 0]} size={[0.045, 0.045, 1.72]} material={mats.woodDark} />
        <PoultryFeeder position={[0.98, 0.14, -0.35]} ceilingY={1.47} />
        <PoultryDrinker position={[0.98, 0.14, 0.35]} ceilingY={1.47} />
      </ExplodableGroup>
    </group>
  )
}
