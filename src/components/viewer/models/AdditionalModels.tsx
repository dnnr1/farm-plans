import {
  BoxPart,
  CylinderPart,
  ExplodableGroup,
  FramedDoor,
  FramedWirePanel,
  GableEndWall,
  GableRoof,
  GroundTerrain,
  MonoSlopeSideWall,
  PoultryDrinker,
  PoultryFeeder,
  RoofTruss,
  WirePanel,
  type ModelViewProps,
} from '../BuildingPrimitives'
import { getSharedMaterials } from '../materials'

export function PoultryAviaryModularModel({ interiorMode, exploded }: ModelViewProps) {
  const mats = getSharedMaterials()
  // Exact dimensions: 6.00m (X: -3.00 to +3.00) x 3.00m (Z: -1.50 to +1.50) x 2.60m high
  // Modular portal bays every 2.00m: x = -2.94, -1.00, +1.00, +2.94
  // Eaves at y=2.00m, pitch 20 deg (0.349 rad) -> truss peak = 2.00 + 1.48 * tan(20 deg) = 2.54m (+ lanternim to ~2.76m / roof 2.60m)
  const pitchRad = (20 * Math.PI) / 180
  const eaveY = 2.0
  const ridgePeakY = eaveY + 1.48 * Math.tan(pitchRad) // ~2.539m

  return (
    <group>
      <GroundTerrain lengthM={6.0} widthM={3.0} padStyle="concrete" lively />

      {/* Concrete Perimeter Foundation & 4 Modular Portal Frames (V1) */}
      <ExplodableGroup offset={[0, -0.25, 0]} exploded={exploded}>
        <BoxPart position={[0, 0.05, 0]} size={[5.98, 0.1, 2.98]} material={mats.concrete} />
        {[-2.94, -1.0, 1.0, 2.94].map((px, i) => (
          <group key={i}>
            {[-1.45, 1.45].map((pz) => (
              <group key={pz}>
                <BoxPart position={[px, 0.14, pz]} size={[0.12, 0.08, 0.12]} material={mats.metalDark} />
                <BoxPart position={[px, 1.05, pz]} size={[0.095, 1.9, 0.095]} material={mats.woodDark} />
              </group>
            ))}
            {/* Diagonal knee braces on portal frames */}
            {[-1.24, 1.24].map((bz, bi) => (
              <BoxPart
                key={bi}
                position={[px, 1.82, bz]}
                size={[0.06, 0.06, 0.45]}
                rotation={[bz > 0 ? 0.78 : -0.78, 0, 0]}
                material={mats.woodDark}
              />
            ))}
          </group>
        ))}

        {/* Longitudinal wall plates, ground containment sills & mid-rails */}
        <BoxPart position={[0, 1.98, -1.45]} size={[5.96, 0.075, 0.09]} material={mats.woodDark} />
        <BoxPart position={[0, 1.98, 1.45]} size={[5.96, 0.075, 0.09]} material={mats.woodDark} />
        <BoxPart position={[1.12, 0.12, -1.45]} size={[3.7, 0.055, 0.07]} material={mats.woodDark} />
        <BoxPart position={[1.12, 0.12, 1.45]} size={[3.7, 0.055, 0.07]} material={mats.woodDark} />
        <BoxPart position={[2.94, 0.12, 0]} size={[0.07, 0.055, 2.9]} material={mats.woodDark} />
        <BoxPart position={[1.12, 1.02, -1.45]} size={[3.7, 0.055, 0.06]} material={mats.woodDark} />
      </ExplodableGroup>

      {/* Sheltered Nest Wing (x: -2.94 to -0.70) */}
      <ExplodableGroup offset={[-0.45, 0, 0]} exploded={exploded}>
        <BoxPart position={[-1.82, 0.96, -1.45]} size={[2.22, 1.72, 0.042]} material={mats.woodLight} />
        <FramedWirePanel position={[-1.82, 1.89, -1.45]} size={[2.18, 0.14]} frameThickness={0.024} />
        <BoxPart position={[-2.94, 1.04, 0]} size={[0.042, 1.88, 2.86]} material={mats.woodLight} />
        <GableEndWall
          position={[-2.94, eaveY, 0]}
          width={2.92}
          pitchAngleRad={pitchRad}
          thickness={0.042}
          material={mats.woodLight}
          withVentLouver
        />
        <GableEndWall
          position={[2.94, eaveY, 0]}
          width={2.92}
          pitchAngleRad={pitchRad}
          thickness={0.004}
          material={mats.wireMesh}
        />

        {!interiorMode && (
          <>
            <BoxPart position={[-1.82, 0.96, 1.45]} size={[2.22, 1.72, 0.042]} material={mats.woodLight} />
            <FramedWirePanel position={[-1.82, 1.89, 1.45]} size={[2.18, 0.14]} frameThickness={0.024} />
          </>
        )}

        {/* 5-Compartment Floor-Supported Nest Battery + Perch Rail (V3) */}
        <BoxPart position={[-2.7, 0.52, 0]} size={[0.46, 0.03, 2.25]} material={mats.woodDark} />
        {[-1.08, 0, 1.08].map((lz, i) => (
          <group key={i}>
            <BoxPart position={[-2.9, 0.31, lz]} size={[0.04, 0.42, 0.04]} material={mats.woodDark} />
            <BoxPart position={[-2.5, 0.31, lz]} size={[0.04, 0.42, 0.04]} material={mats.woodDark} />
            <BoxPart position={[-2.4, 0.53, lz]} size={[0.16, 0.03, 0.035]} material={mats.woodDark} />
          </group>
        ))}
        <BoxPart position={[-2.7, 0.94, 0]} size={[0.48, 0.03, 2.28]} rotation={[0, 0, -0.25]} material={mats.woodInterior} />
        {[-1.1, -0.66, -0.22, 0.22, 0.66, 1.1].map((nz, i) => (
          <BoxPart key={i} position={[-2.7, 0.72, nz]} size={[0.42, 0.38, 0.026]} material={mats.woodInterior} />
        ))}
        <CylinderPart
          position={[-2.34, 0.555, 0]}
          radiusTop={0.018}
          height={2.2}
          rotation={[Math.PI / 2, 0, 0]}
          material={mats.woodTrim}
        />

        {/* Freestanding Trestle 3-Tier Hardwood Roost Ladder standing on concrete slab */}
        {[-1.25, 0.65].map((rz, i) => (
          <group key={i}>
            <BoxPart
              position={[-1.48, 0.98, rz]}
              size={[1.3, 0.065, 0.038]}
              rotation={[0, 0, Math.atan2(0.24, 0.4)]}
              material={mats.woodDark}
            />
            <BoxPart position={[-2.02, 0.38, rz]} size={[0.045, 0.56, 0.04]} material={mats.woodDark} />
            <BoxPart position={[-0.95, 0.7, rz]} size={[0.045, 1.2, 0.04]} material={mats.woodDark} />
          </group>
        ))}
        {[-1.85, -1.45, -1.05].map((rx, idx) => (
          <CylinderPart
            key={idx}
            position={[rx, 0.76 + idx * 0.24, -0.3]}
            radiusTop={0.022}
            height={2.1}
            rotation={[Math.PI / 2, 0, 0]}
            material={mats.woodTrim}
          />
        ))}
      </ExplodableGroup>

      {/* Screened Gallery Wing (x: -0.70 to +2.94) */}
      <ExplodableGroup offset={[0.45, 0, 0]} exploded={exploded}>
        <FramedWirePanel position={[0.15, 1.04, -1.45]} size={[1.7, 1.82]} midHorizontalBars={1} />
        <FramedWirePanel position={[1.97, 1.04, -1.45]} size={[1.86, 1.82]} midHorizontalBars={1} />
        <FramedWirePanel
          position={[2.94, 1.04, 0]}
          size={[2.82, 1.82]}
          rotation={[0, Math.PI / 2, 0]}
          midVerticalBars={1}
          midHorizontalBars={1}
        />

        {!interiorMode && (
          <>
            <FramedWirePanel position={[0.15, 1.04, 1.45]} size={[1.7, 1.82]} midHorizontalBars={1} />
            <FramedDoor
              position={[1.5, 1.04, 1.45]}
              size={[0.96, 1.82]}
              variant="mesh"
              hingeSide="left"
            />
            <FramedWirePanel position={[2.44, 1.04, 1.45]} size={[0.94, 1.82]} midHorizontalBars={1} />
          </>
        )}

        {/* Overhead Feeder Tie Beams + Hanging Feeding & Drinking Stations */}
        <BoxPart position={[1.12, 1.98, -0.55]} size={[3.7, 0.05, 0.05]} material={mats.woodDark} />
        <BoxPart position={[1.12, 1.98, 0.55]} size={[3.7, 0.05, 0.05]} material={mats.woodDark} />
        <BoxPart position={[-0.7, 1.98, 0]} size={[0.05, 0.05, 2.9]} material={mats.woodDark} />
        <BoxPart position={[2.94, 1.98, 0]} size={[0.05, 0.05, 2.9]} material={mats.woodDark} />
        <PoultryFeeder position={[0.5, 0.2, -0.55]} ceilingY={1.98} />
        <PoultryFeeder position={[1.65, 0.2, -0.55]} ceilingY={1.98} />
        <PoultryDrinker position={[1.1, 0.2, 0.55]} ceilingY={1.98} />
      </ExplodableGroup>

      {/* Modular King-Post Roof Trusses & Purlins (visible in interior & exploded!) */}
      <ExplodableGroup offset={[0, 0.52, 0]} exploded={exploded}>
        {[-2.94, -1.0, 1.0, 2.94].map((tx, idx) => (
          <RoofTruss
            key={idx}
            position={[tx, eaveY, 0]}
            width={2.92}
            pitchAngleRad={pitchRad}
            overhang={0.2}
            withKingPost
            withTieBeam
          />
        ))}
        {[-1.08, -0.42, 0.42, 1.08].map((pz, i) => (
          <BoxPart
            key={i}
            position={[0, ridgePeakY - Math.abs(pz) * Math.tan(pitchRad) - 0.02, pz]}
            size={[6.16, 0.05, 0.05]}
            material={mats.woodDark}
          />
        ))}
      </ExplodableGroup>

      {/* Ventilated Double Roof with Real Raised Lanternim Ridge Monitor (V2) */}
      <ExplodableGroup offset={[0, 0.85, 0]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        {/* Main split roof slopes leaving 0.26m center vent throat over lanternim span */}
        {[-1, 1].map((side) => {
          const halfSpan = 1.56
          const slopeW = halfSpan / Math.cos(pitchRad)
          const midY = ridgePeakY - (halfSpan * Math.tan(pitchRad)) / 2
          return (
            <mesh
              key={side}
              position={[0, midY, side * (halfSpan / 2 + 0.12)]}
              rotation={[side * pitchRad, 0, 0]}
              material={mats.roofMetalGreen}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[6.36, 0.04, slopeW]} />
            </mesh>
          )
        })}

        {/* Main ridge flashing closing BOTH outer ends outside the 4.0m lanternim vent */}
        <BoxPart position={[-2.56, ridgePeakY + 0.024, 0]} size={[1.24, 0.04, 0.32]} material={mats.metalDark} />
        <BoxPart position={[2.56, ridgePeakY + 0.024, 0]} size={[1.24, 0.04, 0.32]} material={mats.metalDark} />

        {/* Raised Lanternim Ridge Monitor Hood (4.00 x 0.45m) */}
        <group position={[0, ridgePeakY - 0.02, 0]}>
          {[-1.95, -0.65, 0.65, 1.95].map((lx, i) => (
            <group key={i}>
              <BoxPart position={[lx, 0.13, -0.2]} size={[0.045, 0.26, 0.045]} material={mats.woodDark} />
              <BoxPart position={[lx, 0.13, 0.2]} size={[0.045, 0.26, 0.045]} material={mats.woodDark} />
            </group>
          ))}
          <WirePanel position={[0, 0.14, -0.2]} size={[3.9, 0.2]} />
          <WirePanel position={[0, 0.14, 0.2]} size={[3.9, 0.2]} />
          {/* Wire-mesh end bulkheads sealing lanternim gable ends against bird/predator entry */}
          <WirePanel position={[-1.95, 0.14, 0]} size={[0.4, 0.2]} rotation={[0, Math.PI / 2, 0]} />
          <WirePanel position={[1.95, 0.14, 0]} size={[0.4, 0.2]} rotation={[0, Math.PI / 2, 0]} />
          <GableEndWall
            position={[-1.95, 0.24, 0]}
            width={0.45}
            pitchAngleRad={0.34}
            thickness={0.004}
            material={mats.wireMesh}
          />
          <GableEndWall
            position={[1.95, 0.24, 0]}
            width={0.45}
            pitchAngleRad={0.34}
            thickness={0.004}
            material={mats.wireMesh}
          />
          <GableRoof
            center={[0, 0.31, 0]}
            length={4.1}
            width={0.45}
            pitchAngleRad={0.34}
            material={mats.roofTerracotta}
            overhang={0.14}
          />
        </group>
      </ExplodableGroup>
    </group>
  )
}

export function RabbitHutchElevatedModel({ interiorMode, exploded }: ModelViewProps) {
  const mats = getSharedMaterials()
  // Exact dimensions: 2.20m (X: -1.10 to +1.10) x 1.00m (Z: -0.50 to +0.50) x 1.65m height
  // Floor elevated at y=0.65m, front top y=1.55m, back top y=1.36m -> slope -atan2(0.19, 0.92) = -0.2036 rad (~12 deg)
  const roofSlopeX = -Math.atan2(0.19, 0.92)

  return (
    <group>
      <GroundTerrain lengthM={2.2} widthM={1.0} padStyle="soil" lively />

      {/* Elevated Braced Timber Stand aligned cleanly with compartment dividers (R1: h=0.65m) */}
      <ExplodableGroup offset={[0, -0.2, 0]} exploded={exploded}>
        {[
          [-1.06, 1.36, -0.46],
          [-0.35, 1.36, -0.46],
          [0.35, 1.36, -0.46],
          [1.06, 1.36, -0.46],
          [-1.06, 1.55, 0.46],
          [-0.35, 1.55, 0.46],
          [0.35, 1.55, 0.46],
          [1.06, 1.55, 0.46],
        ].map(([px, topY, pz], i) => (
          <group key={i}>
            <BoxPart position={[px, 0.02, pz]} size={[0.12, 0.04, 0.12]} material={mats.concrete} />
            <BoxPart position={[px, 0.04 + (topY - 0.04) / 2, pz]} size={[0.055, topY - 0.04, 0.055]} material={mats.woodDark} />
          </group>
        ))}

        {/* Lower horizontal H-stretchers for leg rigidity */}
        <BoxPart position={[0, 0.22, -0.46]} size={[2.14, 0.05, 0.045]} material={mats.woodDark} />
        <BoxPart position={[-1.06, 0.22, 0]} size={[0.045, 0.05, 0.92]} material={mats.woodDark} />
        <BoxPart position={[1.06, 0.22, 0]} size={[0.045, 0.05, 0.92]} material={mats.woodDark} />

        {/* Floor perimeter skirt frame at y=0.65m */}
        <BoxPart position={[0, 0.65, -0.46]} size={[2.16, 0.06, 0.045]} material={mats.woodDark} />
        <BoxPart position={[0, 0.65, 0.46]} size={[2.16, 0.06, 0.045]} material={mats.woodDark} />
        <BoxPart position={[-1.06, 0.65, 0]} size={[0.045, 0.06, 0.92]} material={mats.woodDark} />
        <BoxPart position={[1.06, 0.65, 0]} size={[0.045, 0.06, 0.92]} material={mats.woodDark} />

        {/* Dark Nest Chamber solid wood floor (-1.06 to -0.35) */}
        <BoxPart position={[-0.7, 0.665, 0]} size={[0.7, 0.03, 0.9]} material={mats.woodInterior} />

        {/* Wire-mesh floor over 2 right compartments (-0.35 to +1.06) */}
        <WirePanel position={[0.35, 0.67, 0]} size={[1.38, 0.88]} rotation={[-Math.PI / 2, 0, 0]} />

        {/* Wood tray cleats + Pull-out galvanized droppings tray */}
        {[-0.435, 0.435].map((cz, ci) => (
          <BoxPart key={ci} position={[0.35, 0.585, cz]} size={[1.38, 0.024, 0.028]} material={mats.woodDark} />
        ))}
        <group position={[0.35, 0.6, 0]}>
          <BoxPart position={[0, 0, 0]} size={[1.38, 0.015, 0.88]} material={mats.metal} />
          <BoxPart position={[0, 0.015, 0.435]} size={[1.38, 0.025, 0.015]} material={mats.metalDark} />
        </group>
      </ExplodableGroup>

      {/* Hutch Enclosure Walls & Internal Partition Dividers (R2) */}
      <ExplodableGroup offset={[0, 0.15, 0]} exploded={exploded}>
        <BoxPart position={[0, 1.01, -0.46]} size={[2.12, 0.68, 0.032]} material={mats.woodLight} />
        <BoxPart position={[-1.06, 1.01, 0]} size={[0.032, 0.68, 0.9]} material={mats.woodLight} />
        <MonoSlopeSideWall
          position={[-1.06, 1.35, 0]}
          width={0.9}
          backHeight={0.01}
          frontHeight={0.19}
          thickness={0.032}
          material={mats.woodLight}
        />
        <BoxPart position={[1.06, 1.01, 0]} size={[0.032, 0.68, 0.9]} material={mats.woodLight} />
        <MonoSlopeSideWall
          position={[1.06, 1.35, 0]}
          width={0.9}
          backHeight={0.01}
          frontHeight={0.19}
          thickness={0.032}
          material={mats.woodLight}
        />

        {/* Nest Chamber Partition Wall (x=-0.35) with rabbit pass-through arch */}
        <BoxPart position={[-0.35, 1.06, -0.26]} size={[0.03, 0.78, 0.36]} material={mats.woodInterior} />
        <BoxPart position={[-0.35, 1.06, 0.3]} size={[0.03, 0.78, 0.28]} material={mats.woodInterior} />
        <BoxPart position={[-0.35, 1.24, 0.04]} size={[0.03, 0.42, 0.24]} material={mats.woodInterior} />

        {/* Divider between two open wire-mesh bays (x=+0.35) */}
        <FramedWirePanel
          position={[0.35, 1.04, 0]}
          size={[0.88, 0.72]}
          rotation={[0, Math.PI / 2, 0]}
          frameThickness={0.025}
        />

        {/* Interior Hay Rack & Ceramic Feed Bowls */}
        <BoxPart position={[0.02, 0.71, -0.25]} size={[0.18, 0.05, 0.18]} material={mats.concrete} />
        <BoxPart position={[0.72, 0.71, -0.25]} size={[0.18, 0.05, 0.18]} material={mats.concrete} />
      </ExplodableGroup>

      {/* Front Nest Cleanout Door & 2 Hinged Wire Mesh Doors cleanly framed between partition posts */}
      <ExplodableGroup offset={[0, 0, 0.45]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <FramedDoor
          position={[-0.705, 1.09, 0.46]}
          size={[0.645, 0.82]}
          variant="wood"
          hingeSide="left"
          zBrace={false}
        />
        <FramedDoor
          position={[0.0, 1.09, 0.46]}
          size={[0.64, 0.82]}
          variant="mesh"
          hingeSide="left"
          zBrace={false}
        />
        <FramedDoor
          position={[0.705, 1.09, 0.46]}
          size={[0.645, 0.82]}
          variant="mesh"
          hingeSide="right"
          zBrace={false}
        />
      </ExplodableGroup>

      {/* Hinged Lift-Up Mono-Slope Weatherproof Roof (R3: 2.40 x 1.20m) */}
      <ExplodableGroup offset={[0, 0.6, 0]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        {[-0.95, 0, 0.95].map((rx, i) => (
          <BoxPart
            key={i}
            position={[rx, 1.48, 0]}
            size={[0.04, 0.055, 1.14]}
            rotation={[roofSlopeX, 0, 0]}
            material={mats.woodDark}
          />
        ))}
        <mesh
          position={[0, 1.535, 0]}
          rotation={[roofSlopeX, 0, 0]}
          material={mats.roofTerracotta}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[2.38, 0.036, 1.2]} />
        </mesh>
        {/* Rear piano/strap roof hinges */}
        {[-0.7, 0.7].map((hx, i) => (
          <BoxPart key={i} position={[hx, 1.4, -0.5]} size={[0.06, 0.08, 0.015]} material={mats.metalDark} />
        ))}
      </ExplodableGroup>
    </group>
  )
}

export function FarmShedUtilityModel({ interiorMode, exploded }: ModelViewProps) {
  const mats = getSharedMaterials()
  // Exact dimensions: 6.00m (X: -3.00 to +3.00) x 4.00m (Z: -2.00 to +2.00) x 3.10m peak
  // Concrete slab top = 0.12m, eave wall top = 2.33m, pitch 21 deg (0.3665 rad) -> peak = 2.33 + 1.98*tan(21) = 3.09m (~3.10m)
  const pitchRad = (21 * Math.PI) / 180
  const eaveY = 2.33

  return (
    <group>
      <GroundTerrain lengthM={6.0} widthM={4.0} padStyle="concrete" lively />

      {/* Concrete Slab & Structural Timber Portal Posts (G1, G2) */}
      <ExplodableGroup offset={[0, -0.25, 0]} exploded={exploded}>
        <BoxPart position={[0, 0.06, 0]} size={[6.0, 0.12, 4.0]} material={mats.concrete} />
        {[-2.92, -1.0, 1.0, 2.92].map((px, i) =>
          [-1.92, 1.92].map((pz, j) => (
            <group key={`${i}-${j}`}>
              <BoxPart position={[px, 0.16, pz]} size={[0.16, 0.08, 0.16]} material={mats.metalDark} />
              <BoxPart position={[px, 1.22, pz]} size={[0.13, 2.2, 0.13]} material={mats.woodDark} />
            </group>
          )),
        )}
        {/* Continuous double wall top plates */}
        <BoxPart position={[0, 2.31, -1.92]} size={[5.96, 0.09, 0.12]} material={mats.woodDark} />
        <BoxPart position={[0, 2.31, 1.92]} size={[5.96, 0.09, 0.12]} material={mats.woodDark} />
      </ExplodableGroup>

      {/* Back Wall, Side Wall with Framed Glass Window & True Triangular Gable Ends */}
      <ExplodableGroup offset={[0, 0, -0.45]} exploded={exploded}>
        <BoxPart position={[0, 1.21, -1.94]} size={[5.92, 2.18, 0.048]} material={mats.woodLight} />
        <BoxPart position={[2.94, 1.21, 0]} size={[0.048, 2.18, 3.88]} material={mats.woodLight} />

        {/* Left Side Wall (-X) framed around multi-pane Ventilation Window (z: -0.55 to +0.55, y: 1.15 to 1.95) */}
        <BoxPart position={[-2.94, 1.21, -1.24]} size={[0.048, 2.18, 1.4]} material={mats.woodLight} />
        <BoxPart position={[-2.94, 1.21, 1.24]} size={[0.048, 2.18, 1.4]} material={mats.woodLight} />
        <BoxPart position={[-2.94, 0.635, 0]} size={[0.048, 1.03, 1.1]} material={mats.woodLight} />
        <BoxPart position={[-2.94, 2.13, 0]} size={[0.048, 0.36, 1.1]} material={mats.woodLight} />
        {/* Window casing, sill, mullions & glass pane */}
        <BoxPart position={[-2.95, 1.14, 0]} size={[0.09, 0.045, 1.18]} material={mats.woodTrim} />
        <BoxPart position={[-2.95, 1.96, 0]} size={[0.09, 0.045, 1.18]} material={mats.woodTrim} />
        <BoxPart position={[-2.95, 1.55, -0.56]} size={[0.08, 0.82, 0.045]} material={mats.woodTrim} />
        <BoxPart position={[-2.95, 1.55, 0.56]} size={[0.08, 0.82, 0.045]} material={mats.woodTrim} />
        <BoxPart position={[-2.94, 1.55, 0]} size={[0.04, 0.78, 0.03]} material={mats.woodTrim} />
        <BoxPart position={[-2.94, 1.55, 0]} size={[0.04, 0.03, 1.08]} material={mats.woodTrim} />
        <BoxPart position={[-2.94, 1.55, 0]} size={[0.014, 0.76, 1.06]} material={mats.glass} />

        {/* Real Triangular Gable End Walls with Louver Vents */}
        <GableEndWall
          position={[-2.94, eaveY, 0]}
          width={3.92}
          pitchAngleRad={pitchRad}
          thickness={0.048}
          material={mats.woodLight}
          withVentLouver
        />
        <GableEndWall
          position={[2.94, eaveY, 0]}
          width={3.92}
          pitchAngleRad={pitchRad}
          thickness={0.048}
          material={mats.woodLight}
          withVentLouver
        />
      </ExplodableGroup>

      {/* Interior Timber Workbench, Wall Storage Shelving & Utility Crates */}
      <ExplodableGroup offset={[0, 0.25, 0]} exploded={exploded}>
        {/* Heavy Timber Workbench (x: -2.6 to -0.1, z: -1.55) */}
        <BoxPart position={[-1.35, 0.9, -1.48]} size={[2.55, 0.055, 0.76]} material={mats.woodInterior} />
        <BoxPart position={[-1.35, 0.26, -1.48]} size={[2.45, 0.035, 0.66]} material={mats.woodInterior} />
        {[-2.55, -1.35, -0.15].map((bx, i) =>
          [-1.8, -1.16].map((bz, j) => (
            <BoxPart key={`${i}-${j}`} position={[bx, 0.5, bz]} size={[0.08, 0.76, 0.08]} material={mats.woodDark} />
          )),
        )}
        {/* Upper Wall Shelf + Support Brackets */}
        <BoxPart position={[-1.35, 1.62, -1.72]} size={[2.55, 0.04, 0.42]} material={mats.woodInterior} />
        {[-2.35, -1.35, -0.35].map((sx, i) => (
          <BoxPart key={i} position={[sx, 1.48, -1.75]} size={[0.05, 0.24, 0.36]} material={mats.woodDark} />
        ))}
        {/* Stacked feed bins / storage crates on opposite pallet */}
        <BoxPart position={[1.85, 0.16, -1.3]} size={[1.1, 0.06, 0.9]} material={mats.woodDark} />
        <BoxPart position={[1.6, 0.38, -1.3]} size={[0.5, 0.38, 0.48]} material={mats.woodTrim} />
        <BoxPart position={[2.15, 0.38, -1.3]} size={[0.5, 0.38, 0.48]} material={mats.woodTrim} />
        <BoxPart position={[1.85, 0.72, -1.3]} size={[0.54, 0.3, 0.46]} material={mats.plasticWhite} />
      </ExplodableGroup>

      {/* Front Wall & True Hinged X-Braced Double Barn Doors (G3: 1.80 x 2.10m) */}
      <ExplodableGroup offset={[0, 0, 0.65]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <BoxPart position={[-1.92, 1.21, 1.94]} size={[2.04, 2.18, 0.048]} material={mats.woodLight} />
        <BoxPart position={[1.92, 1.21, 1.94]} size={[2.04, 2.18, 0.048]} material={mats.woodLight} />
        <BoxPart position={[0, 2.24, 1.94]} size={[1.82, 0.14, 0.048]} material={mats.woodLight} />
        {/* Double Hinged Barn Doors */}
        <FramedDoor position={[-0.45, 1.15, 1.94]} size={[0.9, 2.06]} variant="wood" hingeSide="left" />
        <FramedDoor position={[0.45, 1.15, 1.94]} size={[0.9, 2.06]} variant="wood" hingeSide="right" />
      </ExplodableGroup>

      {/* Heavy King-Post Roof Trusses & Purlins (G2: 4.00m clear span) */}
      <ExplodableGroup offset={[0, 0.55, 0]} exploded={exploded}>
        {[-2.92, -1.0, 1.0, 2.92].map((tx, idx) => (
          <RoofTruss
            key={idx}
            position={[tx, eaveY, 0]}
            width={3.92}
            pitchAngleRad={pitchRad}
            overhang={0.22}
            withKingPost
            withTieBeam
            rafterDepth={0.11}
            rafterWidth={0.07}
          />
        ))}
        {[-1.35, -0.55, 0.55, 1.35].map((pz, i) => (
          <BoxPart
            key={i}
            position={[0, 3.085 - Math.abs(pz) * Math.tan(pitchRad), pz]}
            size={[6.28, 0.055, 0.055]}
            material={mats.woodDark}
          />
        ))}
      </ExplodableGroup>

      {/* Terracotta Gable Roof with Overhang Fascia & Ridge Cap (hidden in interior mode) */}
      <ExplodableGroup offset={[0, 0.9, 0]} exploded={exploded} hiddenInInterior interiorMode={interiorMode}>
        <GableRoof
          center={[0, 3.14, 0]}
          length={6.0}
          width={4.0}
          pitchAngleRad={pitchRad}
          material={mats.roofTerracotta}
          overhang={0.22}
        />
      </ExplodableGroup>
    </group>
  )
}
