"use client"

import ReduxProvider from "./providers/ReduxProvider"
import ThemeProvider from "./providers/ThemeProvider"
import About from "./sections/About"
import Experience from "./sections/Experience"
import Education from "./sections/Education"
import Projects from "./sections/Projects"
import ThreeShowcase from "./sections/ThreeShowcase"
import GithubActivity from "./sections/GithubActivity"
import Blog from "./sections/Blog"
import Contact from "./sections/Contact"
import Footer from "./sections/Footer"
import Navigation from "./layout/Navigation"
import ParticleBackground from "./background/ParticleBackground"
import Hero from "./sections/Hero"

// `feed` comes from the Go API via app/page.js. Any key that is undefined makes that section
// use the data built into its own component.
export default function Home({ feed }) {
  const posts = feed.posts ?? []

  return (
    <ReduxProvider>
      <ThemeProvider>
        <div id="hero" className="min-h-screen text-foreground relative">
          <ParticleBackground />
          {/* Subtle background overlay for readability */}
          <div className="fixed inset-0 -z-5" />
          <Navigation hasBlog={posts.length > 0} />
          <main>
            <Hero />
            <About />
            <Experience />
            {/* <ThreeShowcase /> */}
            <Projects projects={feed.projects} caseStudies={feed.caseStudies} />
            <GithubActivity calendar={feed.github} />
            <Education education={feed.education} certifications={feed.certifications} />
            <Blog posts={posts.slice(0, 3)} />
            <Contact />
          </main>
          <Footer />
        </div>
      </ThemeProvider>
    </ReduxProvider>
  )
}
