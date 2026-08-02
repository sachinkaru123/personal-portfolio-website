"use client"

import { Suspense, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"

// Floating particles component adapted for background
function FloatingParticles({ count = 150 }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.05
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.08
    }
  })

  const particles = Array.from({ length: count }, (_, i) => (
    <mesh 
      key={i} 
      position={[
        (Math.random() - 0.5) * 20, 
        (Math.random() - 0.5) * 20, 
        (Math.random() - 0.5) * 20
      ]}
    >
      <sphereGeometry args={[0.01, 6, 6]} />
      <meshStandardMaterial 
        color="#8b5cf6" 
        emissive="#8b5cf6" 
        emissiveIntensity={0.1}
        transparent
        opacity={0.6}
      />
    </mesh>
  ))

  return <group ref={meshRef}>{particles}</group>
}

export default function ParticleBackground() {
  return (
    <div className="fixed inset-0 w-full h-full -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 75 }}
        style={{ width: "100%", height: "100%" }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          {/* Subtle lighting for particles */}
          <ambientLight intensity={0.2} />
          <pointLight position={[10, 10, 10]} intensity={0.3} />
          <pointLight position={[-10, -10, -10]} intensity={0.2} color="#8b5cf6" />

          {/* Floating particles */}
          <FloatingParticles count={180} />
        </Suspense>
      </Canvas>
    </div>
  )
}
