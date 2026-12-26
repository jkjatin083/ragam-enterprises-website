import * as THREE from 'three'

export type P3 = [number, number, number]

export function roundedPolygonShape(points: [number, number][], radius: number) {
  const shape = new THREE.Shape()
  const n = points.length
  for (let i = 0; i < n; i++) {
    const prev = points[(i - 1 + n) % n]
    const curr = points[i]
    const next = points[(i + 1) % n]
    const v0 = new THREE.Vector2(prev[0] - curr[0], prev[1] - curr[1])
    const v1 = new THREE.Vector2(next[0] - curr[0], next[1] - curr[1])
    const l0 = v0.length()
    const l1 = v1.length()
    if (l0 < 1e-6 || l1 < 1e-6) continue
    const dir0 = v0.clone().normalize()
    const dir1 = v1.clone().normalize()
    const angle = Math.acos(THREE.MathUtils.clamp(dir0.dot(dir1), -1, 1))
    const tanHalf = Math.tan(Math.max(angle, 0.05) / 2)
    const d = Math.min(radius / Math.max(tanHalf, 0.01), l0 * 0.45, l1 * 0.45)
    const start = new THREE.Vector2(curr[0] + dir0.x * d, curr[1] + dir0.y * d)
    const end = new THREE.Vector2(curr[0] + dir1.x * d, curr[1] + dir1.y * d)
    if (i === 0) shape.moveTo(start.x, start.y)
    else shape.lineTo(start.x, start.y)
    shape.quadraticCurveTo(curr[0], curr[1], end.x, end.y)
  }
  shape.closePath()
  return shape
}

export function roundedRectShape(width: number, height: number, radius: number) {
  return roundedPolygonShape(
    [
      [width / 2, height / 2],
      [-width / 2, height / 2],
      [-width / 2, -height / 2],
      [width / 2, -height / 2],
    ],
    radius,
  )
}

export function extrudeShape(shape: THREE.Shape, depth: number, bevel: number) {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel * 0.35,
    bevelSegments: 5,
    curveSegments: 20,
    steps: 1,
  })
  geometry.computeBoundingBox()
  const bb = geometry.boundingBox!
  const halfDepth = (bb.max.z - bb.min.z) / 2
  geometry.translate(0, 0, -(bb.max.z + bb.min.z) / 2)
  geometry.computeVertexNormals()
  return { geometry, halfDepth }
}

export function tubeFromPoints(
  points: P3[],
  radius: number,
  tubularSegments = 180,
  radialSegments = 12,
) {
  const curve = new THREE.CatmullRomCurve3(
    points.map((p) => new THREE.Vector3(p[0], p[1], p[2])),
    false,
    'centripetal',
    0.5,
  )
  const geometry = new THREE.TubeGeometry(curve, tubularSegments, radius, radialSegments, false)
  return { geometry, curve }
}

export function offsetPoint(p: P3, dx: number, dy: number, dz = 0): P3 {
  return [p[0] + dx, p[1] + dy, p[2] + dz]
}

export function add3(a: P3, b: P3): P3 {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
}

export function sub3(a: P3, b: P3): P3 {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
}

export function scale3(a: P3, s: number): P3 {
  return [a[0] * s, a[1] * s, a[2] * s]
}

export function normalize3(a: P3): P3 {
  const l = Math.hypot(a[0], a[1], a[2]) || 1
  return [a[0] / l, a[1] / l, a[2] / l]
}

export function perpXY(dir: [number, number]): [number, number] {
  const l = Math.hypot(dir[0], dir[1]) || 1
  return [-dir[1] / l, dir[0] / l]
}

/**
 * A naturally coiled cord: starts at the strain relief, winds inward over
 * `turns` revolutions and finishes with a short tail.
 */
export function makeCoil(options: {
  start: P3
  center?: [number, number]
  turns?: number
  endRadius?: number
  zLift?: number
  tail?: P3[]
  waviness?: number
}) {
  const {
    start,
    center = [-0.55, -0.62],
    turns = 1.82,
    endRadius = 0.54,
    zLift = 0.18,
    tail = [],
    waviness = 0.045,
  } = options

  const dx = start[0] - center[0]
  const dy = start[1] - center[1]
  const r0 = Math.hypot(dx, dy)
  const a0 = Math.atan2(dy, dx)
  const steps = Math.max(60, Math.round(turns * 80))
  const points: P3[] = [[start[0], start[1], start[2]]]

  for (let i = 1; i <= steps; i++) {
    const t = i / steps
    const ang = a0 + t * turns * Math.PI * 2
    const r = r0 + (endRadius - r0) * t
    const x = center[0] + Math.cos(ang) * r
    const y = center[1] + Math.sin(ang) * r
    const z = start[2] + t * zLift + Math.sin(ang * 1.5) * waviness
    points.push([x, y, z])
  }

  const end = points[points.length - 1]
  const beforeEnd = points[points.length - 2]
  for (const p of tail) points.push(p)
  const tangent: P3 = normalize3(sub3(end, beforeEnd))

  return { points, end, tangent, curve: new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, 'centripetal', 0.5) }
}
