import {
  BoxPart,
  ExplodableGroup,
  GroundTerrain,
  WirePanel,
  type ModelViewProps,
} from '../BuildingPrimitives'
import { getSharedMaterials } from '../materials'

export function QuailAviaryModel({ interiorMode, exploded }: ModelViewProps) {
  const mats = getSharedMaterials()
  // Total: 2.60m (-1.30 to +1.30), width 1.40m (-0.70 to +0.70), height 1.95m
  // 3 vertical modular compartment tiers (x: -1.30 to +0.58), lateral nursery bay (x: +0.58 to +1.30)

  const tierHeights = [0.42, 0.88, 1.34]

  return (
    <group>
      <GroundTerrain lengthM={2.6} widthM={1.4} padStyle="gravel" />

      {/* Vertical Timber Frame */}
      <ExplodableGroup offset={[0, -0.2, 0]} exploded={exploded}>
        {[
          [-1.26, 0.96, -0.66],
          [-0.32, 0.96, -0.66],
          [0.58, 0.96, -0.66],
          [1.26, 0.96, -0.66],
          [-1.26, 0.86, 0.28],
          [-0.32, 0.86, 0.28],
          [0.58, 0.86, 0.28],
          [1.26, 0.86, 0.28],
          [-1.26, 0.82, 0.66],
          [1.26, 0.82, 0.66],
        ].map((p, i) => (
          <BoxPart key={i} position={[p[0], p[1], p[2]]} size={[0.05, p[1] * 2, 0.05]} material={mats.woodDark} />
        ))}
      </ExplodableGroup>

      {/* Windbreak Rear & End Panels */}
      <ExplodableGroup offset={[-0.35, 0, -0.35]} exploded={exploded}>
        <BoxPart position={[0, 1.06, -0.66]} size={[2.52, 1.45, 0.03]} material={mats.woodLight} />
        <BoxPart position={[-1.26, 1.06, -0.19]} size={[0.03, 1.45, 0.95]} material={mats.woodLight} />
      </ExplodableGroup>

      {/* 3 Tiered Compartments + Galvanized Trays + Linear Feeders */}
      <ExplodableGroup offset={[0, 0.15, 0]} exploded={exploded}>
        {tierHeights.map((y, idx) => (
          <group key={idx}>
            {/* Tray floor */}
            <BoxPart position={[-0.34, y, -0.19]} size={[1.84, 0.025, 0.92]} material={mats.metal} />
            {/* Center divider per tier */}
            <BoxPart position={[-0.32, y + 0.2, -0.19]} size={[0.03, 0.36, 0.9]} material={mats.woodInterior} />
            {/* Linear front feeder trough */}
            <BoxPart position={[-0.34, y + 0.08, 0.34]} size={[1.8, 0.07, 0.1]} material={mats.concrete} />
            {/* Fine wire mesh front (hidden in interior mode) */}
            {!interiorMode && <WirePanel position={[-0.34, y + 0.21, 0.28]} size={[1.82, 0.34]} />}
          </group>
        ))}
        {/* Side nursery bay */}
        <BoxPart position={[0.92, 0.42, -0.19]} size={[0.66, 0.03, 0.92]} material={mats.woodInterior} />
        <WirePanel position={[1.26, 1.05, -0.19]} size={[0.92, 1.28]} rotation={[0, Math.PI / 2, 0]} />
        {!interiorMode && <WirePanel position={[0.92, 1.05, 0.28]} size={[0.66, 1.28]} />}
      </ExplodableGroup>

      {/* Top Protective Shed Roof (with translucent daylight strip) */}
      <ExplodableGroup offset={[0, 0.7, 0]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <mesh position={[0, 1.85, -0.05]} rotation={[0.2, 0, 0]} material={mats.roofMetalGreen} castShadow receiveShadow>
          <boxGeometry args={[2.82, 0.04, 1.15]} />
        </mesh>
        <mesh position={[0, 1.72, 0.58]} rotation={[0.2, 0, 0]} material={mats.translucentRoof}>
          <boxGeometry args={[2.82, 0.03, 0.36]} />
        </mesh>
      </ExplodableGroup>
    </group>
  )
}
