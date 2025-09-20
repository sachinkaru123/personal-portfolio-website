"use client"

import ReduxProvider from "../components/providers/ReduxProvider"
import ThemeProvider from "../components/providers/ThemeProvider"
import Hero from "../components/sections/Hero"
import About from "../components/sections/About"
import Projects from "../components/sections/Projects"
import ThreeShowcase from "../components/sections/ThreeShowcase"
import Contact from "../components/sections/Contact"
import Footer from "../components/sections/Footer"
import Navigation from "../components/layout/Navigation"

export default function Home() {
  return (
    <ReduxProvider>
      <ThemeProvider>
        <div className="min-h-screen bg-background text-foreground">
          <Navigation />
          <main>
            <Hero />
            <About />
            <Projects />
            <ThreeShowcase />
            <Contact />
          </main>
          <Footer />
        </div>
      </ThemeProvider>
    </ReduxProvider>
  )
}
