import {
  BoxPart,
  CleatedRamp,
  ExplodableGroup,
  FramedDoor,
  FramedWirePanel,
  GroundTerrain,
  MonoSlopeSideWall,
  type ModelViewProps,
} from '../BuildingPrimitives'
import { getSharedMaterials } from '../materials'

export function DuckHouseModel({ interiorMode, exploded }: ModelViewProps) {
  const mats = getSharedMaterials()
  // Exact dimensions: 3.40m (X: -1.70 to +1.70) x 2.00m (Z: -1.00 to +1.00) x 1.65m height
  // Shelter: x -1.70 to -0.10 (1.60m), slatted floor y=0.12m
  // Roof high at front (+Z, y=1.48m), low at back (-Z, y=1.00m) -> slope -atan2(0.48, 1.92) = -0.245 rad (~14 deg)
  // Peak height at front +0.28m overhang = ~1.65m exact
  const roofSlopeX = -Math.atan2(0.48, 1.92)

  return (
    <group>
      <GroundTerrain lengthM={3.4} widthM={2.0} padStyle="gravel" lively />

      {/* Removable Slatted Floor Deck (D1: 1.50 x 1.90 x 0.12m) & Concrete Foundation Blocks */}
      <ExplodableGroup offset={[0, -0.2, 0]} exploded={exploded}>
        {[
          [-1.6, -0.9],
          [-0.9, -0.9],
          [-0.2, -0.9],
          [-1.6, 0.9],
          [-0.9, 0.9],
          [-0.2, 0.9],
        ].map(([px, pz], i) => (
          <BoxPart key={i} position={[px, 0.035, pz]} size={[0.18, 0.07, 0.18]} material={mats.concrete} />
        ))}
        {/* Pressure-treated sleeper joists underneath slats */}
        {[-1.5, -0.9, -0.3].map((jx, i) => (
          <BoxPart key={i} position={[jx, 0.085, 0]} size={[0.06, 0.04, 1.88]} material={mats.woodDark} />
        ))}
        {/* 11 spaced washable floorboards with 8mm drainage slots */}
        {Array.from({ length: 11 }).map((_, idx) => {
          const z = -0.85 + idx * 0.17
          return (
            <BoxPart
              key={idx}
              position={[-0.9, 0.118, z]}
              size={[1.54, 0.026, 0.145]}
              material={mats.woodInterior}
            />
          )
        })}
        {/* Perimeter pressure-treated containment skirting down to gravel pad (prevents duckling/pest gaps under slatted floor) */}
        <BoxPart position={[-1.66, 0.075, 0]} size={[0.04, 0.14, 1.92]} material={mats.woodDark} />
        <BoxPart position={[-0.9, 0.075, -0.96]} size={[1.56, 0.14, 0.04]} material={mats.woodDark} />
        {!interiorMode && (
          <BoxPart position={[-0.9, 0.075, 0.96]} size={[1.56, 0.14, 0.04]} material={mats.woodDark} />
        )}
        {/* Wide Low Duck Entry Ramp (D2: 0.65 x 0.55m with anti-slip cleats) */}
        <CleatedRamp start={[-0.14, 0.12]} end={[0.5, 0.01]} z={0.04} width={0.55} cleatCount={5} />
      </ExplodableGroup>

      {/* Shelter Timber Frame, Walls & High Eave Ventilation Bands */}
      <ExplodableGroup offset={[-0.35, 0, 0]} exploded={exploded}>
        {/* Back posts (1.00m top) & divider/front posts (1.48m top) */}
        {[
          [-1.66, 1.0, -0.96],
          [-0.14, 1.0, -0.96],
          [-1.66, 1.48, 0.96],
          [-0.14, 1.48, 0.96],
        ].map(([px, topY, pz], i) => {
          const postH = topY - 0.07
          return (
            <BoxPart
              key={i}
              position={[px, 0.07 + postH / 2, pz]}
              size={[0.065, postH, 0.065]}
              material={mats.woodDark}
            />
          )
        })}
        {/* Top plates */}
        <BoxPart position={[-0.9, 0.99, -0.96]} size={[1.58, 0.05, 0.065]} material={mats.woodDark} />
        <BoxPart position={[-0.9, 1.47, 0.96]} size={[1.58, 0.05, 0.065]} material={mats.woodDark} />

        {/* Back wall (-Z) with continuous upper screened ventilation band */}
        <BoxPart position={[-0.9, 0.48, -0.96]} size={[1.5, 0.68, 0.036]} material={mats.woodLight} />
        <FramedWirePanel position={[-0.9, 0.9, -0.96]} size={[1.46, 0.15]} frameThickness={0.024} />

        {/* Left end wall (-X) + exact sloped eave filler */}
        <BoxPart position={[-1.66, 0.56, 0]} size={[0.036, 0.84, 1.88]} material={mats.woodLight} />
        <MonoSlopeSideWall
          position={[-1.66, 0.98, 0]}
          width={1.88}
          backHeight={0.015}
          frontHeight={0.48}
          thickness={0.036}
          material={mats.woodLight}
        />

        {/* Right divider wall (-0.14) with wide low floor-level duck portal (0.58 x 0.48m) */}
        <BoxPart position={[-0.14, 0.56, -0.59]} size={[0.036, 0.84, 0.7]} material={mats.woodLight} />
        <BoxPart position={[-0.14, 0.56, 0.63]} size={[0.036, 0.84, 0.6]} material={mats.woodLight} />
        <BoxPart position={[-0.14, 0.8, 0.04]} size={[0.036, 0.36, 0.62]} material={mats.woodLight} />
        <MonoSlopeSideWall
          position={[-0.14, 0.98, 0]}
          width={1.88}
          backHeight={0.015}
          frontHeight={0.48}
          thickness={0.036}
          material={mats.woodLight}
        />
        {/* Portal trim */}
        <BoxPart position={[-0.115, 0.38, -0.26]} size={[0.025, 0.48, 0.04]} material={mats.woodTrim} />
        <BoxPart position={[-0.115, 0.38, 0.34]} size={[0.025, 0.48, 0.04]} material={mats.woodTrim} />
        <BoxPart position={[-0.115, 0.62, 0.04]} size={[0.025, 0.04, 0.64]} material={mats.woodTrim} />
      </ExplodableGroup>

      {/* Front Wall & Service Cleanout Door (hidden in interior mode) */}
      <ExplodableGroup offset={[0, 0, 0.5]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <BoxPart position={[-1.28, 0.7, 0.96]} size={[0.75, 1.12, 0.036]} material={mats.woodLight} />
        <FramedWirePanel position={[-0.9, 1.36, 0.96]} size={[1.48, 0.18]} frameThickness={0.026} />
        <FramedDoor
          position={[-0.56, 0.7, 0.96]}
          size={[0.7, 1.12]}
          variant="wood"
          hingeSide="right"
        />
      </ExplodableGroup>

      {/* Interior Ground-Level Bedding Nest Stalls */}
      <ExplodableGroup offset={[0, 0.2, 0]} exploded={exploded}>
        {[-0.64, -0.18, 0.28, 0.74].map((nz, i) => (
          <BoxPart key={i} position={[-1.38, 0.27, nz]} size={[0.48, 0.28, 0.03]} material={mats.woodDark} />
        ))}
        <BoxPart position={[-1.14, 0.19, 0.05]} size={[0.028, 0.12, 1.4]} material={mats.woodInterior} />
      </ExplodableGroup>

      {/* Wide-Overhang Rafters & Terracotta Rain Roof (D3: 2.00 x 2.40m) */}
      <ExplodableGroup offset={[0, 0.7, 0]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        {[-1.66, -1.15, -0.64, -0.14].map((rx, i) => (
          <BoxPart
            key={i}
            position={[rx, 1.26, 0]}
            size={[0.05, 0.075, 2.52]}
            rotation={[roofSlopeX, 0, 0]}
            material={mats.woodDark}
          />
        ))}
        {[-0.85, 0, 0.85].map((pz, i) => (
          <BoxPart
            key={i}
            position={[-0.88, 1.315 - pz * Math.tan(roofSlopeX), pz]}
            size={[2.12, 0.036, 0.04]}
            rotation={[roofSlopeX, 0, 0]}
            material={mats.woodDark}
          />
        ))}
        <mesh
          position={[-0.88, 1.36, 0]}
          rotation={[roofSlopeX, 0, 0]}
          material={mats.roofTerracotta}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[2.18, 0.04, 2.58]} />
        </mesh>
        <BoxPart position={[-0.88, 1.67, 1.28]} size={[2.18, 0.07, 0.024]} material={mats.woodTrim} />
        <BoxPart position={[-0.88, 1.02, -1.28]} size={[2.18, 0.07, 0.024]} material={mats.woodTrim} />
      </ExplodableGroup>

      {/* Outdoor Pen & Recessed Splash Water Basin (D4: 0.75 x 0.55 x 0.18m) */}
      <ExplodableGroup offset={[0.5, 0, 0]} exploded={exploded}>
        {/* Ground sills & perimeter posts */}
        <BoxPart position={[0.76, 0.035, -0.96]} size={[1.8, 0.06, 0.055]} material={mats.woodDark} />
        <BoxPart position={[0.76, 0.035, 0.96]} size={[1.8, 0.06, 0.055]} material={mats.woodDark} />
        <BoxPart position={[1.66, 0.035, 0]} size={[0.055, 0.06, 1.98]} material={mats.woodDark} />
        {[
          [0.78, -0.96],
          [1.66, -0.96],
          [0.78, 0.96],
          [1.66, 0.96],
        ].map(([px, pz], i) => (
          <BoxPart key={i} position={[px, 0.58, pz]} size={[0.055, 1.1, 0.055]} material={mats.woodDark} />
        ))}
        <BoxPart position={[0.76, 1.13, -0.96]} size={[1.8, 0.05, 0.055]} material={mats.woodDark} />
        <BoxPart position={[0.76, 1.13, 0.96]} size={[1.8, 0.05, 0.055]} material={mats.woodDark} />
        <BoxPart position={[1.66, 1.13, 0]} size={[0.055, 0.05, 1.98]} material={mats.woodDark} />

        {/* Framed wire-mesh fence panels + front yard gate */}
        <FramedWirePanel position={[0.32, 0.58, -0.96]} size={[0.88, 1.04]} frameThickness={0.032} />
        <FramedWirePanel position={[1.22, 0.58, -0.96]} size={[0.84, 1.04]} frameThickness={0.032} />
        <FramedWirePanel
          position={[1.66, 0.58, 0]}
          size={[1.86, 1.04]}
          rotation={[0, Math.PI / 2, 0]}
          midVerticalBars={1}
          frameThickness={0.032}
        />

        {!interiorMode && (
          <>
            <FramedWirePanel position={[0.32, 0.58, 0.96]} size={[0.88, 1.04]} frameThickness={0.032} />
            <FramedDoor
              position={[1.22, 0.58, 0.96]}
              size={[0.84, 1.04]}
              variant="mesh"
              hingeSide="left"
              zBrace={false}
            />
            {/* Top predator/flight-proof framed wire mesh panels enclosing outdoor pen */}
            <BoxPart position={[0.78, 1.13, 0]} size={[0.05, 0.05, 1.92]} material={mats.woodDark} />
            <FramedWirePanel
              position={[0.32, 1.13, 0]}
              size={[0.88, 1.86]}
              rotation={[-Math.PI / 2, 0, 0]}
              frameThickness={0.032}
            />
            <FramedWirePanel
              position={[1.22, 1.13, 0]}
              size={[0.84, 1.86]}
              rotation={[-Math.PI / 2, 0, 0]}
              frameThickness={0.032}
            />
          </>
        )}

        {/* Hollow Molded Water Bathing Basin + Entry Step */}
        <group position={[1.18, 0, -0.14]}>
          <BoxPart position={[0, 0.025, 0]} size={[0.75, 0.05, 0.55]} material={mats.concreteDark} />
          <BoxPart position={[0, 0.1, -0.245]} size={[0.75, 0.16, 0.06]} material={mats.concreteDark} />
          <BoxPart position={[0, 0.1, 0.245]} size={[0.75, 0.16, 0.06]} material={mats.concreteDark} />
          <BoxPart position={[-0.345, 0.1, 0]} size={[0.06, 0.16, 0.43]} material={mats.concreteDark} />
          <BoxPart position={[0.345, 0.1, 0]} size={[0.06, 0.16, 0.43]} material={mats.concreteDark} />
          {/* Clear water fill inside walls */}
          <BoxPart position={[0, 0.125, 0]} size={[0.62, 0.05, 0.42]} material={mats.water} />
          {/* Wood traction step */}
          <BoxPart position={[-0.45, 0.055, 0]} size={[0.14, 0.08, 0.42]} material={mats.woodTrim} />
        </group>
      </ExplodableGroup>
    </group>
  )
}
