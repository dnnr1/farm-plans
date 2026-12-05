import {
  BoxPart,
  CleatedRamp,
  CylinderPart,
  ExplodableGroup,
  FramedDoor,
  FramedWirePanel,
  GroundTerrain,
  PoultryDrinker,
  PoultryFeeder,
  type ModelViewProps,
} from '../BuildingPrimitives'
import { getSharedMaterials } from '../materials'

export function MobileChickenTractorModel({ interiorMode, exploded }: ModelViewProps) {
  const mats = getSharedMaterials()
  // Exact dimensions: 3.20m (X: -1.60 to +1.60) x 1.50m (Z: -0.75 to +0.75) x 1.35m height
  // Rear Shelter: x -1.58 to -0.40 (1.18m), roof ridge at -0.40 (y=1.34m) sloping to rear -1.58 (y=1.14m)
  // Front Grazing Run: x -0.40 to +1.58 (1.98m), uniform 0.95m height (exact rectangular wire bays)

  const roofSlopeZ = Math.atan2(1.33 - 1.14, 1.24) // slopes down toward -X

  return (
    <group>
      <GroundTerrain lengthM={3.2} widthM={1.5} padStyle="pasture" lively />

      {/* Skid Runner Chassis & Front Pull Lever Handles (C1, C4) */}
      <ExplodableGroup offset={[0, -0.2, 0]} exploded={exploded}>
        {/* Two full-length beveled ground skids */}
        <BoxPart position={[0, 0.05, -0.72]} size={[3.2, 0.095, 0.048]} material={mats.woodDark} />
        <BoxPart position={[0, 0.05, 0.72]} size={[3.2, 0.095, 0.048]} material={mats.woodDark} />
        {/* Transverse skid crossbars */}
        {[-1.56, -0.42, 0.58, 1.56].map((x, i) => (
          <BoxPart key={i} position={[x, 0.045, 0]} size={[0.048, 0.085, 1.4]} material={mats.woodDark} />
        ))}
        {/* Diagonal corner stiffener gussets on front chassis */}
        {[-0.58, 0.58].map((gz, i) => (
          <BoxPart
            key={i}
            position={[1.38, 0.06, gz]}
            size={[0.38, 0.035, 0.04]}
            rotation={[0, gz > 0 ? 0.65 : -0.65, 0]}
            material={mats.woodTrim}
          />
        ))}
        {/* Angled Front Pull Handles with Grip Crossbar */}
        {[-0.6, 0.6].map((hz, i) => (
          <BoxPart
            key={i}
            position={[1.78, 0.18, hz]}
            size={[0.48, 0.042, 0.042]}
            rotation={[0, 0, 0.34]}
            material={mats.woodTrim}
          />
        ))}
        <CylinderPart
          position={[1.98, 0.25, 0]}
          radiusTop={0.02}
          height={1.32}
          rotation={[Math.PI / 2, 0, 0]}
          material={mats.woodInterior}
        />
      </ExplodableGroup>

      {/* Rear Wheel Axle, Steel Lever Plates & Spoked Pneumatic Wheels (C2) */}
      <ExplodableGroup offset={[-0.35, 0, 0]} exploded={exploded}>
        <CylinderPart
          position={[-1.34, 0.2, 0]}
          radiusTop={0.018}
          height={1.74}
          rotation={[Math.PI / 2, 0, 0]}
          material={mats.metal}
        />
        {[-0.82, 0.82].map((z, i) => (
          <group key={i} position={[-1.34, 0.2, z]}>
            {/* Steel axle mounting bracket bolted to skid */}
            <BoxPart
              position={[0.04, -0.05, z > 0 ? -0.065 : 0.065]}
              size={[0.16, 0.22, 0.014]}
              material={mats.metalDark}
            />
            {/* Rubber Tire */}
            <CylinderPart
              position={[0, 0, 0]}
              radiusTop={0.2}
              height={0.075}
              radialSegments={28}
              rotation={[Math.PI / 2, 0, 0]}
              material={mats.rubber}
            />
            {/* Steel Rim & Hub */}
            <CylinderPart
              position={[0, 0, 0]}
              radiusTop={0.11}
              height={0.082}
              radialSegments={20}
              rotation={[Math.PI / 2, 0, 0]}
              material={mats.metal}
            />
            <CylinderPart
              position={[0, 0, 0]}
              radiusTop={0.032}
              height={0.095}
              rotation={[Math.PI / 2, 0, 0]}
              material={mats.metalDark}
            />
          </group>
        ))}
      </ExplodableGroup>

      {/* Structural Frame & Rear Shelter (x: -1.58 to -0.40) */}
      <ExplodableGroup offset={[0, 0.15, 0]} exploded={exploded}>
        {/* Shelter corner posts & mid-height floor rails */}
        <BoxPart position={[-1.56, 0.6, -0.72]} size={[0.05, 1.08, 0.05]} material={mats.woodDark} />
        <BoxPart position={[-1.56, 0.6, 0.72]} size={[0.05, 1.08, 0.05]} material={mats.woodDark} />
        <BoxPart position={[-0.42, 0.69, -0.72]} size={[0.05, 1.26, 0.05]} material={mats.woodDark} />
        <BoxPart position={[-0.42, 0.69, 0.72]} size={[0.05, 1.26, 0.05]} material={mats.woodDark} />

        {/* Grazing run posts (exact height 0.95m) */}
        {[0.58, 1.56].map((rx) =>
          [-0.72, 0.72].map((rz) => (
            <BoxPart
              key={`${rx}-${rz}`}
              position={[rx, 0.49, rz]}
              size={[0.045, 0.88, 0.045]}
              material={mats.woodDark}
            />
          )),
        )}
        {/* Top rails of grazing run */}
        <BoxPart position={[0.58, 0.93, -0.72]} size={[2.0, 0.045, 0.045]} material={mats.woodDark} />
        <BoxPart position={[0.58, 0.93, 0.72]} size={[2.0, 0.045, 0.045]} material={mats.woodDark} />
        <BoxPart position={[1.56, 0.93, 0]} size={[0.045, 0.045, 1.48]} material={mats.woodDark} />
        <BoxPart position={[0.58, 0.93, 0]} size={[0.045, 0.045, 1.44]} material={mats.woodDark} />

        {/* Shelter floor joists & deck at y=0.42 */}
        <BoxPart position={[-0.99, 0.42, 0]} size={[1.18, 0.036, 1.42]} material={mats.woodInterior} />

        {/* Under-shelter framed wire-mesh skirting between ground skids and elevated deck (prevents escape) */}
        <FramedWirePanel
          position={[-1.56, 0.25, 0]}
          size={[1.38, 0.3]}
          rotation={[0, Math.PI / 2, 0]}
          frameThickness={0.025}
        />
        <FramedWirePanel position={[-0.99, 0.25, -0.72]} size={[1.1, 0.3]} frameThickness={0.025} />
        {!interiorMode && (
          <FramedWirePanel position={[-0.99, 0.25, 0.72]} size={[1.1, 0.3]} frameThickness={0.025} />
        )}

        {/* Shelter back panel (-X) with rear hinged cleanout access door */}
        <BoxPart position={[-1.56, 0.68, -0.35]} size={[0.032, 0.52, 0.72]} material={mats.woodLight} />
        <BoxPart position={[-1.56, 1.03, 0]} size={[0.032, 0.2, 1.42]} material={mats.woodLight} />
        <FramedDoor
          position={[-1.56, 0.68, 0.35]}
          size={[0.68, 0.5]}
          rotation={[0, -Math.PI / 2, 0]}
          variant="wood"
          hingeSide="right"
          zBrace={false}
        />

        {/* Back side cladding (-Z) seamlessly sealed up to sloped rafter underside */}
        <BoxPart position={[-0.99, 0.77, -0.72]} size={[1.16, 0.7, 0.032]} material={mats.woodLight} />
        <BoxPart
          position={[-0.99, 1.13, -0.72]}
          size={[1.16, 0.22, 0.032]}
          rotation={[0, 0, roofSlopeZ]}
          material={mats.woodTrim}
        />

        {/* Divider wall (-0.42) with framed pop-hole */}
        <BoxPart position={[-0.42, 0.86, -0.42]} size={[0.032, 0.86, 0.58]} material={mats.woodLight} />
        <BoxPart position={[-0.42, 0.86, 0.46]} size={[0.032, 0.86, 0.52]} material={mats.woodLight} />
        <BoxPart position={[-0.42, 1.05, 0.04]} size={[0.032, 0.48, 0.36]} material={mats.woodLight} />
      </ExplodableGroup>

      {/* Shelter Front Cladding (hidden in interior mode) */}
      <ExplodableGroup offset={[0, 0, 0.45]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <BoxPart position={[-0.99, 0.77, 0.72]} size={[1.16, 0.7, 0.032]} material={mats.woodLight} />
        <BoxPart
          position={[-0.99, 1.13, 0.72]}
          size={[1.16, 0.22, 0.032]}
          rotation={[0, 0, roofSlopeZ]}
          material={mats.woodTrim}
        />
      </ExplodableGroup>

      {/* Interior: Dual Nest Box, Rounded Hardwood Roosts & Cleated Ramp */}
      <ExplodableGroup offset={[0, 0.25, 0]} exploded={exploded}>
        <CylinderPart
          position={[-0.88, 0.66, 0]}
          radiusTop={0.02}
          height={1.42}
          rotation={[Math.PI / 2, 0, 0]}
          material={mats.woodTrim}
        />
        <CylinderPart
          position={[-1.12, 0.78, 0]}
          radiusTop={0.02}
          height={1.42}
          rotation={[Math.PI / 2, 0, 0]}
          material={mats.woodTrim}
        />
        {/* Interior wood mounting cleats on walls */}
        {[-0.695, 0.695].map((cz, i) => (
          <BoxPart key={i} position={[-1.0, 0.72, cz]} size={[0.45, 0.05, 0.03]} rotation={[0, 0, -0.46]} material={mats.woodDark} />
        ))}
        {/* Interior double nest box */}
        <BoxPart position={[-1.38, 0.56, -0.34]} size={[0.32, 0.28, 0.66]} material={mats.woodDark} />
        <BoxPart position={[-1.38, 0.57, -0.34]} size={[0.3, 0.25, 0.025]} material={mats.woodInterior} />
        {/* Ramp to grass */}
        <CleatedRamp start={[-0.4, 0.42]} end={[0.28, 0.015]} z={0.04} width={0.26} cleatCount={5} />
      </ExplodableGroup>

      {/* Light Corrugated Metal Roof with Rafters (C3) */}
      <ExplodableGroup offset={[0, 0.6, 0]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        {[-0.68, 0, 0.68].map((rz, i) => (
          <BoxPart
            key={i}
            position={[-0.98, 1.22, rz]}
            size={[1.26, 0.045, 0.04]}
            rotation={[0, 0, roofSlopeZ]}
            material={mats.woodDark}
          />
        ))}
        <mesh
          position={[-0.95, 1.26, 0]}
          rotation={[0, 0, roofSlopeZ]}
          material={mats.roofZinc}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[1.45, 0.032, 1.66]} />
        </mesh>
      </ExplodableGroup>

      {/* Framed Wire Mesh Grazing Run Panels */}
      <ExplodableGroup offset={[0.4, 0, 0]} exploded={exploded}>
        <FramedWirePanel position={[0.08, 0.5, -0.72]} size={[0.94, 0.82]} frameThickness={0.032} />
        <FramedWirePanel position={[1.07, 0.5, -0.72]} size={[0.94, 0.82]} frameThickness={0.032} />
        <FramedWirePanel position={[1.56, 0.5, 0]} size={[1.4, 0.82]} rotation={[0, Math.PI / 2, 0]} frameThickness={0.032} />

        {!interiorMode && (
          <>
            <FramedWirePanel position={[0.08, 0.5, 0.72]} size={[0.94, 0.82]} frameThickness={0.032} />
            <FramedWirePanel position={[1.07, 0.5, 0.72]} size={[0.94, 0.82]} frameThickness={0.032} />
            {/* Top framed mesh + hinged access hatch */}
            <FramedWirePanel position={[0.08, 0.94, 0]} size={[0.94, 1.4]} rotation={[-Math.PI / 2, 0, 0]} frameThickness={0.032} />
            <FramedWirePanel position={[1.07, 0.94, 0]} size={[0.94, 1.4]} rotation={[-Math.PI / 2, 0, 0]} frameThickness={0.032} />
          </>
        )}

        <BoxPart position={[0.58, 0.93, 0]} size={[1.98, 0.04, 0.045]} material={mats.woodDark} />
        <PoultryFeeder position={[0.42, 0.08, 0]} ceilingY={0.93} />
        <PoultryDrinker position={[1.05, 0.08, 0]} ceilingY={0.93} />
      </ExplodableGroup>
    </group>
  )
}
