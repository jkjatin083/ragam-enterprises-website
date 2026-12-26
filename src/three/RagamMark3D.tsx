import { useMemo } from 'react'
import * as THREE from 'three'
import { Canvas } from '@react-three/fiber'
import { Environment, Float, Lightformer, PresentationControls } from '@react-three/drei'

import { LOGO_DATA } from '@/lib/logo-data'

type PolyPart = { o: number[][]; h: number[][][] }
const DATA = LOGO_DATA as unknown as {
  teal: PolyPart[]
  navy: PolyPart[]
  white: PolyPart[]
  rim: PolyPart[]
  letters: PolyPart[][]
}

function shapesFromParts(parts: PolyPart[]) {
  return parts.map((part) => {
    const shape = new THREE.Shape(part.o.map(([x, y]) => new THREE.Vector2(x, y)))
    for (const hole of part.h || []) {
      shape.holes.push(new THREE.Path(hole.map(([x, y]) => new THREE.Vector2(x, y))))
    }
    return shape
  })
}

function solid(parts: PolyPart[], depth: number, bevel: number) {
  return new THREE.ExtrudeGeometry(shapesFromParts(parts), {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel,
    bevelSegments: 3,
    curveSegments: 4,
  })
}

function MarkMeshes() {
  const geos = useMemo(
    () => ({
      teal: solid(DATA.teal, 34, 4),
      navy: solid(DATA.navy, 34, 4),
      rim: solid(DATA.rim, 16, 2),
      white: solid(DATA.white, 8, 1.5),
      letters: DATA.letters.map((letter) => solid(letter, 26, 3)),
    }),
    [],
  )

  return (
    <group scale={0.0049} position={[-22, 0, 0]} rotation={[0, 0, 0]}>
      <mesh geometry={geos.teal} position={[0, 0, -40]} castShadow>
        <meshPhysicalMaterial color="#0fa39b" roughness={0.3} metalness={0.25} clearcoat={0.7} clearcoatRoughness={0.2} />
      </mesh>
      <mesh geometry={geos.navy} position={[0, 0, -40]} castShadow>
        <meshPhysicalMaterial color="#2a1a8a" roughness={0.3} metalness={0.3} clearcoat={0.65} clearcoatRoughness={0.2} />
      </mesh>
      <mesh geometry={geos.rim} position={[0, 0, 4]} castShadow>
        <meshPhysicalMaterial color="#22156b" roughness={0.32} metalness={0.25} clearcoat={0.55} />
      </mesh>
      <mesh geometry={geos.white} position={[0, 0, 19]} castShadow>
        <meshPhysicalMaterial color="#f8f5ef" roughness={0.38} metalness={0.05} clearcoat={0.35} />
      </mesh>
      {geos.letters.map((geo, i) => (
        <mesh key={i} geometry={geo} position={[0, 0, 28]} castShadow>
          <meshPhysicalMaterial color="#28188a" roughness={0.3} metalness={0.22} clearcoat={0.7} clearcoatRoughness={0.2} />
        </mesh>
      ))}
    </group>
  )
}

export default function RagamMark3D({ active = true }: { active?: boolean }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0.15, 9.2], fov: 30, near: 0.1, far: 80 }}
      fallback={<div className="h-full w-full" />}
    >
      <Environment resolution={256} frames={1}>
        <group>
          <Lightformer form="rect" intensity={5} color="#ffffff" position={[0, 5, 5]} rotation={[Math.PI / 2.4, 0, 0]} scale={[10, 4, 1]} />
          <Lightformer form="rect" intensity={3.2} color="#7ef2ea" position={[-6, 0, 2]} rotation={[0, Math.PI / 2, 0]} scale={[6, 5, 1]} />
          <Lightformer form="rect" intensity={2.8} color="#f4b678" position={[6, -1, 2]} rotation={[0, -Math.PI / 2, 0]} scale={[5, 4, 1]} />
          <Lightformer form="ring" intensity={4} color="#ffffff" position={[0, 1, 8]} scale={2.5} />
        </group>
      </Environment>
      <ambientLight intensity={0.55} />
      <directionalLight position={[-4, 5, 6]} intensity={2.4} />
      <pointLight position={[4, -2, 5]} intensity={20} color="#2bd4c8" distance={14} />

      <PresentationControls
        global={false}
        cursor
        snap
        speed={1.4}
        rotation={[0, 0.3, 0]}
        polar={[-0.28, 0.28]}
        azimuth={[-0.7, 0.7]}
      >
        <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.35}>
          <MarkMeshes />
        </Float>
      </PresentationControls>
    </Canvas>
  )
}
