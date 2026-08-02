"use client"

import { Suspense, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { motion } from "framer-motion"
import { HiArrowDown, HiMail, HiDownload } from "react-icons/hi"

// Enhanced floating particles component with professional styling
function FloatingParticles({ count = 80 }) {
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
        (Math.random() - 0.5) * 12, 
        (Math.random() - 0.5) * 12, 
        (Math.random() - 0.5) * 8
      ]}
    >
      <sphereGeometry args={[Math.random() * 0.03 + 0.01, 6, 6]} />
      <meshStandardMaterial 
        color={i % 3 === 0 ? "#3b82f6" : i % 3 === 1 ? "#8b5cf6" : "#06b6d4"} 
        emissive={i % 3 === 0 ? "#3b82f6" : i % 3 === 1 ? "#8b5cf6" : "#06b6d4"} 
        emissiveIntensity={0.3} 
      />
    </mesh>
  ))

  return <group ref={meshRef}>{particles}</group>
}

export default function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-gray-900 to-black">
      {/* Three.js Canvas Background */}
      <div className="absolute inset-0">
        <Canvas
          camera={{ position: [0, 0, 5], fov: 60 }}
          style={{ width: "100%", height: "100%" }}
          gl={{ antialias: true, alpha: true }}
        >
          <Suspense fallback={null}>
            {/* Enhanced Lighting */}
            <ambientLight intensity={0.4} />
            <pointLight position={[10, 10, 10]} intensity={0.8} color="#ffffff" />
            <pointLight position={[-10, -10, -10]} intensity={0.6} color="#3b82f6" />
            <pointLight position={[0, 10, -5]} intensity={0.4} color="#8b5cf6" />

            {/* Professional floating particles */}
            <FloatingParticles count={120} />
          </Suspense>
        </Canvas>
      </div>

      {/* Professional gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30 z-5"></div>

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
              <span className="inline-block px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium backdrop-blur-sm">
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
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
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
              <h2 className="text-2xl md:text-3xl text-gray-300 font-light mb-2">
                Software Engineer
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
            </motion.div>

            {/* Professional description */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-lg md:text-xl text-gray-400 mb-6 leading-relaxed max-w-3xl mx-auto font-light"
            >
              Passionate about building scalable and high-performance software solutions using{" "}
              <span className="text-blue-400 font-medium">PHP</span>,{" "}
              <span className="text-cyan-400 font-medium">Laravel</span>,
              <span className="text-cyan-400 font-medium">Go</span>,
              <span className="text-cyan-400 font-medium">JavaScript</span>,
               and{" "}
              <span className="text-purple-400 font-medium">modern JavaScript frameworks</span>.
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
              <motion.button 
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group mb relative px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-blue-500/25 flex items-center gap-2"
              >
                <span>View My Work</span>
                <HiArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </motion.button>

              <motion.button 
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group px-8 py-4 border border-gray-600 hover:border-gray-500 bg-gray-800/50 hover:bg-gray-700/50 text-gray-300 hover:text-white rounded-xl font-semibold transition-all duration-300 backdrop-blur-sm flex items-center gap-2"
              >
                <HiMail className="w-4 h-4" />
                <span>Get In Touch</span>
              </motion.button>

              <motion.button 
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group px-6 py-4 border border-purple-500/30 hover:border-purple-400/50 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 hover:text-purple-300 rounded-xl font-medium transition-all duration-300 backdrop-blur-sm flex items-center gap-2"
              >
                <HiDownload className="w-4 h-4" />
                <span>Resume</span>
              </motion.button>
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
                className="flex flex-col items-center text-gray-400 hover:text-gray-300 transition-colors cursor-pointer"
              >
                <span className="text-sm mb-2 font-light">Scroll to explore</span>
                <div className="w-3 h-5 border-2 border-gray-600 rounded-full flex justify-center">
                  <div className="w-0.5 h-1.5 bg-gray-400 rounded-full mt-2"></div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
