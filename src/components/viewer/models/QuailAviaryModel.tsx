import {
  BoxPart,
  CylinderPart,
  ExplodableGroup,
  FramedDoor,
  FramedWirePanel,
  GroundTerrain,
  MonoSlopeSideWall,
  WirePanel,
  type ModelViewProps,
} from '../BuildingPrimitives'
import { getSharedMaterials } from '../materials'

export function QuailAviaryModel({ interiorMode, exploded }: ModelViewProps) {
  const mats = getSharedMaterials()
  // Exact dimensions: 2.60m (X: -1.30 to +1.30) x 1.40m (Z: -0.70 to +0.70) x 1.95m height
  // 3 modular compartment tiers (x: -1.26 to +0.58), lateral nursery bay (x: +0.58 to +1.26)
  // Zero-gap 12x12mm containment: internal partition at x=+0.58, wire ceiling over nursery, sub-ceiling wire above droppings trays
  // Roof slopes down from back (-0.66, y=1.88m) to front (+0.66, y=1.58m) -> slope +atan2(0.30, 1.32) = 12.8 deg (~13 deg)
  const roofSlopeX = Math.atan2(0.3, 1.32)
  const tierHeights = [0.38, 0.8, 1.22]

  return (
    <group>
      <GroundTerrain lengthM={2.6} widthM={1.4} padStyle="gravel" lively />

      {/* Modular Vertical Timber Portal Frame (Q1) */}
      <ExplodableGroup offset={[0, -0.2, 0]} exploded={exploded}>
        {[
          [-1.26, 1.88, -0.66],
          [-0.34, 1.88, -0.66],
          [0.58, 1.88, -0.66],
          [1.26, 1.88, -0.66],
          [-1.26, 1.67, 0.26],
          [-0.34, 1.67, 0.26],
          [0.58, 1.67, 0.26],
          [1.26, 1.67, 0.26],
          [-1.26, 1.58, 0.66],
          [1.26, 1.58, 0.66],
        ].map(([px, topY, pz], i) => {
          const postH = topY - 0.04
          return (
            <group key={i}>
              <BoxPart position={[px, 0.02, pz]} size={[0.1, 0.04, 0.1]} material={mats.concrete} />
              <BoxPart position={[px, 0.04 + postH / 2, pz]} size={[0.048, postH, 0.048]} material={mats.woodDark} />
            </group>
          )
        })}

        <BoxPart position={[0, 1.86, -0.66]} size={[2.58, 0.05, 0.05]} material={mats.woodDark} />
        <BoxPart position={[0, 1.65, 0.26]} size={[2.58, 0.05, 0.05]} material={mats.woodDark} />
        <BoxPart position={[0, 1.56, 0.66]} size={[2.58, 0.05, 0.05]} material={mats.woodDark} />
      </ExplodableGroup>

      {/* Windbreak Rear & Left Side Cladding */}
      <ExplodableGroup offset={[-0.35, 0, -0.35]} exploded={exploded}>
        <BoxPart position={[0, 1.1, -0.66]} size={[2.52, 1.46, 0.028]} material={mats.woodLight} />
        <BoxPart position={[-1.26, 1.02, -0.2]} size={[0.028, 1.32, 0.92]} material={mats.woodLight} />
        <MonoSlopeSideWall
          position={[-1.26, 1.66, -0.2]}
          width={0.92}
          backHeight={0.21}
          frontHeight={0.01}
          thickness={0.028}
          material={mats.woodLight}
        />
      </ExplodableGroup>

      {/* 3 Tiered Compartments (Q2), Pull-Out Galvanized Trays (Q3), Sub-Ceilings & Linear Feeders (Q4) */}
      <ExplodableGroup offset={[0, 0.15, 0]} exploded={exploded}>
        {/* Divider wall separating main 3-tier battery from side nursery bay (x=+0.58, zero escape between zones) */}
        <BoxPart position={[0.58, 1.02, -0.2]} size={[0.03, 1.28, 0.9]} material={mats.woodInterior} />

        {tierHeights.map((y, idx) => (
          <group key={idx}>
            {[-1.24, -0.34, 0.56].map((rx, rIdx) => (
              <BoxPart key={rIdx} position={[rx, y - 0.015, -0.2]} size={[0.03, 0.028, 0.9]} material={mats.woodDark} />
            ))}
            {/* Removable galvanized droppings trays */}
            {[-0.8, 0.12].map((tx, tIdx) => (
              <group key={tIdx} position={[tx, y, -0.2]}>
                <BoxPart position={[0, 0, 0]} size={[0.88, 0.014, 0.88]} material={mats.metal} />
                <BoxPart position={[0, 0.015, 0.435]} size={[0.88, 0.028, 0.015]} material={mats.metalDark} />
              </group>
            ))}

            {/* Wire cage floor + wire safety ceiling below tray above (seals level even while tray is removed) */}
            <WirePanel position={[-0.34, y + 0.04, -0.2]} size={[1.82, 0.9]} rotation={[-Math.PI / 2, 0, 0]} />
            <WirePanel position={[-0.34, y + 0.39, -0.2]} size={[1.82, 0.9]} rotation={[-Math.PI / 2, 0, 0]} />

            {/* Solid divider between left & right bay per tier */}
            <BoxPart position={[-0.34, y + 0.22, -0.2]} size={[0.028, 0.36, 0.88]} material={mats.woodInterior} />

            {/* Lower feeding-head grille + front wood threshold rail cleanly sealing cage bottom */}
            <BoxPart position={[-0.34, y + 0.045, 0.25]} size={[1.82, 0.03, 0.03]} material={mats.woodDark} />

            {/* External PVC Linear U-Trough Feeder cleanly clear of mid posts (Q4) */}
            <group position={[-0.34, y + 0.095, 0.33]}>
              <BoxPart position={[0, 0, 0]} size={[1.76, 0.016, 0.09]} material={mats.plasticWhite} />
              <BoxPart position={[0, 0.035, 0.042]} size={[1.76, 0.06, 0.014]} material={mats.plasticWhite} />
              <BoxPart position={[-0.875, 0.035, 0]} size={[0.016, 0.06, 0.09]} material={mats.plasticRed} />
              <BoxPart position={[0.875, 0.035, 0]} size={[0.016, 0.06, 0.09]} material={mats.plasticRed} />
            </group>

            <CylinderPart
              position={[-0.34, y + 0.31, 0.22]}
              radiusTop={0.01}
              height={1.78}
              rotation={[0, 0, Math.PI / 2]}
              material={mats.plasticRed}
            />

            {!interiorMode && (
              <>
                <FramedDoor
                  position={[-0.8, y + 0.225, 0.25]}
                  size={[0.88, 0.36]}
                  variant="mesh"
                  hingeSide="left"
                  zBrace={false}
                />
                <FramedDoor
                  position={[0.12, y + 0.225, 0.25]}
                  size={[0.88, 0.36]}
                  variant="mesh"
                  hingeSide="right"
                  zBrace={false}
                />
              </>
            )}
          </group>
        ))}

        {/* Lateral Nursery Bay (x: +0.58 to +1.26) with enclosed top mesh ceiling (prevents flight escape under rafters) */}
        <BoxPart position={[0.92, 0.38, -0.2]} size={[0.66, 0.03, 0.9]} material={mats.woodInterior} />
        <BoxPart position={[0.92, 0.88, -0.2]} size={[0.66, 0.028, 0.9]} material={mats.woodInterior} />
        <WirePanel position={[0.92, 1.63, -0.2]} size={[0.66, 0.9]} rotation={[-Math.PI / 2, 0, 0]} />
        <FramedWirePanel
          position={[1.26, 1.01, -0.2]}
          size={[0.9, 1.26]}
          rotation={[0, Math.PI / 2, 0]}
          midHorizontalBars={1}
          frameThickness={0.028}
        />
        {!interiorMode && (
          <FramedDoor
            position={[0.92, 1.01, 0.25]}
            size={[0.66, 1.26]}
            variant="mesh"
            hingeSide="right"
            zBrace={false}
          />
        )}
      </ExplodableGroup>

      {/* Sloped Rafters, Purlins & Split Opaque/Translucent Roof */}
      <ExplodableGroup offset={[0, 0.7, 0]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        {[-1.26, -0.34, 0.58, 1.26].map((rx, idx) => (
          <BoxPart
            key={idx}
            position={[rx, 1.74, 0]}
            size={[0.045, 0.065, 1.56]}
            rotation={[roofSlopeX, 0, 0]}
            material={mats.woodDark}
          />
        ))}
        <mesh
          position={[0, 1.845, -0.22]}
          rotation={[roofSlopeX, 0, 0]}
          material={mats.roofMetalGreen}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[2.84, 0.036, 1.12]} />
        </mesh>
        <mesh
          position={[0, 1.662, 0.52]}
          rotation={[roofSlopeX, 0, 0]}
          material={mats.translucentRoof}
        >
          <boxGeometry args={[2.84, 0.028, 0.46]} />
        </mesh>
      </ExplodableGroup>
    </group>
  )
}
