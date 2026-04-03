"use client"

import * as React from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Environment, Float, useGLTF } from "@react-three/drei"
import { useTheme } from "next-themes"
import * as THREE from "three"

function RotatingCube() {
  const meshRef = React.useRef<THREE.Mesh>(null)
  const { theme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.15
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2
    }
  })

  const isDark = mounted && theme === "dark"

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef}>
        <boxGeometry args={[2.5, 2.5, 2.5]} />
        <meshStandardMaterial
          color={isDark ? "#4a5568" : "#2d3748"}
          metalness={0.3}
          roughness={0.4}
        />
      </mesh>

      <mesh>
        <boxGeometry args={[2.55, 2.55, 2.55]} />
        <meshBasicMaterial
          color={isDark ? "#667eea" : "#4a5568"}
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>
    </Float>
  )
}

function Model() {
  const [hasModel, setHasModel] = React.useState(false)

  React.useEffect(() => {
    fetch("/model.glb", { method: "HEAD" })
      .then((res) => {
        if (res.ok) setHasModel(true)
      })
      .catch(() => setHasModel(false))
  }, [])

  if (!hasModel) return <RotatingCube />
  return <LoadedModel />
}

function LoadedModel() {
  const { scene } = useGLTF("/model.glb")
  const groupRef = React.useRef<THREE.Group>(null)

  // Center model + improve material lighting response
  React.useEffect(() => {
    if (!scene) return

    const box = new THREE.Box3().setFromObject(scene)
    const center = new THREE.Vector3()
    box.getCenter(center)

    scene.position.sub(center)

    // Enhance materials
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh
        if (mesh.material) {
          const mat = mesh.material as THREE.MeshStandardMaterial
          mat.envMapIntensity = 1.5
          mat.roughness = Math.max(0.2, mat.roughness)
          mat.metalness = Math.min(1, mat.metalness + 0.1)
        }
      }
    })
  }, [scene])

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.3}>
      {/* Local lights for stronger illumination */}
      <directionalLight position={[2, 2, 2]} intensity={2} />
      <directionalLight position={[-2, -2, -2]} intensity={1.5} />
      <pointLight position={[0, 3, 3]} intensity={2} />
      <pointLight position={[-3, -3, -3]} intensity={1} color="#667eea" />

      <group ref={groupRef} scale={2.5}>
        <primitive object={scene} />
      </group>
    </Float>
  )
}

export function ThreeScene() {
  const { theme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="size-16 border-2 border-muted-foreground/20 border-t-primary rounded-full animate-spin" />
      </div>
    )
  }

  const isDark = theme === "dark"

  return (
    <Canvas
      camera={{ position: [0, 2, 6], fov: 50 }}
      style={{ background: "..." }}
      gl={{ alpha: true, antialias: true }}
    >
      {/* Global lighting */}
      <ambientLight intensity={isDark ? 0.8 : 1.2} />

      <directionalLight
        position={[5, 5, 5]}
        intensity={isDark ? 1.5 : 2}
        castShadow
      />

      <pointLight
        position={[-5, -5, -5]}
        intensity={isDark ? 0.6 : 0.5}
        color={isDark ? "#667eea" : "#4a5568"}
      />

      {/* Environment lighting */}
      <Environment preset={isDark ? "warehouse" : "studio"} intensity={1.5} />

      <Model />
    </Canvas>
  )
}