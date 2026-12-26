import { useLayoutEffect } from 'react'
import * as THREE from 'three'
import { Canvas, useThree } from '@react-three/fiber'
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  OrbitControls,
  PerspectiveCamera,
} from '@react-three/drei'

import type { FinishId, StudioVariant } from '@/lib/data'
import {
  AudioVideoModel,
  ComputerCordModel,
  PALETTES,
  WallCordModel,
} from './PowerCordModels'
import {
  HarnessModel,
  MulticoreCableModel,
  RibbonCableModel,
} from './HarnessAndCableModels'

type P3 = [number, number, number]
type HeroVariant = '3pin' | '2pin' | 'computer'

/* -------------------------------------------------------------------------- */
/*                                  Lighting                                  */
/* -------------------------------------------------------------------------- */

function SceneLights({ mode }: { mode: 'hero' | 'light' }) {
  const hero = mode === 'hero'
  return (
    <>
      <Environment resolution={256} frames={1}>
        <group>
          <Lightformer
            form="rect"
            intensity={hero ? 4.2 : 3.2}
            color="#ffffff"
            position={[0, 6, 4]}
            rotation={[Math.PI / 2.4, 0, 0]}
            scale={[11, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={hero ? 2.6 : 2.2}
            color="#ffe9d4"
            position={[-6, 2, 3]}
            rotation={[0, Math.PI / 2.2, 0]}
            scale={[7, 5, 1]}
          />
          <Lightformer
            form="rect"
            intensity={hero ? 2.8 : 1.9}
            color={hero ? '#9cebe5' : '#d8f3f1'}
            position={[6, 1, 2]}
            rotation={[0, -Math.PI / 2.2, 0]}
            scale={[6, 5, 1]}
          />
          <Lightformer
            form="rect"
            intensity={hero ? 1.8 : 1.2}
            color={hero ? '#5a4bd4' : '#f4e5d4'}
            position={[0, -4, 3]}
            rotation={[-Math.PI / 2.5, 0, 0]}
            scale={[9, 3, 1]}
          />
          <Lightformer
            form="ring"
            intensity={hero ? 3 : 1.5}
            color="#ffffff"
            position={[0, 1, 8]}
            scale={2.4}
          />
        </group>
      </Environment>

      <ambientLight intensity={hero ? 0.28 : 0.55} />
      <directionalLight
        position={hero ? [4.2, 6, 7.5] : [3.8, 5.5, 6.5]}
        intensity={hero ? 2.6 : 2.9}
      />
      <directionalLight
        position={[-5.5, 2.5, 4]}
        intensity={hero ? 1.15 : 1.4}
        color={hero ? '#86e5df' : '#ffe8d1'}
      />
      <pointLight
        position={[3.5, -1.5, 4]}
        intensity={hero ? 24 : 12}
        distance={12}
        color={hero ? '#2bd4c8' : '#ffe1c2'}
      />
      <pointLight
        position={[-3, 4, -3]}
        intensity={hero ? 16 : 8}
        distance={10}
        color={hero ? '#5a4bd4' : '#ffffff'}
      />
    </>
  )
}

/* -------------------------------------------------------------------------- */
/*                                Hero 3D scene                               */
/* -------------------------------------------------------------------------- */

function HeroStage() {
  return (
    <group>
      <mesh position={[0, -1.94, 0]}>
        <cylinderGeometry args={[3.0, 3.14, 0.12, 96]} />
        <meshStandardMaterial color="#0d1326" roughness={0.32} metalness={0.55} envMapIntensity={0.85} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.873, 0]}>
        <ringGeometry args={[2.42, 2.438, 128]} />
        <meshBasicMaterial color="#2bd4c8" transparent opacity={0.55} toneMapped={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.872, 0]}>
        <ringGeometry args={[2.74, 2.752, 128]} />
        <meshBasicMaterial color="#efc08f" transparent opacity={0.28} toneMapped={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.871, 0]}>
        <ringGeometry args={[1.18, 1.188, 128]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.1} toneMapped={false} />
      </mesh>
      {/* cardinal tick marks on the stage */}
      {Array.from({ length: 36 }).map((_, i) => {
        const a = (i / 36) * Math.PI * 2
        const major = i % 9 === 0
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 2.93, -1.87, Math.sin(a) * 2.93]}
            rotation={[-Math.PI / 2, 0, -a]}
          >
            <planeGeometry args={[major ? 0.24 : 0.11, 0.018]} />
            <meshBasicMaterial
              color={major ? '#efc08f' : '#7f8bb8'}
              transparent
              opacity={major ? 0.75 : 0.4}
              toneMapped={false}
            />
          </mesh>
        )
      })}
    </group>
  )
}

function HeroAssembly({ variant, finish }: { variant: HeroVariant; finish: FinishId }) {
  const palette = PALETTES[finish]
  if (variant === 'computer') {
    return (
      <group position={[0, 0.03, 0]}>
        <ComputerCordModel palette={palette} />
      </group>
    )
  }
  return (
    <group position={[0, 0.03, 0]}>
      <WallCordModel kind={variant} palette={palette} />
    </group>
  )
}

export function HeroCordScene({
  variant,
  finish,
  active = true,
}: {
  variant: HeroVariant
  finish: FinishId
  active?: boolean
}) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0.4, 0.45, 9.45], fov: 32, near: 0.1, far: 60 }}
      fallback={
        <div className="flex h-full w-full items-center justify-center text-sm text-white/60">
          3D preview needs WebGL. Explore the product range below.
        </div>
      }
    >
      <SceneLights mode="hero" />
      <Float speed={1.25} rotationIntensity={0.06} floatIntensity={0.22} floatingRange={[-0.02, 0.035]}>
        <HeroAssembly variant={variant} finish={finish} />
      </Float>
      <HeroStage />
      <ContactShadows
        position={[0, -1.877, 0.05]}
        opacity={0.86}
        scale={11}
        blur={2.4}
        far={4.4}
        resolution={512}
        color="#01030a"
        frames={1}
      />
      <OrbitControls
        makeDefault
        target={[-0.05, -0.7, 0.08]}
        enablePan={false}
        enableZoom={false}
        enableDamping
        dampingFactor={0.07}
        rotateSpeed={0.5}
        minPolarAngle={Math.PI / 2 - 0.3}
        maxPolarAngle={Math.PI / 2 + 0.22}
        minAzimuthAngle={-0.62}
        maxAzimuthAngle={0.66}
      />
    </Canvas>
  )
}

/* -------------------------------------------------------------------------- */
/*                              Product stills                                */
/* -------------------------------------------------------------------------- */

export function ProductStillModel({ variant }: { variant: StudioVariant }) {
  switch (variant) {
    case '3pin':
      return <WallCordModel kind="3pin" palette={PALETTES.ivory} />
    case '2pin':
      return <WallCordModel kind="2pin" palette={PALETTES.onyx} />
    case 'plastic':
      return <WallCordModel kind="2pin" palette={PALETTES.ivory} />
    case 'computer':
      return <ComputerCordModel palette={PALETTES.onyx} />
    case 'audio':
      return <AudioVideoModel palette={PALETTES.onyx} />
    case 'harness':
      return <HarnessModel layout="home" />
    case 'multicolor-harness':
      return <HarnessModel layout="multicolor" />
    case 'multicore':
      return <MulticoreCableModel palette={PALETTES.onyx} />
    case 'ribbon':
      return <RibbonCableModel />
    default:
      return null
  }
}

const STUDIO_CAMERA: Record<
  StudioVariant,
  { position: P3; target: P3; fov: number; floorY: number; offsetY: number }
> = {
  '3pin': { position: [0.16, 0.18, 7.85], target: [-0.02, -0.36, 0.04], fov: 28, floorY: -1.85, offsetY: 0.055 },
  '2pin': { position: [0.16, 0.18, 7.85], target: [-0.02, -0.36, 0.04], fov: 28, floorY: -1.85, offsetY: 0.055 },
  plastic: { position: [-0.14, 0.24, 7.95], target: [-0.02, -0.36, 0.04], fov: 28, floorY: -1.85, offsetY: 0.055 },
  computer: { position: [0.18, 0.2, 7.95], target: [0.0, -0.37, 0.1], fov: 28, floorY: -1.86, offsetY: 0.055 },
  audio: { position: [0.22, 0.16, 7.75], target: [-0.06, -0.24, 0.12], fov: 28, floorY: -1.78, offsetY: 0.05 },
  harness: { position: [0.16, 0.18, 7.2], target: [-0.02, -0.24, 0.18], fov: 28, floorY: -1.5, offsetY: 0.06 },
  'multicolor-harness': { position: [-0.12, 0.18, 7.55], target: [-0.02, -0.28, 0.2], fov: 28, floorY: -1.64, offsetY: 0.06 },
  multicore: { position: [0.2, 0.18, 7.75], target: [-0.08, -0.34, 0.32], fov: 29, floorY: -1.78, offsetY: 0.03 },
  ribbon: { position: [0.18, 0.16, 7.55], target: [0, -0.04, 0.14], fov: 28, floorY: -0.9, offsetY: 0.03 },
}

function FixedCamera({ position, target, fov }: { position: P3; target: P3; fov: number }) {
  const { camera } = useThree()
  useLayoutEffect(() => {
    camera.position.set(position[0], position[1], position[2])
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = fov
    }
    camera.lookAt(target[0], target[1], target[2])
    camera.updateProjectionMatrix()
  }, [camera, position, target, fov])
  return null
}

export function ProductStillScene({ variant }: { variant: StudioVariant }) {
  const cam = STUDIO_CAMERA[variant]
  return (
    <Canvas
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' }}
      camera={{ position: cam.position, fov: cam.fov, near: 0.1, far: 60 }}
      fallback={<div className="h-full w-full bg-[#f1ede5]" />}
    >
      <FixedCamera position={cam.position} target={cam.target} fov={cam.fov} />
      <SceneLights mode="light" />
      <group position={[0, cam.offsetY, 0]}>
        <ProductStillModel variant={variant} />
      </group>
      <ContactShadows
        position={[0, cam.floorY, 0.1]}
        opacity={0.42}
        scale={9.5}
        blur={2.2}
        far={4.2}
        resolution={512}
        color="#51483a"
        frames={1}
      />
    </Canvas>
  )
}

export function StudioCameraProbe() {
  return <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={30} />
}
