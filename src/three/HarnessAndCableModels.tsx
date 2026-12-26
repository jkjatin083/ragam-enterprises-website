import { useMemo } from 'react'
import * as THREE from 'three'
import { RoundedBox } from '@react-three/drei'

import type { P3 } from './geometry'
import { normalize3, perpXY, tubeFromPoints } from './geometry'
import {
  BrassMat,
  CORE_COLORS,
  PlasticMat,
  SoftPlasticMat,
  SteelMat,
  type Palette,
} from './PowerCordModels'

type Placement = { position: P3; rotation: P3 }

function localToWorld(placement: Placement, local: P3): P3 {
  const m = new THREE.Matrix4().compose(
    new THREE.Vector3(...placement.position),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(...placement.rotation, 'XYZ')),
    new THREE.Vector3(1, 1, 1),
  )
  const v = new THREE.Vector3(...local).applyMatrix4(m)
  return [v.x, v.y, v.z]
}

function quaternionFromY(dir: P3) {
  const q = new THREE.Quaternion()
  const d = normalize3(dir)
  q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(d[0], d[1], d[2]))
  return q
}

/* -------------------------------------------------------------------------- */
/*                              Connector blocks                              */
/* -------------------------------------------------------------------------- */

function ConnectorBlock({
  placement,
  slots = 4,
  bodyColor = '#edeae3',
  plateColor = '#dcd7cd',
  accent,
  scale = 1,
}: {
  placement: Placement
  slots?: number
  bodyColor?: string
  plateColor?: string
  accent?: string
  scale?: number
}) {
  const cols = Math.ceil(slots / 2)
  const width = Math.max(0.56, cols * 0.185 + 0.26)
  const height = 0.92
  const holes: { x: number; y: number }[] = []
  const offsetX = cols % 2 === 0 ? 0.5 : 0
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < 2; r++) {
      holes.push({
        x: (c - (cols - 1) / 2) * 0.185,
        y: (r === 0 ? -0.135 : 0.135) + (offsetX ? 0 : 0),
      })
    }
  }

  return (
    <group position={placement.position} rotation={placement.rotation} scale={scale}>
      <RoundedBox args={[width, height, 0.36]} radius={0.075} smoothness={4} castShadow receiveShadow>
        <SoftPlasticMat color={bodyColor} roughness={0.33} />
      </RoundedBox>
      <RoundedBox
        args={[width * 0.76, height * 0.72, 0.065]}
        radius={0.05}
        smoothness={4}
        position={[0, 0, 0.185]}
        castShadow
        receiveShadow
      >
        <SoftPlasticMat color={plateColor} roughness={0.4} />
      </RoundedBox>

      {holes.map((h, i) => (
        <group key={i} position={[h.x, h.y, 0.224]}>
          <RoundedBox args={[0.078, 0.098, 0.03]} radius={0.022} smoothness={3}>
            <meshStandardMaterial color="#171a21" roughness={0.55} />
          </RoundedBox>
          <mesh position={[0, 0, 0.016]}>
            <boxGeometry args={[0.03, 0.046, 0.012]} />
            <SteelMat color="#b9bec6" />
          </mesh>
        </group>
      ))}

      {/* polarising key */}
      {accent && (
        <mesh position={[width * 0.28, height * 0.28, 0.22]}>
          <boxGeometry args={[0.07, 0.07, 0.025]} />
          <meshStandardMaterial color={accent} roughness={0.4} />
        </mesh>
      )}

      {/* locking latch */}
      <RoundedBox
        args={[0.28, 0.125, 0.17]}
        radius={0.045}
        smoothness={4}
        position={[0, height / 2 + 0.035, -0.02]}
        castShadow
      >
        <SoftPlasticMat color={bodyColor} roughness={0.36} />
      </RoundedBox>
      <mesh position={[0, height / 2 + 0.098, -0.02]} castShadow>
        <boxGeometry args={[0.16, 0.03, 0.13]} />
        <SoftPlasticMat color={plateColor} roughness={0.42} />
      </mesh>

      {/* side rails */}
      {[-1, 1].map((s) => (
        <RoundedBox
          key={s}
          args={[0.06, 0.52, 0.2]}
          radius={0.03}
          smoothness={3}
          position={[s * (width / 2 + 0.005), -0.04, 0]}
          castShadow
        >
          <SoftPlasticMat color={plateColor} roughness={0.42} />
        </RoundedBox>
      ))}

      {/* rear strain-relief boot */}
      {[0, 1, 2].map((i) => (
        <RoundedBox
          key={i}
          args={[width * (0.56 - i * 0.05), height * (0.48 - i * 0.04), 0.075]}
          radius={0.05}
          smoothness={4}
          position={[0, 0, -0.21 - i * 0.07]}
          castShadow
        >
          <SoftPlasticMat color={bodyColor} roughness={0.45} />
        </RoundedBox>
      ))}
    </group>
  )
}

function RingTerminal({
  position,
  rotation = [0.08, 0, 0.1],
  wireColor,
}: {
  position: P3
  rotation?: P3
  wireColor: string
}) {
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow>
        <torusGeometry args={[0.092, 0.031, 14, 40]} />
        <BrassMat />
      </mesh>
      <mesh position={[-0.14, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.042, 0.048, 0.16, 20]} />
        <SoftPlasticMat color={wireColor} roughness={0.4} />
      </mesh>
      <mesh position={[-0.06, 0, 0.004]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.036, 0.04, 0.08, 20]} />
        <BrassMat />
      </mesh>
    </group>
  )
}

function Ferrule({ end, dir, color }: { end: P3; dir: P3; color: string }) {
  const q = useMemo(() => quaternionFromY(dir), [dir])
  const d = normalize3(dir)
  return (
    <group position={end} quaternion={q}>
      <mesh position={[-0.02, 0, 0]} castShadow>
        <cylinderGeometry args={[0.047, 0.05, 0.13, 20]} />
        <SoftPlasticMat color={color} roughness={0.38} />
      </mesh>
      <mesh position={[0.1, 0, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.044, 0.16, 20]} />
        <BrassMat />
      </mesh>
      <mesh position={[0.24, 0, 0]} castShadow>
        <cylinderGeometry args={[0.027, 0.032, 0.13, 18]} />
        <BrassMat />
      </mesh>
      <mesh position={[0.245 + d[2] * 0.01, 0, 0]}>
        <sphereGeometry args={[0.027, 14, 14]} />
        <BrassMat />
      </mesh>
    </group>
  )
}

function TapeSleeve({
  position,
  tangent,
  radius = 0.25,
  length = 0.36,
}: {
  position: P3
  tangent: P3
  radius?: number
  length?: number
}) {
  const q = useMemo(() => quaternionFromY(tangent), [tangent])
  return (
    <group position={position} quaternion={q}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[radius, radius * 0.97, length, 36]} />
        <SoftPlasticMat color="#101116" roughness={0.5} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0, (s * length) / 2, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius * 0.985, 0.014, 10, 36]} />
          <SoftPlasticMat color="#23252d" roughness={0.5} />
        </mesh>
      ))}
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/*                            Wiring harness models                           */
/* -------------------------------------------------------------------------- */

export function HarnessModel({ layout = 'home' }: { layout?: 'home' | 'multicolor' }) {
  const home = layout === 'home'

  const data = useMemo(() => {
    if (home) {
      const A: Placement = { position: [-1.18, 0.47, 0.24], rotation: [0.05, -0.4, 0.12] }
      const B: Placement = { position: [1.28, 0.22, 0.3], rotation: [0.05, 0.55, -0.34] }
      const C: Placement = { position: [0.76, -1.1, 0.32], rotation: [0.06, 0.28, 0.92] }
      const colors = [
        CORE_COLORS.red,
        CORE_COLORS.yellow,
        CORE_COLORS.blue,
        CORE_COLORS.green,
        CORE_COLORS.white,
        CORE_COLORS.brown,
        CORE_COLORS.black,
      ]
      const wires = colors.map((color, j) => {
        const pts: P3[] = []
        pts.push(localToWorld(A, [(j - 3) * 0.07, 0, -0.4]))
        pts.push([-0.56, 0.36 + (j - 3) * 0.06, 0.11])
        pts.push([-0.12, 0.1 + (j - 3) * 0.066, 0.22])
        pts.push([0.25, -0.2 + (j - 3) * 0.07, 0.3])
        if (j <= 2) {
          const k = j
          pts.push([0.52, -0.1 + (k - 1) * 0.07, 0.3])
          pts.push([0.84, 0.07 + (k - 1) * 0.07, 0.22])
          pts.push(localToWorld(B, [(k - 1) * 0.085, 0, -0.4]))
        } else if (j <= 4) {
          const k = j - 3
          pts.push([0.46, -0.43 + (k - 0.5) * 0.09, 0.37])
          pts.push([0.9, -0.58 + (k - 0.5) * 0.085, 0.46])
          pts.push([1.29, -0.63 + (k - 0.5) * 0.085, 0.5])
        } else {
          const k = j - 5
          pts.push([0.32, -0.54 + (k - 0.5) * 0.09, 0.34])
          pts.push([0.5, -0.79 + (k - 0.5) * 0.09, 0.28])
          pts.push(localToWorld(C, [(k - 0.5) * 0.095, 0, -0.4]))
        }
        return { color, geo: tubeFromPoints(pts, 0.039, 120, 10).geometry }
      })
      return {
        connectors: [
          { placement: A, slots: 7, bodyColor: '#edeae3', plateColor: '#dcd7cd' },
          { placement: B, slots: 4, bodyColor: '#edeae3', plateColor: '#dcd7cd' },
          { placement: C, slots: 4, bodyColor: '#edeae3', plateColor: '#dbd5ca', accent: '#0fa39b' },
        ],
        wires,
        rings: [
          { position: [1.42, -0.59, 0.52] as P3, rotation: [0.08, 0, 0.08] as P3, wireColor: CORE_COLORS.green },
          { position: [1.43, -0.69, 0.53] as P3, rotation: [0.08, 0, -0.12] as P3, wireColor: CORE_COLORS.white },
        ],
        ferrules: [] as { end: P3; dir: P3; color: string }[],
        sleeve: { position: [0.24, -0.2, 0.3] as P3, tangent: [0.8, -0.56, 0.08] as P3, radius: 0.252, length: 0.36 },
      }
    }

    const A: Placement = { position: [-1.2, 0.28, 0.24], rotation: [0.05, -0.42, 0.18] }
    const B: Placement = { position: [1.28, 0.32, 0.32], rotation: [0.05, 0.56, -0.22] }
    const colors = [
      CORE_COLORS.red,
      CORE_COLORS.yellow,
      CORE_COLORS.blue,
      CORE_COLORS.green,
      CORE_COLORS.white,
      CORE_COLORS.black,
      CORE_COLORS.brown,
      CORE_COLORS.orange,
    ]
    const ferrules: { end: P3; dir: P3; color: string }[] = []
    const wires = colors.map((color, j) => {
      const pts: P3[] = []
      pts.push(localToWorld(A, [(j - 3.5) * 0.064, 0, -0.4]))
      pts.push([-0.6, 0.16 + (j - 3.5) * 0.06, 0.1])
      pts.push([-0.12, -0.08 + (j - 3.5) * 0.064, 0.23])
      pts.push([0.3, -0.32 + (j - 3.5) * 0.066, 0.33])
      if (j < 4) {
        const k = j
        pts.push([0.58, -0.2 + (k - 1.5) * 0.07, 0.32])
        pts.push([0.9, 0.06 + (k - 1.5) * 0.07, 0.25])
        pts.push(localToWorld(B, [(k - 1.5) * 0.085, 0, -0.4]))
      } else {
        const k = j - 4
        pts.push([0.58, -0.58 + (k - 1.5) * 0.07, 0.39])
        pts.push([0.86 + k * 0.07, -0.84 - k * 0.04, 0.44])
        const end: P3 = [1.17 + k * 0.11, -1.03 - k * 0.085, 0.46]
        pts.push(end)
        ferrules.push({ end, dir: [0.38, -0.26, 0.02], color })
      }
      return { color, geo: tubeFromPoints(pts, 0.038, 120, 10).geometry }
    })
    return {
      connectors: [
        { placement: A, slots: 8, bodyColor: '#ece9e2', plateColor: '#d9d4ca' },
        { placement: B, slots: 4, bodyColor: '#ece9e2', plateColor: '#d9d4ca', accent: '#0fa39b' },
      ],
      wires,
      rings: [] as { position: P3; rotation: P3; wireColor: string }[],
      ferrules,
      sleeve: { position: [0.3, -0.32, 0.33] as P3, tangent: [0.86, -0.5, 0.12] as P3, radius: 0.275, length: 0.36 },
    }
  }, [home])

  return (
    <group>
      {data.wires.map((w, i) => (
        <mesh key={i} geometry={w.geo} castShadow receiveShadow>
          <SoftPlasticMat color={w.color} roughness={0.4} />
        </mesh>
      ))}
      <TapeSleeve {...data.sleeve} />
      {data.connectors.map((c, i) => (
        <ConnectorBlock
          key={i}
          placement={c.placement}
          slots={c.slots}
          bodyColor={c.bodyColor}
          plateColor={c.plateColor}
          accent={'accent' in c ? (c.accent as string) : undefined}
        />
      ))}
      {data.rings.map((r, i) => (
        <RingTerminal key={i} position={r.position} rotation={r.rotation} wireColor={r.wireColor} />
      ))}
      {data.ferrules.map((f, i) => (
        <Ferrule key={i} end={f.end} dir={f.dir} color={f.color} />
      ))}
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/*                           Multi-core PVC cable                             */
/* -------------------------------------------------------------------------- */

function CrossSection() {
  const cores = useMemo(
    () => [
      { x: -0.084, y: 0.086, color: CORE_COLORS.red },
      { x: 0.084, y: 0.086, color: CORE_COLORS.yellow },
      { x: 0.084, y: -0.086, color: CORE_COLORS.blue },
      { x: -0.084, y: -0.086, color: '#efe7d8' },
    ],
    [],
  )
  return (
    <group>
      <mesh position={[0, 0, 0.006]}>
        <circleGeometry args={[0.181, 64]} />
        <meshStandardMaterial color="#0d0e12" roughness={0.7} />
      </mesh>
      {cores.map((core, i) => (
        <group key={i} position={[core.x, core.y, 0]}>
          <mesh position={[0, 0, 0.018]}>
            <circleGeometry args={[0.064, 40]} />
            <meshStandardMaterial color={core.color} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0, 0.025]}>
            <circleGeometry args={[0.036, 32]} />
            <meshStandardMaterial color="#c97945" metalness={1} roughness={0.3} />
          </mesh>
          <mesh position={[0.006, -0.005, 0.03]}>
            <circleGeometry args={[0.011, 16]} />
            <meshStandardMaterial color="#9b542e" metalness={1} roughness={0.38} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0, 0.016]}>
        <ringGeometry args={[0.18, 0.236, 72]} />
        <meshStandardMaterial color="#16171d" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.026]}>
        <torusGeometry args={[0.235, 0.018, 16, 72]} />
        <SoftPlasticMat color="#1a1b22" roughness={0.42} />
      </mesh>
    </group>
  )
}

export function MulticoreCableModel({ palette }: { palette: Palette }) {
  const data = useMemo(() => {
    const center: [number, number] = [-0.06, -0.34]
    const a0 = 3.86
    const turns = 1.56
    const R0 = 1.19
    const R1 = 0.63
    const steps = 150
    const pts: P3[] = []
    for (let i = 0; i <= steps; i++) {
      const t = i / steps
      const ang = a0 + t * turns * Math.PI * 2
      const r = R0 + (R1 - R0) * t
      const x = center[0] + Math.cos(ang) * r
      const y = center[1] + Math.sin(ang) * r
      const z = 1.18 * Math.pow(1 - t, 3.4) + 0.05 + Math.sin(ang * 1.5) * 0.025
      pts.push([x, y, z])
    }
    const curve = new THREE.CatmullRomCurve3(
      pts.map((p) => new THREE.Vector3(...p)),
      false,
      'centripetal',
      0.5,
    )
    const geometry = new THREE.TubeGeometry(curve, 300, 0.235, 28, false)
    const q = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      new THREE.Vector3(0.18, -0.06, 1).normalize(),
    )
    return { geometry, capPos: pts[0], quaternion: q }
  }, [])

  return (
    <group>
      <mesh geometry={data.geometry} castShadow receiveShadow>
        <SoftPlasticMat color={palette.body} roughness={0.4} />
      </mesh>
      <group position={[data.capPos[0] + 0.045, data.capPos[1] + 0.03, data.capPos[2] + 0.075]} quaternion={data.quaternion}>
        <CrossSection />
      </group>
    </group>
  )
}

/* -------------------------------------------------------------------------- */
/*                                Ribbon cable                                */
/* -------------------------------------------------------------------------- */

function IdcConnector({
  position,
  rotationZ,
  cableDir,
}: {
  position: P3
  rotationZ: number
  cableDir: 1 | -1
}) {
  const holes = useMemo(() => Array.from({ length: 12 }, (_, i) => (i - 5.5) * 0.064), [])
  const entryX = cableDir === 1 ? 0.3 : -0.3
  return (
    <group position={position} rotation={[0.06, 0.14, rotationZ]}>
      <RoundedBox args={[0.64, 1.02, 0.38]} radius={0.09} smoothness={4} castShadow receiveShadow>
        <SoftPlasticMat color="#a8adb4" roughness={0.44} />
      </RoundedBox>
      <RoundedBox
        args={[0.43, 0.86, 0.07]}
        radius={0.06}
        smoothness={4}
        position={[0.015, 0, 0.2]}
        castShadow
      >
        <SoftPlasticMat color="#898e96" roughness={0.48} />
      </RoundedBox>
      {holes.map((y) => (
        <group key={y} position={[0.015, y, 0.24]}>
          <mesh>
            <boxGeometry args={[0.15, 0.032, 0.02]} />
            <meshStandardMaterial color="#16181e" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0, 0.012]}>
            <boxGeometry args={[0.065, 0.014, 0.01]} />
            <SteelMat color="#c2c6cc" />
          </mesh>
        </group>
      ))}
      {/* polarising bump */}
      <RoundedBox
        args={[0.15, 0.12, 0.12]}
        radius={0.04}
        smoothness={4}
        position={[0.015, 0.0, 0.28]}
        castShadow
      >
        <SoftPlasticMat color="#b6bbc1" roughness={0.42} />
      </RoundedBox>
      {/* latch */}
      <RoundedBox
        args={[0.16, 0.66, 0.11]}
        radius={0.045}
        smoothness={4}
        position={[-0.34, 0, 0.02]}
        castShadow
      >
        <SoftPlasticMat color="#bcbfc5" roughness={0.45} />
      </RoundedBox>
      {/* strain relief at ribbon entry */}
      {[0, 1, 2].map((i) => (
        <RoundedBox
          key={i}
          args={[0.07, 0.9 - i * 0.05, 0.34 - i * 0.035]}
          radius={0.04}
          smoothness={4}
          position={[entryX + cableDir * (0.06 + i * 0.065), 0, -0.01]}
          castShadow
        >
          <SoftPlasticMat color="#999ea6" roughness={0.5} />
        </RoundedBox>
      ))}
    </group>
  )
}

export function RibbonCableModel() {
  const data = useMemo(() => {
    const basePts: P3[] = [
      [-1.42, 0.34, 0.22],
      [-0.88, 0.72, 0.29],
      [-0.14, 0.56, 0.32],
      [0.42, 0.14, 0.32],
      [0.95, -0.28, 0.26],
      [1.42, -0.42, 0.2],
    ]
    const baseCurve = new THREE.CatmullRomCurve3(
      basePts.map((p) => new THREE.Vector3(...p)),
      false,
      'centripetal',
      0.5,
    )
    const samples = 64
    const strips = 12
    const spacing = 0.063
    const stripColors = Array.from({ length: strips }, (_, i) =>
      i === strips - 1 ? '#d24b43' : i === 0 ? '#b9bec5' : '#8e949c',
    )
    const geos = stripColors.map((_, i) => {
      const offset = (i - (strips - 1) / 2) * spacing
      const pts: P3[] = []
      for (let s = 0; s <= samples; s++) {
        const t = s / samples
        const p = baseCurve.getPointAt(t)
        const tan = baseCurve.getTangentAt(t)
        const pxy = perpXY([tan.x, tan.y])
        pts.push([
          p.x + pxy[0] * offset,
          p.y + pxy[1] * offset,
          p.z + Math.cos((offset / spacing) * 0.48) * 0.018,
        ])
      }
      const curve = new THREE.CatmullRomCurve3(
        pts.map((p) => new THREE.Vector3(...p)),
        false,
        'centripetal',
        0.5,
      )
      return new THREE.TubeGeometry(curve, 110, 0.032, 8, false)
    })
    const start = baseCurve.getPointAt(0)
    const end = baseCurve.getPointAt(1)
    const tanStart = baseCurve.getTangentAt(0.015)
    const tanEnd = baseCurve.getTangentAt(0.985)
    return {
      geos,
      stripColors,
      startConnector: {
        position: [start.x - tanStart.x * 0.32, start.y - tanStart.y * 0.32, start.z - 0.02] as P3,
        rotationZ: Math.atan2(tanStart.y, tanStart.x),
        cableDir: 1 as const,
      },
      endConnector: {
        position: [end.x + tanEnd.x * 0.32, end.y + tanEnd.y * 0.32, end.z - 0.02] as P3,
        rotationZ: Math.atan2(-tanEnd.y, -tanEnd.x),
        cableDir: -1 as const,
      },
    }
  }, [])

  return (
    <group>
      {data.geos.map((geo, i) => (
        <mesh key={i} geometry={geo} castShadow receiveShadow>
          <SoftPlasticMat color={data.stripColors[i]} roughness={0.46} />
        </mesh>
      ))}
      <IdcConnector {...data.startConnector} />
      <IdcConnector {...data.endConnector} />
    </group>
  )
}

// Keeps the base palette helper in the bundle for consumers of this module.
export { PlasticMat }
