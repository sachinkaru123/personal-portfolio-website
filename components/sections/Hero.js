"use client"

import { Suspense, useMemo, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { motion } from "framer-motion"
import { useSelector } from "react-redux"
import { HiArrowDown, HiMail, HiDownload } from "react-icons/hi"

// Particle palettes per theme -deeper, less emissive tones read better on a light background
const PARTICLE_COLORS = {
  dark: ["#3b82f6", "#8b5cf6", "#06b6d4"],
  light: ["#2563eb", "#7c3aed", "#0891b2"],
}

// Enhanced floating particles component with professional styling
function FloatingParticles({ count = 80, isDark = true }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.05
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.08
    }
  })

  // Positions stay fixed across theme changes so toggling doesn't re-scatter the field
  const layout = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        position: [(Math.random() - 0.5) * 12, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 8],
        radius: Math.random() * 0.03 + 0.01,
      })),
    [count],
  )

  const palette = isDark ? PARTICLE_COLORS.dark : PARTICLE_COLORS.light

  const particles = layout.map((particle, i) => {
    const color = palette[i % 3]
    return (
      <mesh key={i} position={particle.position}>
        <sphereGeometry args={[particle.radius, 6, 6]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isDark ? 0.3 : 0.1}
          roughness={isDark ? 0.5 : 0.35}
        />
      </mesh>
    )
  })

  return <group ref={meshRef}>{particles}</group>
}

export default function Hero() {
  const theme = useSelector((state) => state.ui.theme)
  const isDark = theme === "dark"

  return (
    <section className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-slate-200 dark:from-slate-900 dark:via-gray-900 dark:to-black">
      {/* Three.js Canvas Background */}
      <div className="absolute inset-0">
        <Canvas
          camera={{ position: [0, 0, 5], fov: 60 }}
          style={{ width: "100%", height: "100%" }}
          gl={{ antialias: true, alpha: true }}
        >
          <Suspense fallback={null}>
            {/* Enhanced Lighting */}
            <ambientLight intensity={isDark ? 0.4 : 0.7} />
            <pointLight position={[10, 10, 10]} intensity={0.8} color="#ffffff" />
            <pointLight position={[-10, -10, -10]} intensity={0.6} color="#3b82f6" />
            <pointLight position={[0, 10, -5]} intensity={0.4} color="#8b5cf6" />

            {/* Professional floating particles */}
            <FloatingParticles count={120} isDark={isDark} />
          </Suspense>
        </Canvas>
      </div>

      {/* Professional gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white/50 dark:from-black/10 dark:via-transparent dark:to-black/30 z-5"></div>

      {/* Main Content Container */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center max-w-4xl mx-auto"
          >
            {/* Professional greeting */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-6"
            >
              <span className="inline-block px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-700 dark:border-blue-500/20 dark:text-blue-400 text-sm font-medium backdrop-blur-sm">
                Welcome to my portfolio
              </span>
            </motion.div>

            {/* Enhanced name with better typography */}
            <motion.h1 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            >
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 dark:from-blue-400 dark:via-purple-400 dark:to-cyan-400 bg-clip-text text-transparent">
                Sachin Karunarathna
              </span>
            </motion.h1>

            {/* Professional title with enhanced styling */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mb-8"
            >
              <h2 className="text-2xl md:text-3xl text-gray-700 dark:text-gray-300 font-light mb-2">
                Software Engineer
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
            </motion.div>

            {/* Professional description */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-6 leading-relaxed max-w-3xl mx-auto font-light"
            >
              Passionate about building scalable and high-performance software solutions using{" "}
              <span className="text-blue-600 dark:text-blue-400 font-medium">PHP</span>,{" "}
              <span className="text-cyan-600 dark:text-cyan-400 font-medium">Laravel</span>,
              <span className="text-cyan-600 dark:text-cyan-400 font-medium">Go</span>,
              <span className="text-cyan-600 dark:text-cyan-400 font-medium">JavaScript</span>,
               and{" "}
              <span className="text-purple-600 dark:text-purple-400 font-medium">modern JavaScript frameworks</span>.
              <br className="hidden md:block" />
             I specialize in clean architecture, efficient backend systems, API development, performance optimization, and crafting intuitive user experiences through modern technologies.
            </motion.p>

            {/* Professional CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-col mb-4 sm:flex-row gap-4 justify-center items-center"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group mb relative inline-flex px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-blue-500/25 items-center gap-2"
              >
                <span>View My Work</span>
                <HiArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group inline-flex px-8 py-4 border border-gray-300 hover:border-gray-400 bg-white/60 hover:bg-white/80 text-gray-700 hover:text-gray-900 dark:border-gray-600 dark:hover:border-gray-500 dark:bg-gray-800/50 dark:hover:bg-gray-700/50 dark:text-gray-300 dark:hover:text-white rounded-xl font-semibold transition-all duration-300 backdrop-blur-sm items-center gap-2"
              >
                <HiMail className="w-4 h-4" />
                <span>Get In Touch</span>
              </motion.a>

              {/* <motion.a
                href="/Resume/Sachin_Karunarathna_resume.pdf"
                download="Sachin_Karunarathna_resume.pdf"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group inline-flex px-6 py-4 border border-purple-500/40 hover:border-purple-500/60 bg-purple-500/10 hover:bg-purple-500/20 text-purple-700 hover:text-purple-800 dark:border-purple-500/30 dark:hover:border-purple-400/50 dark:text-purple-400 dark:hover:text-purple-300 rounded-xl font-medium transition-all duration-300 backdrop-blur-sm items-center gap-2"
              >
                <HiDownload className="w-4 h-4" />
                <span>Resume</span>
              </motion.a> */}
            </motion.div>

            {/* Professional scroll indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            >
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="flex flex-col items-center text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 transition-colors cursor-pointer"
              >
                <span className="text-sm mb-2 font-light">Scroll to explore</span>
                <div className="w-3 h-5 border-2 border-gray-400 dark:border-gray-600 rounded-full flex justify-center">
                  <div className="w-0.5 h-1.5 bg-gray-500 dark:bg-gray-400 rounded-full mt-2"></div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
