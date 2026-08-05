"use client"

import ReduxProvider from "../components/providers/ReduxProvider"
import ThemeProvider from "../components/providers/ThemeProvider"
import About from "../components/sections/About"
import Experience from "../components/sections/Experience"
import Education from "../components/sections/Education"
import Projects from "../components/sections/Projects"
import ThreeShowcase from "../components/sections/ThreeShowcase"
import Contact from "../components/sections/Contact"
import Footer from "../components/sections/Footer"
import Navigation from "../components/layout/Navigation"
import ParticleBackground from "../components/background/ParticleBackground"
import Hero from "../components/sections/Hero"

export default function Home() {
  return (
    <ReduxProvider>
      <ThemeProvider>
        <div id="hero" className="min-h-screen text-foreground relative">
          <ParticleBackground />
          {/* Subtle background overlay for readability */}
          <div className="fixed inset-0 -z-5" />
          <Navigation />
          <main>
            <Hero />
            <About />
            <Experience />
            <Projects />
            {/* <ThreeShowcase /> */}
            <Education/>
            <Contact />
          </main>
          <Footer />
        </div>
      </ThemeProvider>
    </ReduxProvider>
  )
}
