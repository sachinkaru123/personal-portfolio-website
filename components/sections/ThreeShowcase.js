"use client"

import { Suspense, useRef, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Sphere, MeshDistortMaterial, Environment } from "@react-three/drei"
import { motion } from "framer-motion"
import { HiPlay, HiPause, HiRefresh } from "react-icons/hi"

// Animated sphere component
function AnimatedSphere({ isPlaying }) {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current && isPlaying) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <Sphere
      ref={meshRef}
      args={[1, 100, 200]}
      scale={hovered ? 1.1 : 1}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <MeshDistortMaterial
        color="#4f46e5"
        attach="material"
        distort={0.3}
        speed={isPlaying ? 2 : 0}
        roughness={0.2}
        metalness={0.8}
      />
    </Sphere>
  )
}

// Floating particles component
function FloatingParticles({ count = 50 }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.1
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.15
    }
  })

  const particles = Array.from({ length: count }, (_, i) => (
    <mesh key={i} position={[(Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10]}>
      <sphereGeometry args={[0.02, 8, 8]} />
      <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.2} />
    </mesh>
  ))

  return <group ref={meshRef}>{particles}</group>
}

// Loading fallback
function CanvasLoader() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
    </div>
  )
}

export default function ThreeShowcase() {
  const [isPlaying, setIsPlaying] = useState(true)
  const [currentScene, setCurrentScene] = useState("sphere")

  const toggleAnimation = () => {
    setIsPlaying(!isPlaying)
  }

  const resetScene = () => {
    setCurrentScene(currentScene === "sphere" ? "particles" : "sphere")
  }

  return (
    <section id="showcase" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Interactive Showcase</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 text-pretty">
                Exploring the intersection of creativity and technology through interactive 3D experiences. This
                showcase demonstrates my passion for pushing the boundaries of web development with modern tools like
                Three.js and WebGL.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Real-time 3D Rendering</h3>
                  <p className="text-sm text-muted-foreground">
                    Smooth 60fps animations powered by WebGL and optimized for performance
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Interactive Controls</h3>
                  <p className="text-sm text-muted-foreground">
                    Mouse and touch interactions for immersive user experiences
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Responsive Design</h3>
                  <p className="text-sm text-muted-foreground">
                    Optimized for all devices with adaptive quality settings
                  </p>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex gap-4">
              <button
                onClick={toggleAnimation}
                className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
              >
                {isPlaying ? <HiPause className="w-4 h-4" /> : <HiPlay className="w-4 h-4" />}
                {isPlaying ? "Pause" : "Play"}
              </button>
              <button
                onClick={resetScene}
                className="flex items-center gap-2 border border-border text-foreground px-6 py-3 rounded-lg font-medium hover:bg-accent transition-colors"
              >
                <HiRefresh className="w-4 h-4" />
                Switch Scene
              </button>
            </div>
          </motion.div>

          {/* Right column - 3D Canvas */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-background to-secondary/20 border border-border">
              <Canvas
                camera={{ position: [0, 0, 4], fov: 75 }}
                style={{ width: "100%", height: "100%" }}
                gl={{ antialias: true, alpha: true }}
              >
                <Suspense fallback={null}>
                  {/* Lighting */}
                  <ambientLight intensity={0.5} />
                  <pointLight position={[10, 10, 10]} intensity={1} />
                  <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />

                  {/* Environment */}
                  <Environment preset="city" />

                  {/* 3D Objects */}
                  {currentScene === "sphere" ? (
                    <AnimatedSphere isPlaying={isPlaying} />
                  ) : (
                    <FloatingParticles count={30} />
                  )}

                  {/* Controls */}
                  <OrbitControls
                    enableZoom={true}
                    enablePan={false}
                    enableRotate={true}
                    autoRotate={isPlaying}
                    autoRotateSpeed={0.5}
                    minDistance={2}
                    maxDistance={8}
                  />
                </Suspense>
              </Canvas>
            </div>

            {/* Overlay info */}
            <div className="absolute bottom-4 left-4 bg-background/80 backdrop-blur-sm border border-border rounded-lg p-3">
              <p className="text-xs text-muted-foreground">
                {currentScene === "sphere" ? "Distorted Sphere" : "Particle System"}
              </p>
              <p className="text-xs text-muted-foreground">Drag to rotate • Scroll to zoom</p>
            </div>
          </motion.div>
        </div>

        {/* Technical details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-card border border-border rounded-xl p-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Built with Modern Technologies</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {["Three.js", "React Three Fiber", "WebGL", "GLSL Shaders", "Framer Motion"].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
