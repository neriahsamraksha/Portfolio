
"use client"

import * as React from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Environment, useGLTF } from "@react-three/drei"
import { useTheme } from "next-themes"
import * as THREE from "three"

class SceneErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: unknown) {
    console.warn(
      "3D scene: part of the scene could not load.",
      error
    )
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

function Model() {
  const [hasModel, setHasModel] = React.useState(false)

  React.useEffect(() => {
    let active = true

    fetch("/model.glb", { method: "HEAD" })
      .then((res) => {
        if (active) setHasModel(res.ok)
      })
      .catch(() => {
        if (active) setHasModel(false)
      })

    return () => {
      active = false
    }
  }, [])

  if (!hasModel) return null

  return <LoadedModel />
}

function LoadedModel() {
  const { scene } = useGLTF("/model.glb")
  const groupRef = React.useRef<THREE.Group>(null)

  React.useEffect(() => {
    if (!scene) return

    const box = new THREE.Box3().setFromObject(scene)
    const center = new THREE.Vector3()

    box.getCenter(center)
    scene.position.sub(center)

    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh

        if (mesh.material) {
          const materials = Array.isArray(mesh.material)
            ? mesh.material
            : [mesh.material]

          materials.forEach((material) => {
            if (material instanceof THREE.MeshStandardMaterial) {
              material.envMapIntensity = 1.5
              material.roughness = Math.max(
                0.2,
                material.roughness
              )
              material.metalness = Math.min(
                1,
                material.metalness + 0.1
              )
            }
          })
        }
      }
    })
  }, [scene])

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y =
        state.clock.elapsedTime * 0.2
    }
  })

  return (
    <group ref={groupRef} scale={2.5}>
      <primitive object={scene} />
    </group>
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
    <SceneErrorBoundary>
      <Canvas
        camera={{ position: [0, 2, 6], fov: 50 }}
        style={{ background: "transparent" }}
        gl={{ alpha: true, antialias: true }}
      >
        {/* Base lighting */}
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

        {/* Environment lighting loads independently */}
        <SceneErrorBoundary>
          <React.Suspense fallback={null}>
            <Environment
              preset={isDark ? "warehouse" : "studio"}
              intensity={1.5}
            />
          </React.Suspense>
        </SceneErrorBoundary>

        {/* 3D statue loads independently */}
        <SceneErrorBoundary>
          <React.Suspense fallback={null}>
            <Model />
          </React.Suspense>
        </SceneErrorBoundary>
      </Canvas>
    </SceneErrorBoundary>
  )
}
