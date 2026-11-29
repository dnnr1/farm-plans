import {
  BoxPart,
  ExplodableGroup,
  GableRoof,
  GroundTerrain,
  WirePanel,
  type ModelViewProps,
} from '../BuildingPrimitives'
import { getSharedMaterials } from '../materials'

export function PoultryAviaryModularModel({ interiorMode, exploded }: ModelViewProps) {
  const mats = getSharedMaterials()
  // Total: 6.0m x 3.0m x 2.60m

  return (
    <group>
      <GroundTerrain lengthM={6.0} widthM={3.0} padStyle="soil" />
      <ExplodableGroup offset={[0, -0.25, 0]} exploded={exploded}>
        {[-2.95, -1.0, 1.0, 2.95].map((x, i) => (
          <group key={i}>
            <BoxPart position={[x, 1.0, -1.45]} size={[0.09, 2.0, 0.09]} material={mats.woodDark} />
            <BoxPart position={[x, 1.0, 1.45]} size={[0.09, 2.0, 0.09]} material={mats.woodDark} />
          </group>
        ))}
        <BoxPart position={[0, 0.06, 0]} size={[5.95, 0.08, 2.95]} material={mats.concrete} />
      </ExplodableGroup>

      {/* Sheltered Nest Wing (-2.95 to -0.70) */}
      <ExplodableGroup offset={[-0.45, 0, 0]} exploded={exploded}>
        <BoxPart position={[-1.82, 1.0, -1.45]} size={[2.25, 1.95, 0.045]} material={mats.woodLight} />
        <BoxPart position={[-2.95, 1.0, 0]} size={[0.045, 1.95, 2.9]} material={mats.woodLight} />
        {!interiorMode && (
          <BoxPart position={[-1.82, 1.0, 1.45]} size={[2.25, 1.95, 0.045]} material={mats.woodLight} />
        )}
        {/* Interior roosts & nests */}
        <BoxPart position={[-2.6, 0.55, 0]} size={[0.45, 0.45, 2.2]} material={mats.woodDark} />
        <BoxPart position={[-1.6, 0.85, -0.3]} size={[0.06, 0.05, 2.1]} material={mats.woodTrim} />
        <BoxPart position={[-1.2, 1.1, -0.3]} size={[0.06, 0.05, 2.1]} material={mats.woodTrim} />
      </ExplodableGroup>

      {/* Screened Gallery Wing (-0.70 to +2.95) */}
      <ExplodableGroup offset={[0.45, 0, 0]} exploded={exploded}>
        <WirePanel position={[1.12, 1.0, -1.45]} size={[3.65, 1.95]} />
        {!interiorMode && <WirePanel position={[1.12, 1.0, 1.45]} size={[3.65, 1.95]} />}
        <WirePanel position={[2.95, 1.0, 0]} size={[2.9, 1.95]} rotation={[0, Math.PI / 2, 0]} />
      </ExplodableGroup>

      {/* Ventilated Double Roof with Lantern Ridge */}
      <ExplodableGroup offset={[0, 0.85, 0]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <GableRoof
          center={[0, 2.48, 0]}
          length={6.0}
          width={3.0}
          pitchAngleRad={0.34}
          material={mats.roofMetalGreen}
        />
        <BoxPart position={[0, 2.6, 0]} size={[4.2, 0.16, 0.45]} material={mats.roofTerracotta} />
      </ExplodableGroup>
    </group>
  )
}

export function RabbitHutchElevatedModel({ interiorMode, exploded }: ModelViewProps) {
  const mats = getSharedMaterials()
  // Total: 2.20m x 1.00m x 1.65m, legs 0.65m

  return (
    <group>
      <GroundTerrain lengthM={2.2} widthM={1.0} padStyle="soil" />
      <ExplodableGroup offset={[0, -0.2, 0]} exploded={exploded}>
        {[
          [-1.05, 0.7, -0.46],
          [1.05, 0.7, -0.46],
          [-1.05, 0.78, 0.46],
          [1.05, 0.78, 0.46],
        ].map((p, i) => (
          <BoxPart key={i} position={[p[0], p[1], p[2]]} size={[0.06, p[1] * 2, 0.06]} material={mats.woodDark} />
        ))}
        <BoxPart position={[0, 0.66, 0]} size={[2.16, 0.04, 0.96]} material={mats.woodInterior} />
      </ExplodableGroup>

      <ExplodableGroup offset={[0, 0.15, 0]} exploded={exploded}>
        {/* Back & sides */}
        <BoxPart position={[0, 1.04, -0.46]} size={[2.14, 0.72, 0.035]} material={mats.woodLight} />
        <BoxPart position={[-1.05, 1.04, 0]} size={[0.035, 0.72, 0.92]} material={mats.woodLight} />
        <BoxPart position={[1.05, 1.04, 0]} size={[0.035, 0.72, 0.92]} material={mats.woodLight} />
        {/* Nest chamber partition & compartment divider */}
        <BoxPart position={[-0.35, 1.04, 0]} size={[0.035, 0.72, 0.9]} material={mats.woodInterior} />
        <BoxPart position={[0.35, 1.04, 0]} size={[0.035, 0.72, 0.9]} material={mats.woodInterior} />
      </ExplodableGroup>

      {/* Front Nest Panel & 2 Wire Doors (hidden in interior mode) */}
      <ExplodableGroup offset={[0, 0, 0.45]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <BoxPart position={[-0.7, 1.06, 0.46]} size={[0.68, 0.76, 0.035]} material={mats.woodLight} />
        <WirePanel position={[0.0, 1.06, 0.46]} size={[0.65, 0.7]} />
        <WirePanel position={[0.7, 1.06, 0.46]} size={[0.65, 0.7]} />
      </ExplodableGroup>

      {/* Mono-pitch waterproof roof */}
      <ExplodableGroup offset={[0, 0.6, 0]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <mesh position={[0, 1.54, 0]} rotation={[0.16, 0, 0]} material={mats.roofTerracotta} castShadow receiveShadow>
          <boxGeometry args={[2.36, 0.04, 1.18]} />
        </mesh>
      </ExplodableGroup>
    </group>
  )
}

export function FarmShedUtilityModel({ interiorMode, exploded }: ModelViewProps) {
  const mats = getSharedMaterials()
  // Total: 6.0m x 4.0m x 3.10m

  return (
    <group>
      <GroundTerrain lengthM={6.0} widthM={4.0} padStyle="concrete" />
      <ExplodableGroup offset={[0, -0.25, 0]} exploded={exploded}>
        <BoxPart position={[0, 0.06, 0]} size={[6.0, 0.12, 4.0]} material={mats.concrete} />
        {[
          [-2.92, 1.2, -1.92],
          [0, 1.2, -1.92],
          [2.92, 1.2, -1.92],
          [-2.92, 1.2, 1.92],
          [0, 1.2, 1.92],
          [2.92, 1.2, 1.92],
        ].map((p, i) => (
          <BoxPart key={i} position={[p[0], p[1], p[2]]} size={[0.14, 2.35, 0.14]} material={mats.woodDark} />
        ))}
      </ExplodableGroup>

      {/* Rear & Side Walls */}
      <ExplodableGroup offset={[0, 0, -0.45]} exploded={exploded}>
        <BoxPart position={[0, 1.24, -1.94]} size={[5.92, 2.3, 0.05]} material={mats.woodLight} />
        <BoxPart position={[-2.94, 1.24, 0]} size={[0.05, 2.3, 3.92]} material={mats.woodLight} />
        <BoxPart position={[2.94, 1.24, 0]} size={[0.05, 2.3, 3.92]} material={mats.woodLight} />
      </ExplodableGroup>

      {/* Interior Workbench & Storage Shelves */}
      <ExplodableGroup offset={[0, 0.25, 0]} exploded={exploded}>
        <BoxPart position={[-1.4, 0.9, -1.45]} size={[2.8, 0.06, 0.75]} material={mats.woodInterior} />
        <BoxPart position={[-1.4, 1.55, -1.65]} size={[2.8, 0.04, 0.42]} material={mats.woodInterior} />
        <BoxPart position={[-2.6, 0.45, -1.45]} size={[0.08, 0.88, 0.65]} material={mats.woodDark} />
        <BoxPart position={[-0.2, 0.45, -1.45]} size={[0.08, 0.88, 0.65]} material={mats.woodDark} />
      </ExplodableGroup>

      {/* Front Wall & Double Door (hidden in interior mode) */}
      <ExplodableGroup offset={[0, 0, 0.65]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <BoxPart position={[-1.95, 1.24, 1.94]} size={[1.95, 2.3, 0.05]} material={mats.woodLight} />
        <BoxPart position={[1.95, 1.24, 1.94]} size={[1.95, 2.3, 0.05]} material={mats.woodLight} />
        <BoxPart position={[0, 1.12, 1.95]} size={[1.82, 2.08, 0.06]} material={mats.woodTrim} />
      </ExplodableGroup>

      <ExplodableGroup offset={[0, 0.9, 0]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <GableRoof
          center={[0, 3.06, 0]}
          length={6.0}
          width={4.0}
          pitchAngleRad={0.36}
          material={mats.roofTerracotta}
        />
      </ExplodableGroup>
    </group>
  )
}
