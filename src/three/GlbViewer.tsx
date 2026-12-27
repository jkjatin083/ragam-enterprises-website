import { Suspense, useCallback, useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
  useGLTF,
  useProgress,
} from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'

export type ViewPreset = 'iso' | 'front' | 'top'

export interface GlbViewerProps {
  url: string
  /** Hex colourway applied to non-metal materials, or null for original finish. */
  finish: string | null
  autoRotate: boolean
  wireframe: boolean
  /** 0–1 exploded-view amount. */
  explode: number
  showHotspots: boolean
  view: { preset: ViewPreset; nonce: number }
  selectedPart: string | null
  onPartSelect: (name: string | null) => void
}

const TARGET_SIZE = 2.4
const METAL_RE =
  /nickel|gold|tin|metal|copper|contact|(^|[_\s])pins?([_\s]|$)|screw|terminal|chrome|steel|alumini/i

/** Camera presets around a model's vertical centre (`frameY`). */
function viewPreset(preset: ViewPreset, frameY: number) {
  switch (preset) {
    case 'front':
      return { pos: [0, frameY + 0.35, 5.6] as [number, number, number], target: [0, frameY, 0] as [number, number, number] }
    case 'top':
      return { pos: [0.01, frameY + 4.9, 1.15] as [number, number, number], target: [0, frameY * 0.4, 0] as [number, number, number] }
    case 'iso':
      return { pos: [3.1, frameY + 1.55, 4.05] as [number, number, number], target: [0, frameY, 0] as [number, number, number] }
  }
}

interface HotspotPoint {
  name: string
  pos: THREE.Vector3
  dir: THREE.Vector3
}

function prettify(name: string) {
  return name
    .replace(/_/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/^./, (c) => c.toUpperCase())
}

interface PreparedPart {
  mesh: THREE.Mesh
  name: string
  basePosition: THREE.Vector3
  centroid: THREE.Vector3
  dir: THREE.Vector3
  volume: number
}

interface PreparedModel {
  root: THREE.Group
  parts: PreparedPart[]
  materials: {
    mat: THREE.MeshStandardMaterial
    origColor: THREE.Color
    tintable: boolean
  }[]
  scale: number
  offset: THREE.Vector3
  maxDim: number
  /** Normalized model height — used to frame the camera per model. */
  sizeY: number
  hotspots: HotspotPoint[]
}

function materialList(mesh: THREE.Mesh): THREE.MeshStandardMaterial[] {
  const m = mesh.material
  return (Array.isArray(m) ? m : [m]).filter(
    (x): x is THREE.MeshStandardMaterial => x instanceof THREE.MeshStandardMaterial,
  )
}

function prepareModel(scene: THREE.Object3D): PreparedModel {
  const root = scene.clone(true) as THREE.Group
  root.traverse((o) => {
    const mesh = o as THREE.Mesh
    if (!mesh.isMesh) return
    mesh.castShadow = true
    mesh.receiveShadow = true
    const cloneMat = (m: THREE.Material) => m.clone()
    mesh.material = Array.isArray(mesh.material)
      ? mesh.material.map(cloneMat)
      : cloneMat(mesh.material)
  })
  root.updateMatrixWorld(true)

  const box = new THREE.Box3().setFromObject(root)
  const size = box.getSize(new THREE.Vector3())
  const center = box.getCenter(new THREE.Vector3())
  const maxDim = Math.max(size.x, size.y, size.z) || 1
  const scale = TARGET_SIZE / maxDim
  const offset = new THREE.Vector3(-center.x * scale, -box.min.y * scale, -center.z * scale)

  const parts: PreparedPart[] = []
  const matMap = new Map<THREE.MeshStandardMaterial, PreparedModel['materials'][number]>()
  root.traverse((o) => {
    const mesh = o as THREE.Mesh
    if (!mesh.isMesh) return
    mesh.geometry.computeBoundingBox()
    const bb = mesh.geometry.boundingBox
    if (!bb) return
    const bbSize = bb.getSize(new THREE.Vector3())
    const centroid = bb.getCenter(new THREE.Vector3()).applyMatrix4(mesh.matrixWorld)
    const dir = centroid.clone().sub(center)
    if (dir.length() < 1e-4) dir.set(0, 1, 0)
    dir.normalize()
    parts.push({
      mesh,
      name: mesh.name || 'Part',
      basePosition: mesh.position.clone(),
      centroid,
      dir,
      volume: Math.max(bbSize.x * bbSize.y * bbSize.z, 1e-9),
    })
    for (const mat of materialList(mesh)) {
      if (!matMap.has(mat)) {
        matMap.set(mat, {
          mat,
          origColor: mat.color.clone(),
          tintable: !METAL_RE.test(mat.name || ''),
        })
      }
    }
  })

  // Hotspots: up to 5 largest unique-named parts, in normalized space.
  const byVolume = [...parts].sort((a, b) => b.volume - a.volume)
  const seen = new Set<string>()
  const hotspots: PreparedModel['hotspots'] = []
  for (const part of byVolume) {
    if (hotspots.length >= 5) break
    if (seen.has(part.name)) continue
    seen.add(part.name)
    const pos = part.centroid
      .clone()
      .sub(center)
      .multiplyScalar(scale)
      .add(new THREE.Vector3(0, -box.min.y * scale + 0.12, 0))
    hotspots.push({ name: part.name, pos, dir: part.dir.clone() })
  }

  return { root, parts, materials: [...matMap.values()], scale, offset, maxDim, sizeY: size.y * scale, hotspots }
}

function GlbModel({
  url,
  finish,
  wireframe,
  explode,
  selectedPart,
  onPartSelect,
  onPrepared,
}: Omit<GlbViewerProps, 'autoRotate' | 'view' | 'showHotspots'> & {
  onPrepared: (hotspots: HotspotPoint[], sizeY: number) => void
}) {
  // Models ship meshopt-compressed (EXT_meshopt_compression) — decoder on, Draco off.
  const { scene } = useGLTF(url, false, true)
  const prepared = useMemo(() => prepareModel(scene), [scene])

  // Report hotspot anchors + normalized height to the DOM overlay / camera rig.
  useEffect(() => {
    onPrepared(prepared.hotspots, prepared.sizeY)
  }, [prepared, onPrepared])

  // Colourway finish
  useEffect(() => {
    for (const { mat, origColor, tintable } of prepared.materials) {
      if (!tintable) continue
      if (finish) mat.color.set(finish)
      else mat.color.copy(origColor)
    }
  }, [prepared, finish])

  // Wireframe (mutating three.js materials in an effect is intentional)
  useEffect(() => {
    // oxlint-disable-next-line react/immutability
    for (const { mat } of prepared.materials) mat.wireframe = wireframe
  }, [prepared, wireframe])

  // Exploded view
  useEffect(() => {
    const amount = explode * prepared.maxDim * 0.14
    for (const part of prepared.parts) {
      part.mesh.position.copy(part.basePosition).addScaledVector(part.dir, amount)
    }
  }, [prepared, explode])

  // Part highlight
  useEffect(() => {
    for (const { mat } of prepared.materials) {
      mat.emissive.set('#000000')
      // oxlint-disable-next-line react/immutability
      mat.emissiveIntensity = 1
    }
    if (!selectedPart) return
    for (const part of prepared.parts) {
      if (part.name !== selectedPart) continue
      for (const mat of materialList(part.mesh)) {
        mat.emissive.set('#1668ff')
        mat.emissiveIntensity = 0.45
      }
    }
  }, [prepared, selectedPart])

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    if (e.delta > 6) return // was an orbit drag, not a pick
    e.stopPropagation()
    let node: THREE.Object3D | null = e.object
    while (node && !node.name) node = node.parent
    onPartSelect(node ? node.name : null)
  }

  return (
    <group position={prepared.offset} scale={prepared.scale}>
      <primitive object={prepared.root} dispose={null} onClick={handleClick} />
    </group>
  )
}

/**
 * Projects hotspot anchors to screen space and positions the DOM markers.
 * Plain DOM overlay (no drei Html) keeps one React root — no unmount races
 * when models switch.
 */
function HotspotProjector({
  hotspots,
  explode,
  elsRef,
}: {
  hotspots: HotspotPoint[]
  explode: number
  elsRef: RefObject<(HTMLButtonElement | null)[]>
}) {
  const tmp = useMemo(() => new THREE.Vector3(), [])
  useFrame(({ camera, size }) => {
    const lift = explode * TARGET_SIZE * 0.14
    hotspots.forEach((hotspot, i) => {
      const el = elsRef.current[i]
      if (!el) return
      tmp.copy(hotspot.pos).addScaledVector(hotspot.dir, lift).project(camera)
      const behind = tmp.z > 1
      const x = (tmp.x * 0.5 + 0.5) * size.width
      const y = (-tmp.y * 0.5 + 0.5) * size.height
      el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
      el.style.opacity = behind ? '0' : '1'
      el.style.pointerEvents = behind ? 'none' : 'auto'
    })
  })
  return null
}

function CameraRig({ view, frameY }: { view: GlbViewerProps['view']; frameY: number }) {
  const camera = useThree((s) => s.camera)
  const controls = useThree((s) => s.controls) as OrbitControlsImpl | null

  useEffect(() => {
    const preset = viewPreset(view.preset, frameY)
    camera.position.set(preset.pos[0], preset.pos[1], preset.pos[2])
    if (controls) {
      controls.target.set(preset.target[0], preset.target[1], preset.target[2])
      controls.update()
    }
  }, [view.nonce, view.preset, frameY, camera, controls])

  return null
}

function LoaderOverlay() {
  const { active, progress } = useProgress()
  if (!active) return null
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 flex justify-center">
      <div className="flex items-center gap-3 rounded-full border border-white/15 bg-[#050915]/70 px-4 py-2 text-xs font-semibold text-white/85 backdrop-blur">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2bd4c8] opacity-75" />
          <span className="relative inline-flex size-2 rounded-full bg-[#2bd4c8]" />
        </span>
        Loading 3D model… {Math.round(progress)}%
      </div>
    </div>
  )
}

/** Warm the GLB cache for a model URL (called when the section nears view). */
export function preloadGlb(url: string) {
  useGLTF.preload(url, false, true)
}

export default function GlbViewer(props: GlbViewerProps) {
  const downPos = useRef<{ x: number; y: number } | null>(null)
  const [hotspots, setHotspots] = useState<HotspotPoint[]>([])
  const [frameY, setFrameY] = useState(0.55)
  const elsRef = useRef<(HTMLButtonElement | null)[]>([])

  const handlePrepared = useCallback((points: HotspotPoint[], sizeY: number) => {
    setHotspots(points)
    setFrameY(THREE.MathUtils.clamp(sizeY * 0.45, 0.18, 1.1))
  }, [])

  // Clear stale markers immediately when the model changes.
  useEffect(() => {
    setHotspots([])
    elsRef.current = []
  }, [props.url])

  const initial = viewPreset('iso', 0.55)

  return (
    <div
      className="relative h-full w-full"
      onPointerDown={(e) => {
        downPos.current = { x: e.clientX, y: e.clientY }
      }}
    >
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        camera={{ position: initial.pos, fov: 38, near: 0.1, far: 100 }}
        onPointerMissed={(e) => {
          // Ignore clicks on HTML overlays (hotspot markers, loader pill) —
          // only a genuine missed click on the canvas itself clears the pick.
          if ((e.target as HTMLElement | null)?.tagName !== 'CANVAS') return
          const d = downPos.current
          if (!d) return
          const dist = Math.hypot(e.clientX - d.x, e.clientY - d.y)
          if (dist < 6) props.onPartSelect(null)
        }}
        fallback={
          <div className="flex h-full w-full items-center justify-center bg-[#0b1020] text-sm text-white/70">
            3D preview needs WebGL — try a modern browser.
          </div>
        }
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[4, 6, 5]} intensity={2.2} />
        <directionalLight position={[-5, 3, 4]} intensity={0.9} color="#9be8ff" />
        <Environment resolution={256} frames={1}>
          <group>
            <Lightformer form="rect" intensity={3.4} color="#ffffff" position={[0, 6, 4]} rotation={[Math.PI / 2.4, 0, 0]} scale={[11, 4, 1]} />
            <Lightformer form="rect" intensity={2.2} color="#ffe9d4" position={[-6, 2, 3]} rotation={[0, Math.PI / 2.2, 0]} scale={[7, 5, 1]} />
            <Lightformer form="rect" intensity={2.4} color="#9cebe5" position={[6, 1, 2]} rotation={[0, -Math.PI / 2.2, 0]} scale={[6, 5, 1]} />
            <Lightformer form="ring" intensity={2.6} color="#ffffff" position={[0, 1, 8]} scale={2.4} />
          </group>
        </Environment>

        <Suspense fallback={null}>
          <GlbModel {...props} onPrepared={handlePrepared} />
        </Suspense>

        {props.showHotspots && hotspots.length > 0 && (
          <HotspotProjector hotspots={hotspots} explode={props.explode} elsRef={elsRef} />
        )}

        <ContactShadows
          position={[0, 0.002, 0]}
          opacity={0.88}
          scale={8}
          blur={2.4}
          far={3}
          resolution={512}
          color="#01030a"
        />
        <OrbitControls
          makeDefault
          autoRotate={props.autoRotate}
          autoRotateSpeed={1.4}
          enablePan={false}
          enableDamping
          dampingFactor={0.08}
          rotateSpeed={0.75}
          minDistance={2.4}
          maxDistance={10}
          maxPolarAngle={Math.PI * 0.52}
        />
        <CameraRig view={props.view} frameY={frameY} />
      </Canvas>

      {props.showHotspots &&
        hotspots.map((hotspot, i) => (
          <button
            key={`${hotspot.name}-${i}`}
            ref={(el) => {
              elsRef.current[i] = el
            }}
            type="button"
            aria-label={`Inspect part: ${prettify(hotspot.name)}`}
            onClick={() => props.onPartSelect(hotspot.name)}
            className={`absolute top-0 left-0 z-10 flex size-6 items-center justify-center rounded-full text-[0.65rem] font-bold shadow-lg ring-1 transition-colors will-change-transform ${
              props.selectedPart === hotspot.name
                ? 'bg-white text-[#1668ff] ring-white'
                : 'bg-[#1668ff] text-white ring-white/50 hover:bg-[#0fa3c9]'
            }`}
          >
            {i + 1}
          </button>
        ))}

      <LoaderOverlay />
    </div>
  )
}
