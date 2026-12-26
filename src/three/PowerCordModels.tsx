import { useMemo } from 'react'
import * as THREE from 'three'

import type { FinishId } from '@/lib/data'
import {
  extrudeShape,
  makeCoil,
  perpXY,
  roundedPolygonShape,
  roundedRectShape,
  tubeFromPoints,
  type P3,
} from './geometry'

export interface Palette {
  body: string
  face: string
  cable: string
  accent: string
  roughness: number
  clearcoat: number
}

export const PALETTES: Record<FinishId, Palette> = {
  onyx: {
    body: '#17181e',
    face: '#0d0e13',
    cable: '#131419',
    accent: '#22b3aa',
    roughness: 0.37,
    clearcoat: 0.55,
  },
  ivory: {
    body: '#eee7da',
    face: '#e2dacb',
    cable: '#ebe4d7',
    accent: '#0fa39b',
    roughness: 0.34,
    clearcoat: 0.6,
  },
  teal: {
    body: '#0c716c',
    face: '#085b57',
    cable: '#0b6863',
    accent: '#efc08f',
    roughness: 0.35,
    clearcoat: 0.6,
  },
}

export const CORE_COLORS = {
  red: '#d5483c',
  yellow: '#e4b63c',
  blue: '#2e73d2',
  green: '#2f9d66',
  white: '#eee9de',
  black: '#1a1c22',
  brown: '#85542f',
  orange: '#e3863d',
} as const

export function PlasticMat({
  color,
  roughness = 0.36,
  clearcoat = 0.55,
}: {
  color: string
  roughness?: number
  clearcoat?: number
}) {
  return (
    <meshPhysicalMaterial
      color={color}
      roughness={roughness}
      metalness={0.02}
      clearcoat={clearcoat}
      clearcoatRoughness={0.26}
      envMapIntensity={1.05}
    />
  )
}

export function SoftPlasticMat({ color, roughness = 0.48 }: { color: string; roughness?: number }) {
  return (
    <meshPhysicalMaterial
      color={color}
      roughness={roughness}
      metalness={0.01}
      clearcoat={0.28}
      clearcoatRoughness={0.38}
      envMapIntensity={0.85}
    />
  )
}

export function BrassMat() {
  return (
    <meshStandardMaterial
      color="#c9994b"
      metalness={1}
      roughness={0.21}
      envMapIntensity={1.45}
    />
  )
}

export function CopperMat() {
  return (
    <meshStandardMaterial
      color="#c87542"
      metalness={1}
      roughness={0.28}
      envMapIntensity={1.35}
    />
  )
}

export function SteelMat({ color = '#aeb4bd' }: { color?: string }) {
  return (
    <meshStandardMaterial
      color={color}
      metalness={0.95}
      roughness={0.26}
      envMapIntensity={1.35}
    />
  )
}

function localToWorldPoint(position: P3, rotation: P3, local: P3): P3 {
  const v = new THREE.Vector3(local[0], local[1], local[2])
    .applyEuler(new THREE.Euler(rotation[0], rotation[1], rotation[2], 'XYZ'))
    .add(new THREE.Vector3(position[0], position[1], position[2]))
  return [v.x, v.y, v.z]
}

/* -------------------------------------------------------------------------- */
/*                                   Pins                                     */
/* -------------------------------------------------------------------------- */

function Pin({
  x,
  y,
  z,
  radius,
  length,
}: {
  x: number
  y: number
  z: number
  radius: number
  length: number
}) {
  const tipCenter = 0.035 + radius + length / 2
  return (
    <group position={[x, y, z]}>
      <mesh position={[0, 0, 0.018]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[radius * 1.52, radius * 1.62, 0.075, 32]} />
        <BrassMat />
      </mesh>
      <mesh position={[0, 0, tipCenter]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <capsuleGeometry args={[radius, length, 8, 28]} />
        <BrassMat />
      </mesh>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/*                                Plug heads                                  */
/* -------------------------------------------------------------------------- */

export type WallPlugKind = '2pin' | '3pin'

export const PLUG_BODY_START_Z: Record<WallPlugKind, number> = {
  '2pin': -0.3,
  '3pin': -0.36,
}

function StrainRelief({ palette, zStart }: { palette: Palette; zStart: number }) {
  const radii = useMemo(() => [0.27, 0.248, 0.225, 0.203, 0.182, 0.162, 0.144, 0.128], [])
  return (
    <group>
      {radii.map((r, i) => (
        <mesh
          key={i}
          position={[0, 0, zStart - 0.02 - i * 0.0635]}
          rotation={[Math.PI / 2, 0, 0]}
          castShadow
          receiveShadow
        >
          <cylinderGeometry args={[r + 0.007, r - 0.004, 0.06, 32]} />
          <SoftPlasticMat color={palette.body} roughness={0.45} />
        </mesh>
      ))}
    </group>
  )
}

function PlugHead({
  kind = '3pin',
  palette,
  showStrainRelief = true,
}: {
  kind?: WallPlugKind
  palette: Palette
  showStrainRelief?: boolean
}) {
  const is3 = kind === '3pin'

  const geo = useMemo(() => {
    const bodyShape = is3
      ? roundedPolygonShape(
          [
            [0, 0.76],
            [-0.85, -0.14],
            [-0.73, -0.67],
            [0.73, -0.67],
            [0.85, -0.14],
          ],
          0.21,
        )
      : roundedRectShape(1.46, 0.84, 0.24)
    const faceShape = is3
      ? roundedPolygonShape(
          [
            [0, 0.585],
            [-0.655, -0.11],
            [-0.56, -0.51],
            [0.56, -0.51],
            [0.655, -0.11],
          ],
          0.17,
        )
      : roundedRectShape(1.15, 0.6, 0.18)
    const body = extrudeShape(bodyShape, is3 ? 0.5 : 0.4, is3 ? 0.11 : 0.09)
    const face = extrudeShape(faceShape, 0.03, 0.022)
    return { body, face }
  }, [is3])

  const faceFront = geo.body.halfDepth + 0.034
  const faceCenter = faceFront - geo.face.halfDepth
  const pinZ = faceFront - 0.014
  const accentY = is3 ? -0.455 : -0.215

  return (
    <group>
      {/* main moulded body */}
      <mesh geometry={geo.body.geometry} castShadow receiveShadow>
        <PlasticMat color={palette.body} roughness={palette.roughness} clearcoat={palette.clearcoat} />
      </mesh>

      {/* inset face plate */}
      <mesh geometry={geo.face.geometry} position={[0, 0, faceCenter]} castShadow receiveShadow>
        <PlasticMat color={palette.face} roughness={0.4} clearcoat={0.4} />
      </mesh>

      {/* brand accent pill */}
      <mesh position={[0, accentY, faceFront + 0.004]} castShadow>
        <boxGeometry args={[is3 ? 0.34 : 0.28, 0.052, 0.022]} />
        <meshStandardMaterial color={palette.accent} roughness={0.32} metalness={0.15} />
      </mesh>
      <mesh position={[0, accentY, faceFront + 0.015]} castShadow>
        <boxGeometry args={[is3 ? 0.15 : 0.12, 0.018, 0.01]} />
        <meshStandardMaterial color="#ffffff" roughness={0.3} transparent opacity={0.55} />
      </mesh>

      {/* subtle tactile ribs along the crown */}
      {[-0.22, 0, 0.22].map((yy) => (
        <mesh
          key={yy}
          position={[is3 ? (yy < 0 ? -0.62 : yy > 0 ? 0.62 : 0) : 0, is3 ? -0.46 : 0.295, faceFront + 0.003]}
          rotation={[0, 0, is3 ? (yy < 0 ? -0.95 : yy > 0 ? 0.95 : 0) : 0]}
          castShadow
        >
          <boxGeometry args={[is3 && yy !== 0 ? 0.2 : 0.26, 0.026, 0.016]} />
          <SoftPlasticMat color={palette.face} roughness={0.45} />
        </mesh>
      ))}

      {/* pins */}
      {is3 ? (
        <>
          <Pin x={0} y={0.38} z={pinZ} radius={0.126} length={0.4} />
          <Pin x={-0.365} y={-0.195} z={pinZ} radius={0.097} length={0.35} />
          <Pin x={0.365} y={-0.195} z={pinZ} radius={0.097} length={0.35} />
        </>
      ) : (
        <>
          <Pin x={-0.33} y={0} z={pinZ} radius={0.102} length={0.36} />
          <Pin x={0.33} y={0} z={pinZ} radius={0.102} length={0.36} />
        </>
      )}

      {showStrainRelief && <StrainRelief palette={palette} zStart={-geo.body.halfDepth + 0.015} />}
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/*                              Stripped cores                                */
/* -------------------------------------------------------------------------- */

function CoreEnds({
  start,
  dir,
  z,
  colors,
  spread = 0.108,
}: {
  start: [number, number]
  dir: [number, number]
  z: number
  colors: string[]
  spread?: number
}) {
  const len = Math.hypot(dir[0], dir[1]) || 1
  const d: [number, number] = [dir[0] / len, dir[1] / len]
  const p = perpXY(d)

  const parts = useMemo(() => {
    return colors.map((color, i) => {
      const o = i - (colors.length - 1) / 2
      const ox = p[0] * o * spread
      const oy = p[1] * o * spread
      const corePts: P3[] = [
        [start[0] - d[0] * 0.12 + ox * 0.35, start[1] - d[1] * 0.12 + oy * 0.35, z],
        [start[0] + d[0] * 0.1 + ox * 0.8, start[1] + d[1] * 0.1 + oy * 0.8, z + 0.015],
        [start[0] + d[0] * 0.28 + ox * 1.1, start[1] + d[1] * 0.28 + oy * 1.1, z + 0.026],
        [start[0] + d[0] * 0.42 + ox * 1.32, start[1] + d[1] * 0.42 + oy * 1.32, z + 0.032],
      ]
      const tipStart: P3 = [
        start[0] + d[0] * 0.38 + ox * 1.27,
        start[1] + d[1] * 0.38 + oy * 1.27,
        z + 0.03,
      ]
      const tipEnd: P3 = [
        tipStart[0] + d[0] * 0.2 + ox * 0.1,
        tipStart[1] + d[1] * 0.2 + oy * 0.1,
        z + 0.034,
      ]
      return {
        color,
        core: tubeFromPoints(corePts, 0.036, 30, 10).geometry,
        tip: tubeFromPoints([tipStart, tipEnd], 0.024, 8, 8).geometry,
      }
    })
  }, [colors, d, p, spread, start, z])

  return (
    <group>
      {parts.map((part, i) => (
        <group key={i}>
          <mesh geometry={part.core} castShadow receiveShadow>
            <SoftPlasticMat color={part.color} roughness={0.4} />
          </mesh>
          <mesh geometry={part.tip} castShadow>
            <CopperMat />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/*                               Wall cord still                              */
/* -------------------------------------------------------------------------- */

function CableTube({
  points,
  color,
  radius = 0.086,
  roughness = 0.42,
}: {
  points: P3[]
  color: string
  radius?: number
  roughness?: number
}) {
  const geometry = useMemo(
    () => tubeFromPoints(points, radius, 240, 16).geometry,
    [points, radius],
  )
  return (
    <mesh geometry={geometry} castShadow receiveShadow>
      <SoftPlasticMat color={color} roughness={roughness} />
    </mesh>
  )
}

export function WallCordModel({
  kind = '3pin',
  palette,
  plugged = true,
}: {
  kind?: WallPlugKind
  palette: Palette
  plugged?: boolean
}) {
  const is3 = kind === '3pin'
  const plugPos: P3 = [1.08, 0.62, 0.38]
  const plugRot: P3 = [0.06, 0.82, 0.1]
  const bodyStartZ = PLUG_BODY_START_Z[kind]
  const start = localToWorldPoint(plugPos, plugRot, [0, 0, bodyStartZ - 0.445])

  const coil = useMemo(() => {
    const center: [number, number] = [start[0] - 0.82, start[1] - 1.12]
    const base = makeCoil({
      start,
      center,
      turns: 1.46,
      endRadius: 0.56,
      zLift: 0.16,
      waviness: 0.035,
    })
    const [ex, ey, ez] = base.end
    const [tx, ty, tz] = base.tangent
    const tail: P3[] = [
      [ex + tx * 0.35, ey + ty * 0.35, ez + 0.015 + tz * 0.2],
      [ex + 0.74, ey - 0.57, ez + 0.07],
      [ex + 1.32, ey - 0.69, ez + 0.09],
      [ex + 1.86, ey - 0.5, ez + 0.085],
      [ex + 2.08, ey - 0.62, ez + 0.085],
    ]
    const points = [...base.points, ...tail]
    const endPoint = points[points.length - 1]
    const prevPoint = points[points.length - 2]
    const dir: [number, number] = [endPoint[0] - prevPoint[0], endPoint[1] - prevPoint[1]]
    return { points, endPoint, dir }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, palette])

  const coreColors = is3
    ? [CORE_COLORS.red, CORE_COLORS.yellow, CORE_COLORS.blue]
    : [CORE_COLORS.red, CORE_COLORS.blue]

  return (
    <group>
      {plugged && (
        <group position={plugPos} rotation={plugRot}>
          <PlugHead kind={kind} palette={palette} />
        </group>
      )}
      <CableTube
        points={coil.points}
        color={palette.cable}
        roughness={palette.roughness + 0.06}
      />
      <CoreEnds
        start={[coil.endPoint[0], coil.endPoint[1]]}
        dir={coil.dir}
        z={coil.endPoint[2]}
        colors={coreColors}
        spread={is3 ? 0.11 : 0.13}
      />
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/*                            IEC connector + PC cord                          */
/* -------------------------------------------------------------------------- */

function IecConnector({ palette }: { palette: Palette }) {
  const geo = useMemo(() => {
    const bodyShape = roundedRectShape(0.92, 1.14, 0.2)
    const faceShape = roundedRectShape(0.7, 0.88, 0.15)
    return {
      body: extrudeShape(bodyShape, 0.5, 0.085),
      face: extrudeShape(faceShape, 0.035, 0.018),
    }
  }, [])

  const faceFront = geo.body.halfDepth + 0.026
  const faceCenter = faceFront - geo.face.halfDepth

  const slots: [number, number][] = [
    [-0.155, 0.175],
    [0.155, 0.175],
    [0, -0.215],
  ]

  return (
    <group>
      <mesh geometry={geo.body.geometry} castShadow receiveShadow>
        <PlasticMat color={palette.body} roughness={palette.roughness} clearcoat={palette.clearcoat} />
      </mesh>
      <mesh geometry={geo.face.geometry} position={[0, 0, faceCenter]} castShadow receiveShadow>
        <PlasticMat color="#0c0d12" roughness={0.46} clearcoat={0.35} />
      </mesh>

      {slots.map(([x, y], i) => (
        <group key={i} position={[x, y, faceFront + 0.006]}>
          <mesh>
            <boxGeometry args={[0.084, 0.212, 0.03]} />
            <meshStandardMaterial color="#020304" roughness={0.6} />
          </mesh>
          <mesh position={[-0.032, 0, 0.012]}>
            <boxGeometry args={[0.012, 0.12, 0.014]} />
            <BrassMat />
          </mesh>
          <mesh position={[0.032, 0, 0.012]}>
            <boxGeometry args={[0.012, 0.12, 0.014]} />
            <BrassMat />
          </mesh>
        </group>
      ))}

      {/* embossed keyway + accent */}
      <mesh position={[0, 0.365, faceFront + 0.004]}>
        <boxGeometry args={[0.22, 0.04, 0.012]} />
        <SoftPlasticMat color="#262932" roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.39, faceFront + 0.004]}>
        <boxGeometry args={[0.16, 0.034, 0.012]} />
        <meshStandardMaterial color={palette.accent} roughness={0.35} metalness={0.1} />
      </mesh>

      {/* side grip ridges */}
      {[-0.33, 0.33].map((x) =>
        [-0.2, 0, 0.2].map((y) => (
          <mesh key={`${x}-${y}`} position={[x, y, 0]} castShadow>
            <boxGeometry args={[0.14, 0.065, 0.36]} />
            <SoftPlasticMat color={palette.body} roughness={0.48} />
          </mesh>
        )),
      )}

      <StrainRelief palette={palette} zStart={-geo.body.halfDepth + 0.015} />
    </group>
  )
}

export function ComputerCordModel({ palette }: { palette: Palette }) {
  const plugPos: P3 = [1.02, 0.62, 0.34]
  const plugRot: P3 = [0.06, 0.82, 0.1]
  const start = localToWorldPoint(plugPos, plugRot, [0, 0, -0.36 - 0.445])

  const coil = useMemo(() => {
    const center: [number, number] = [start[0] - 0.82, start[1] - 1.12]
    const base = makeCoil({
      start,
      center,
      turns: 1.46,
      endRadius: 0.56,
      zLift: 0.16,
      waviness: 0.035,
    })
    const [ex, ey, ez] = base.end
    const [tx, ty, tz] = base.tangent
    const tail: P3[] = [
      [ex + tx * 0.35, ey + ty * 0.35, ez + 0.015 + tz * 0.2],
      [ex + 0.9, ey - 0.4, ez + 0.05],
      [-0.05, -1.34, ez + 0.09],
      [0.56, -1.06, ez + 0.12],
      [0.95, -0.95, ez + 0.14],
    ]
    return [...base.points, ...tail]
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [palette])

  return (
    <group>
      <group position={plugPos} rotation={plugRot}>
        <PlugHead kind="3pin" palette={palette} />
      </group>
      <CableTube points={coil} color={palette.cable} roughness={palette.roughness + 0.06} />
      <group position={[1.12, -0.97, 0.46]} rotation={[0.12, 0.32, -0.28]}>
        <IecConnector palette={palette} />
      </group>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/*                              Audio / video                                 */
/* -------------------------------------------------------------------------- */

function RcaPlug({
  color,
  position,
  rotation,
  palette,
}: {
  color: string
  position: P3
  rotation: P3
  palette: Palette
}) {
  const ribs = useMemo(() => [-0.54, -0.43, -0.32, -0.21, -0.1, 0.01], [])
  return (
    <group position={position} rotation={rotation}>
      {/* grip */}
      <mesh position={[0, 0, -0.2]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.168, 0.188, 0.74, 32]} />
        <SoftPlasticMat color={palette.body} roughness={0.42} />
      </mesh>
      {ribs.map((z) => (
        <mesh key={z} position={[0, 0, z]} castShadow>
          <torusGeometry args={[0.18, 0.021, 12, 36]} />
          <SoftPlasticMat color={palette.body} roughness={0.44} />
        </mesh>
      ))}
      {/* colour identification ring */}
      <mesh position={[0, 0, 0.145]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.197, 0.197, 0.11, 36]} />
        <SoftPlasticMat color={color} roughness={0.36} />
      </mesh>
      {/* metal collar */}
      <mesh position={[0, 0, 0.245]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.118, 0.135, 0.11, 32]} />
        <BrassMat />
      </mesh>
      {/* outer contact petals */}
      <mesh position={[0, 0, 0.315]} castShadow>
        <torusGeometry args={[0.122, 0.024, 12, 36]} />
        <BrassMat />
      </mesh>
      {/* centre pin */}
      <mesh position={[0, 0, 0.405]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.035, 0.04, 0.27, 20]} />
        <BrassMat />
      </mesh>
      <mesh position={[0, 0, 0.535]}>
        <sphereGeometry args={[0.036, 20, 20]} />
        <BrassMat />
      </mesh>
      {/* strain relief */}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[0, 0, -0.63 - i * 0.07]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.16 - i * 0.018, 0.15 - i * 0.018, 0.062, 26]} />
          <SoftPlasticMat color={palette.body} roughness={0.46} />
        </mesh>
      ))}
    </group>
  )
}

export function AudioVideoModel({ palette }: { palette: Palette }) {
  const plugs = useMemo(
    () => [
      {
        color: CORE_COLORS.red,
        position: [0.84, 0.9, 0.16] as P3,
        rotation: [0.12, 0.76, -0.12] as P3,
      },
      {
        color: CORE_COLORS.white,
        position: [0.98, 0.43, 0.2] as P3,
        rotation: [0.1, 0.84, -0.25] as P3,
      },
      {
        color: CORE_COLORS.yellow,
        position: [0.94, -0.04, 0.24] as P3,
        rotation: [0.08, 0.9, -0.37] as P3,
      },
    ],
    [],
  )

  const cables = useMemo(() => {
    const sets: { color: string; points: P3[]; endDir: [number, number] }[] = [
      {
        color: CORE_COLORS.red,
        points: [
          [0.4, 0.99, -0.38],
          [-0.35, 1.02, -0.28],
          [-1.15, 0.68, -0.05],
          [-1.56, -0.08, 0.14],
          [-1.16, -0.98, 0.26],
          [-0.3, -1.36, 0.34],
          [0.42, -0.95, 0.28],
          [0.33, -0.08, 0.14],
          [-0.32, -0.26, 0.05],
          [-1.0, -0.82, 0.14],
          [-1.1, -1.36, 0.22],
        ],
        endDir: [-0.45, -0.9],
      },
      {
        color: CORE_COLORS.white,
        points: [
          [0.52, 0.55, -0.34],
          [-0.2, 0.56, -0.2],
          [-1.05, 0.16, 0.02],
          [-1.38, -0.52, 0.2],
          [-0.82, -1.28, 0.32],
          [0.08, -1.12, 0.33],
          [0.22, -0.38, 0.2],
          [-0.48, -0.45, 0.08],
          [-0.72, -0.88, 0.14],
        ],
        endDir: [-0.62, -0.78],
      },
      {
        color: CORE_COLORS.yellow,
        points: [
          [0.6, 0.1, -0.3],
          [-0.05, 0.05, -0.12],
          [-0.82, -0.32, 0.08],
          [-1.05, -0.9, 0.22],
          [-0.5, -1.45, 0.31],
          [0.15, -1.4, 0.33],
        ],
        endDir: [0.3, -0.95],
      },
    ]
    return sets.map((s) => ({
      ...s,
      geo: tubeFromPoints(s.points, 0.068, 200, 14).geometry,
      end: s.points[s.points.length - 1],
    }))
  }, [])

  return (
    <group>
      {cables.map((c) => (
        <group key={c.color}>
          <mesh geometry={c.geo} castShadow receiveShadow>
            <SoftPlasticMat color={palette.cable} roughness={0.4} />
          </mesh>
          <CoreEnds
            start={[c.end[0], c.end[1]]}
            dir={c.endDir}
            z={c.end[2]}
            colors={[c.color]}
            spread={0}
          />
        </group>
      ))}
      {plugs.map((p) => (
        <RcaPlug
          key={p.color}
          color={p.color}
          position={p.position}
          rotation={p.rotation}
          palette={palette}
        />
      ))}
    </group>
  )
}

// Extra helper used by some layouts to keep wiring crisp at small sizes.
export function tinyTube(points: P3[], radius: number, color: string) {
  const geometry = tubeFromPoints(points, radius, 24, 8).geometry
  return (
    <mesh geometry={geometry} castShadow>
      <SoftPlasticMat color={color} roughness={0.42} />
    </mesh>
  )
}

// Re-export for convenience in sibling model files.
export { PlugHead, StrainRelief, CableTube, RcaPlug }
export type { P3 }
export const _THREE = THREE
