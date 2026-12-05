import {
  BoxPart,
  CylinderPart,
  ExplodableGroup,
  FramedDoor,
  GroundTerrain,
  type ModelViewProps,
} from '../BuildingPrimitives'
import { getSharedMaterials } from '../materials'

export function PigShelterModel({ interiorMode, exploded }: ModelViewProps) {
  const mats = getSharedMaterials()
  // Exact dimensions: 5.00m (X: -2.50 to +2.50) x 3.20m (Z: -1.60 to +1.60) x 2.40m height
  // 2 resting stalls (z: -1.60 to +0.44), feeding troughs + gates right on stall boundary (z=+0.44),
  // dry caretaker service corridor (z: +0.65 to +1.30), front U drainage gutter (z: +1.30 to +1.58).
  // Roof slopes cleanly from rear (-1.50, y=2.22m) down toward front (+1.45, y=1.74m) -> slope +atan2(0.48, 2.95) = 9.2 deg (~10 deg)
  const roofSlopeX = Math.atan2(0.48, 2.95)

  return (
    <group>
      <GroundTerrain lengthM={5.0} widthM={3.2} padStyle="concrete" lively />

      {/* Sloped Concrete Pad & U-Shaped Front Drainage Channel (P1) */}
      <ExplodableGroup offset={[0, -0.25, 0]} exploded={exploded}>
        <BoxPart position={[0, 0.06, -0.14]} size={[5.0, 0.12, 2.86]} material={mats.concrete} />
        <BoxPart position={[0, 0.025, 1.44]} size={[5.0, 0.05, 0.3]} material={mats.concreteDark} />
        <BoxPart position={[0, 0.065, 1.57]} size={[5.0, 0.13, 0.06]} material={mats.concrete} />
        {Array.from({ length: 5 }).map((_, i) => (
          <BoxPart
            key={i}
            position={[2.22 + i * 0.05, 0.095, 1.44]}
            size={[0.02, 0.02, 0.22]}
            material={mats.metalDark}
          />
        ))}
      </ExplodableGroup>

      {/* Low Concrete Masonry Block Walls with Smooth Coping Caps (P2: h=1.05m) */}
      <ExplodableGroup offset={[-0.35, 0, 0]} exploded={exploded}>
        <BoxPart position={[0, 0.57, -1.52]} size={[4.96, 1.0, 0.14]} material={mats.masonryBlock} />
        <BoxPart position={[0, 1.09, -1.52]} size={[4.98, 0.045, 0.17]} material={mats.concrete} />
        <BoxPart position={[0, 1.6, -1.52]} size={[4.94, 0.96, 0.048]} material={mats.woodLight} />

        {/* Left & Right side masonry walls enclosing bays + service corridor */}
        <BoxPart position={[-2.43, 0.57, -0.1]} size={[0.14, 1.0, 2.82]} material={mats.masonryBlock} />
        <BoxPart position={[-2.43, 1.09, -0.1]} size={[0.17, 0.045, 2.84]} material={mats.concrete} />
        <BoxPart position={[2.43, 0.57, -0.1]} size={[0.14, 1.0, 2.82]} material={mats.masonryBlock} />
        <BoxPart position={[2.43, 1.09, -0.1]} size={[0.17, 0.045, 2.84]} material={mats.concrete} />

        {/* Center bay masonry divider wall cleanly supporting center gate post */}
        <BoxPart position={[0, 0.57, -0.49]} size={[0.14, 1.0, 1.94]} material={mats.masonryBlock} />
        <BoxPart position={[0, 1.09, -0.49]} size={[0.17, 0.045, 1.96]} material={mats.concrete} />
      </ExplodableGroup>

      {/* Heavy Timber Posts, Steel Anchor Brackets & Sloped Roof Framing (P3) */}
      <ExplodableGroup offset={[0, 0.15, 0]} exploded={exploded}>
        {[
          [-2.42, 2.22, -1.5],
          [0, 2.22, -1.5],
          [2.42, 2.22, -1.5],
          [-2.42, 1.9, 0.44],
          [0, 1.9, 0.44],
          [2.42, 1.9, 0.44],
          [-2.42, 1.74, 1.45],
          [0, 1.74, 1.45],
          [2.42, 1.74, 1.45],
        ].map(([px, topY, pz], idx) => {
          const baseBottom = pz < 0.5 ? 1.11 : 0.12
          const postH = topY - baseBottom
          return (
            <group key={idx}>
              <BoxPart
                position={[px, baseBottom + 0.04, pz]}
                size={[0.14, 0.08, 0.14]}
                material={mats.metalDark}
              />
              <BoxPart
                position={[px, baseBottom + postH / 2, pz]}
                size={[0.115, postH, 0.115]}
                material={mats.woodDark}
              />
            </group>
          )
        })}

        {/* Intermediate trough/gate divider posts on z=+0.44 */}
        {[-0.84, 0.84].map((px, i) => (
          <group key={i}>
            <BoxPart position={[px, 0.16, 0.44]} size={[0.12, 0.08, 0.12]} material={mats.metalDark} />
            <BoxPart position={[px, 0.6, 0.44]} size={[0.095, 0.96, 0.095]} material={mats.woodDark} />
          </group>
        ))}

        {/* Longitudinal tie beams & purlins */}
        {[-1.5, 0.44, 1.45].map((pz, i) => (
          <BoxPart
            key={i}
            position={[0, i === 0 ? 2.18 : i === 1 ? 1.87 : 1.71, pz]}
            size={[4.96, 0.08, 0.1]}
            material={mats.woodDark}
          />
        ))}

        {/* 5 Sloped Heavy Rafters */}
        {[-2.42, -1.21, 0, 1.21, 2.42].map((rx, idx) => (
          <BoxPart
            key={idx}
            position={[rx, 2.04, -0.02]}
            size={[0.09, 0.15, 3.45]}
            rotation={[roofSlopeX, 0, 0]}
            material={mats.woodDark}
          />
        ))}
      </ExplodableGroup>

      {/* Hollow Boundary Feed Troughs (P4), Pig-Proof Feed Grilles, Caretaker Gates & Bedding */}
      <ExplodableGroup offset={[0, 0.2, 0.35]} exploded={exploded}>
        {[-1, 1].map((side) => {
          const troughX = side * 1.61
          const gateX = side * 0.42
          return (
            <group key={side}>
              {/* Hollow Concrete Feed Trough right along bay front line z=+0.44 (z: +0.23..+0.65) */}
              <group position={[troughX, 0.12, 0.44]}>
                <BoxPart position={[0, 0.035, 0]} size={[1.46, 0.07, 0.42]} material={mats.concrete} />
                <BoxPart position={[0, 0.14, -0.18]} size={[1.46, 0.16, 0.06]} material={mats.concreteDark} />
                <BoxPart position={[0, 0.14, 0.18]} size={[1.46, 0.16, 0.06]} material={mats.concreteDark} />
                <BoxPart position={[-0.7, 0.14, 0]} size={[0.06, 0.16, 0.3]} material={mats.concreteDark} />
                <BoxPart position={[0.7, 0.14, 0]} size={[0.06, 0.16, 0.3]} material={mats.concreteDark} />

                {/* Pig-proof vertical steel feeding grille bars (15cm center spacing -> 13.4cm clear gap) */}
                <BoxPart position={[0, 0.9, 0]} size={[1.5, 0.065, 0.065]} material={mats.woodTrim} />
                {Array.from({ length: 9 }).map((_, bi) => {
                  const bx = -0.6 + bi * 0.15
                  return (
                    <CylinderPart
                      key={bi}
                      position={[bx, 0.56, 0]}
                      radiusTop={0.013}
                      height={0.68}
                      material={mats.metalDark}
                    />
                  )
                })}
              </group>

              {/* Hinged Solid Plank Caretaker Bay Gate (0.76 x 0.92m, zero escape gap) */}
              <FramedDoor
                position={[gateX, 0.6, 0.44]}
                size={[0.76, 0.92]}
                variant="wood"
                hingeSide={side < 0 ? 'right' : 'left'}
              />

              {/* Elevated Dry Bedding Platform inside each bay */}
              <BoxPart position={[side * 1.24, 0.145, -0.78]} size={[1.82, 0.05, 1.24]} material={mats.woodInterior} />
            </group>
          )
        })}
      </ExplodableGroup>

      {/* Front Aisle Multi-Rail Guard Fence + End Corridor Closure Rails (hidden in interior mode) */}
      <ExplodableGroup offset={[0, 0, 0.6]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <BoxPart position={[0, 0.88, 1.45]} size={[4.8, 0.085, 0.055]} material={mats.woodTrim} />
        <BoxPart position={[0, 0.58, 1.45]} size={[4.8, 0.085, 0.055]} material={mats.woodTrim} />
        <BoxPart position={[0, 0.28, 1.45]} size={[4.8, 0.085, 0.055]} material={mats.woodTrim} />
        {[-2.42, 2.42].map((ex, ei) => (
          <BoxPart key={ei} position={[ex, 0.62, 1.38]} size={[0.06, 0.96, 0.16]} material={mats.woodTrim} />
        ))}
      </ExplodableGroup>

      {/* Mono-Slope Ribbed Metal Roof + Front Rain Gutter (hidden in interior mode) */}
      <ExplodableGroup offset={[0, 0.85, 0]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <mesh
          position={[0, 2.145, -0.02]}
          rotation={[roofSlopeX, 0, 0]}
          material={mats.roofMetalGreen}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[5.42, 0.05, 3.62]} />
        </mesh>
        <BoxPart position={[0, 1.805, 1.79]} size={[5.42, 0.07, 0.1]} material={mats.metal} />
      </ExplodableGroup>
    </group>
  )
}
