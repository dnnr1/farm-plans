import { Component, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useTranslation } from 'react-i18next'
import * as THREE from 'three'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import { Eye, EyeOff, Layers, RotateCcw, Ruler } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useUnitSystem } from '@/hooks/useUnitSystem'
import type { Project } from '@/types/project'
import { DimensionGuides3D } from './DimensionGuides3D'
import { ProjectModelRenderer } from './ProjectModelRenderer'

type CameraPreset = 'iso' | 'front' | 'side' | 'top'

interface CameraRigProps {
  projectId: string
  preset: CameraPreset
  resetCount: number
  span: number
  centerY: number
  autoRotate?: boolean
}

function getCameraCoordinates(preset: CameraPreset, span: number, centerY: number): [number, number, number] {
  const dist = Math.max(4.8, span * 1.58)
  switch (preset) {
    case 'front':
      return [0, centerY + dist * 0.22, dist * 1.05]
    case 'side':
      return [dist * 1.05, centerY + dist * 0.22, 0]
    case 'top':
      return [0.01, dist * 1.35, 0.01]
    case 'iso':
    default:
      return [dist * 0.85, centerY + dist * 0.58, dist * 0.88]
  }
}

function CameraRig({ projectId, preset, resetCount, span, centerY, autoRotate = false }: CameraRigProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null)
  const { camera } = useThree()
  const animRef = useRef<{
    active: boolean
    targetPos: THREE.Vector3
    lookAt: THREE.Vector3
  }>({
    active: false,
    targetPos: new THREE.Vector3(...getCameraCoordinates(preset, span, centerY)),
    lookAt: new THREE.Vector3(0, centerY, 0),
  })

  useEffect(() => {
    const [x, y, z] = getCameraCoordinates(preset, span, centerY)
    animRef.current.targetPos.set(x, y, z)
    animRef.current.lookAt.set(0, centerY, 0)
    animRef.current.active = true
  }, [projectId, preset, resetCount, span, centerY])

  useFrame((_, delta) => {
    if (!animRef.current.active || !controlsRef.current) return
    const step = Math.min(1, delta * 6)
    camera.position.lerp(animRef.current.targetPos, step)
    controlsRef.current.target.lerp(animRef.current.lookAt, step)
    controlsRef.current.update()
    if (camera.position.distanceTo(animRef.current.targetPos) < 0.03) {
      animRef.current.active = false
    }
  })

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      autoRotate={autoRotate}
      autoRotateSpeed={0.8}
      minDistance={2.2}
      maxDistance={Math.max(14, span * 3.5)}
      maxPolarAngle={Math.PI / 2 - 0.04}
      onStart={() => {
        animRef.current.active = false
      }}
    />
  )
}

interface ViewerBoundaryProps {
  children: ReactNode
  errorTitle: string
  errorDesc: string
}

class ViewerErrorBoundary extends Component<ViewerBoundaryProps, { hasError: boolean }> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full min-h-[300px] flex-col items-center justify-center rounded-2xl bg-[#F3F1EA] p-6 text-center text-sm text-[#55615B]">
          <p className="font-medium text-[#18201C]">{this.props.errorTitle}</p>
          <p className="mt-1">{this.props.errorDesc}</p>
        </div>
      )
    }
    return this.props.children
  }
}

interface ProjectViewer3DProps {
  project: Project
  variant?: 'detail' | 'hero'
  className?: string
}

export function ProjectViewer3D({
  project,
  variant = 'detail',
  className,
}: ProjectViewer3DProps) {
  const { unit } = useUnitSystem()
  const { t } = useTranslation()
  const [interiorMode, setInteriorMode] = useState(false)
  const [exploded, setExploded] = useState(false)
  const [showDimensions, setShowDimensions] = useState(variant === 'detail')
  const [preset, setPreset] = useState<CameraPreset>('iso')
  const [resetCount, setResetCount] = useState(0)

  const span = Math.max(project.dimensions.lengthM, project.dimensions.widthM)
  const centerY = project.dimensions.heightM * 0.42
  const initialCam = useMemo(
    () => getCameraCoordinates('iso', span, centerY),
    [span, centerY],
  )

  const handleReset = () => {
    setPreset('iso')
    setInteriorMode(false)
    setExploded(false)
    setResetCount((c) => c + 1)
  }

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl border border-[#E5E0D5] bg-gradient-to-b from-[#EDF2EE] via-[#F5F3EC] to-[#E7E3D8]',
        variant === 'hero'
          ? 'h-[310px] sm:h-[410px] lg:h-[470px]'
          : 'h-[350px] sm:h-[470px] lg:h-[580px]',
        className,
      )}
    >
      {/* Responsive Top Overlay Row (Status Badges + Camera Presets) */}
      <div className="pointer-events-none absolute inset-x-3 top-3 z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E0D5] bg-white/90 px-2.5 py-1 text-[11px] font-medium text-[#18201C] shadow-xs backdrop-blur-sm sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-[#2D6A4F]" />
            {t('viewer.interactive')}
          </span>
          {variant === 'detail' && interiorMode && (
            <span className="rounded-full bg-[#1B4332] px-2.5 py-1 text-[11px] font-medium text-white shadow-xs sm:text-xs">
              {t('viewer.interior')}
            </span>
          )}
          {variant === 'detail' && exploded && (
            <span className="rounded-full bg-[#8B5E3C] px-2.5 py-1 text-[11px] font-medium text-white shadow-xs sm:text-xs">
              {t('viewer.exploded')}
            </span>
          )}
        </div>

        {/* Camera preset bar available on phone, tablet & desktop */}
        {variant === 'detail' && (
          <div className="pointer-events-auto flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-[#E5E0D5] bg-white/90 p-1 shadow-xs backdrop-blur-sm">
            {(
              [
                ['iso', t('viewer.perspective')],
                ['front', t('viewer.front')],
                ['side', t('viewer.side')],
                ['top', t('viewer.top')],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setPreset(key)
                  setResetCount((c) => c + 1)
                }}
                className={cn(
                  'cursor-pointer whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium transition-colors sm:px-2.5 sm:py-1 sm:text-xs',
                  preset === key
                    ? 'bg-[#1B4332] text-white'
                    : 'text-[#55615B] hover:bg-[#F3F1EA] hover:text-[#18201C]',
                )}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      <ViewerErrorBoundary
        errorTitle={t('viewer.errorTitle')}
        errorDesc={t('viewer.errorDesc')}
      >
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: initialCam, fov: 40, near: 0.1, far: 100 }}
        >
          <color attach="background" args={['#EEF2EE']} />
          <fog attach="fog" args={['#EEF2EE', 16, 36]} />

          <ambientLight intensity={0.62} />
          <hemisphereLight args={['#FFFFFF', '#B5A88F', 0.55]} />
          <directionalLight
            position={[7, 11, 6]}
            intensity={1.35}
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-camera-near={1}
            shadow-camera-far={30}
            shadow-camera-left={-6}
            shadow-camera-right={6}
            shadow-camera-top={6}
            shadow-camera-bottom={-6}
            shadow-bias={-0.0005}
          />
          <directionalLight position={[-5, 4, -4]} intensity={0.35} />

          <Suspense fallback={null}>
            <ProjectModelRenderer
              modelKey={project.modelKey}
              interiorMode={interiorMode}
              exploded={exploded}
            />
            <DimensionGuides3D
              lengthM={project.dimensions.lengthM}
              widthM={project.dimensions.widthM}
              heightM={project.dimensions.heightM}
              unit={unit}
              visible={showDimensions}
            />
          </Suspense>

          <CameraRig
            projectId={project.id}
            preset={preset}
            resetCount={resetCount}
            span={span}
            centerY={centerY}
            autoRotate={variant === 'hero'}
          />
        </Canvas>
      </ViewerErrorBoundary>

      {/* Responsive Bottom Controls */}
      <div className="pointer-events-none absolute inset-x-3 bottom-3 z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="hidden rounded-full border border-[#E5E0D5]/80 bg-white/85 px-3 py-1.5 text-[11px] text-[#55615B] backdrop-blur-sm xl:block">
          {t('viewer.hint')}
        </div>

        <div className="pointer-events-auto ml-auto flex flex-wrap items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#E5E0D5] bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#18201C] shadow-xs transition hover:bg-[#F3F1EA] sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs"
          >
            <RotateCcw className="h-3 w-3 text-[#1B4332] sm:h-3.5 sm:w-3.5" />
            {t('viewer.resetCamera')}
          </button>

          {variant === 'detail' && project.hasInteriorView && (
            <button
              type="button"
              onClick={() => setInteriorMode((v) => !v)}
              className={cn(
                'inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium shadow-xs transition sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs',
                interiorMode
                  ? 'border-[#1B4332] bg-[#1B4332] text-white'
                  : 'border-[#E5E0D5] bg-white/95 text-[#18201C] hover:bg-[#F3F1EA]',
              )}
            >
              {interiorMode ? (
                <EyeOff className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              ) : (
                <Eye className="h-3 w-3 text-[#1B4332] sm:h-3.5 sm:w-3.5" />
              )}
              {interiorMode ? t('viewer.viewExterior') : t('viewer.viewInterior')}
            </button>
          )}

          {variant === 'detail' && project.hasExplodedView && (
            <button
              type="button"
              onClick={() => setExploded((v) => !v)}
              className={cn(
                'inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium shadow-xs transition sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs',
                exploded
                  ? 'border-[#8B5E3C] bg-[#8B5E3C] text-white'
                  : 'border-[#E5E0D5] bg-white/95 text-[#18201C] hover:bg-[#F3F1EA]',
              )}
            >
              <Layers className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              {t('viewer.explodedView')}
            </button>
          )}

          {variant === 'detail' && (
            <button
              type="button"
              onClick={() => setShowDimensions((v) => !v)}
              className={cn(
                'inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium shadow-xs transition sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs',
                showDimensions
                  ? 'border-[#2D6A4F] bg-[#EAF2EE] text-[#1B4332]'
                  : 'border-[#E5E0D5] bg-white/95 text-[#18201C] hover:bg-[#F3F1EA]',
              )}
            >
              <Ruler className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              {t('viewer.dimensions')}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
