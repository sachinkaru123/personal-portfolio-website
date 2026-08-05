"use client"

import { AnimatePresence, motion } from "framer-motion"
import {
  HiChevronLeft,
  HiChevronRight,
  HiCloud,
  HiCode,
  HiExternalLink,
  HiGlobeAlt,
  HiPhotograph,
  HiTerminal,
  HiX,
} from "react-icons/hi"
import { useEffect, useMemo, useState } from "react"
import Process from "./Process"
import CaseStudies from "./CaseStudies"

const projects = [
  // ── Cloud apps ────────────────────────────────────────────────────────────
  {
    id: "tecnnovault",
    title: "TecnnoVault",
    category: "Cloud Apps",
    role: "Architect & Developer",
    description:
      "A two-tier cryptographic data vault that replaced credential sharing over chat. Shelves and pages organise team knowledge while secrets sit behind envelope encryption, tiered access and full audit trails.",
    technologies: ["Next.js", "NestJS", "PostgreSQL", "Envelope Encryption", "RBAC"],
    images: ["/projects/vault/1.png", "/projects/vault/2.png"],
    featured: true,
  },
  {
    id: "plh-connect-app",
    title: "PLH Connect",
    category: "Cloud Apps",
    role: "Lead Engineer",
    description:
      "A multi-tenant travel agency CRM covering leads, bookings, itineraries, quotations, invoices and payments - with per-tenant databases, centralised identity and Redis-backed pagination for large datasets.",
    technologies: ["Next.js", "NestJS", "Multi-tenancy", "Redis", "RBAC"],
    images: ["/projects/plh-connect/application.png"],
    liveUrl: "https://home.travelcrm.cfd/",
    featured: true,
  },
  {
    id: "tecnnovates-portal",
    title: "Tecnnovates Management Portal",
    category: "Cloud Apps",
    role: "Lead Engineer",
    description:
      "The internal admin platform behind the company site - contact request triage, testimonial collection and publishing, and career postings, all from a single role-aware dashboard.",
    technologies: ["Next.js", "REST API", "Dashboard UI", "Role-based Access"],
    images: ["/projects/tecnnovates/management.png"],
    featured: true,
  },
  {
    id: "optiomax",
    title: "Optiomax",
    category: "Cloud Apps",
    role: "Associated",
    description:
      "A commercial optimisation platform I contributed to as part of the engineering team, working across application features and delivery.",
    technologies: ["Web Platform", "Team Delivery"],
    liveUrl: "https://optiomax.com/",
  },
  {
    id: "pharmacy-is",
    title: "Pharmacy Information System",
    category: "Cloud Apps",
    role: "Final Year Project · UOM",
    description:
      "medFind.lk - a pharmacy information system connecting patients with nearby pharmacies, covering medicine availability, stock management and pharmacy administration.",
    technologies: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    codeUrl: "https://github.com/sachinkaru123/medFind.lk-front-UOM-Final-Project",
  },
  {
    id: "tgl-management",
    title: "TGL Management App",
    category: "Cloud Apps",
    role: "Associated",
    description:
      "A business management application built with the team, covering day-to-day operational workflows and internal reporting.",
    technologies: ["Web Platform", "Team Delivery"],
  },

  // ── Tools ─────────────────────────────────────────────────────────────────
  {
    id: "landrop",
    title: "LANdrop",
    category: "Tools",
    role: "Creator",
    description:
      "Zero-config file sharing across a local network. Drop any file and every device on the LAN can download it instantly from a single Go binary - no accounts, no cloud, no internet round trip.",
    technologies: ["Go", "HTTP Server", "LAN Discovery", "Vanilla JS"],
    images: ["/projects/lan-drop/1.png"],
    codeUrl: "https://github.com/sachinkaru123/LAN-File-Share---GoLang",
    featured: true,
  },
  {
    id: "file-tree-scanner",
    title: "FileTree Scanner",
    category: "Tools",
    role: "Creator",
    description:
      "A desktop and CLI utility that walks any directory and exports a clean tree - with depth limits, file sizes and smart exclusions for node_modules, build output, caches and system files.",
    technologies: ["Go", "Desktop GUI", "CLI"],
    images: [
      "/projects/tree-scanner/2.jpeg",
      "/projects/tree-scanner/1781430511863.jpeg",
      "/projects/tree-scanner/3.jpeg",
      "/projects/tree-scanner/4.jpeg",
      "/projects/tree-scanner/5-cli.jpeg",
    ],
    codeUrl: "https://github.com/sachinkaru123/directory-tree-scanner",
  },
  {
    id: "work-tracer",
    title: "Work Tracer",
    category: "Tools",
    role: "Creator",
    description:
      "A focus and time tracking app with idle detection, custom task sessions, a focus calendar and reports - a Go backend serving a lightweight HTML and CSS interface.",
    technologies: ["Go", "HTML", "CSS", "Idle Detection"],
    images: ["/projects/work-tracker/1.jpeg", "/projects/work-tracker/2.jpeg", "/projects/work-tracker/3.jpeg"],
    codeUrl: "https://github.com/sachinkaru123/worktracker",
  },
  {
    id: "scraper-studio",
    title: "Scraper Studio",
    category: "Tools",
    role: "Creator",
    description:
      "A desktop data scraping workbench. Paste a curl command or drive a real browser, then tune pagination, concurrency, delays and retries while watching a live log and previewing structured results before export.",
    technologies: ["Electron", "Playwright", "HTML", "Node.js"],
    images: ["/projects/scrapper/1.png"],
  },

  // ── Websites ──────────────────────────────────────────────────────────────
  {
    id: "tecnnovates-web",
    title: "Tecnnovates Company Website",
    category: "Websites",
    role: "Lead Engineer",
    description:
      "The public face of Tecnnovates - a product, service and industry showcase with an animated dashboard hero, structured content sections and a lead capture flow wired into the management portal.",
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion", "SEO"],
    images: ["/projects/tecnnovates/1.png"],
    liveUrl: "https://tecnnovates.com/",
  },
  {
    id: "plh-connect-web",
    title: "PLH Connect Website",
    category: "Websites",
    role: "Lead Engineer",
    description:
      "The marketing site and conversion funnel for the PLH Connect platform, covering features, how-it-works and free trial sign-up.",
    technologies: ["Next.js", "Tailwind CSS", "Landing Page"],
    images: ["/projects/plh-connect/website.png"],
    liveUrl: "https://home.travelcrm.cfd/",
  },
  {
    id: "tvc",
    title: "Travelco Visa Centre",
    category: "Websites",
    role: "Developer",
    description:
      "A visa services site with searchable visa types by country, enquiry handling and appointment booking, built and customised on WordPress.",
    technologies: ["WordPress", "PHP", "Custom Theme"],
    images: ["/projects/tvc/1.png"],
    liveUrl: "https://tvc.lk",
  },
  {
    id: "finegreen",
    title: "Finegreen International",
    category: "Websites",
    role: "Developer",
    description:
      "A corporate site for a sustainable coconut products exporter - product catalogue, blog and appointment booking, delivered on WordPress.",
    technologies: ["WordPress", "PHP", "Elementor"],
    images: ["/projects/finegreen/1.png"],
    liveUrl: "https://finegreeninternational.com/",
  },
]

const categoryIcons = {
  "Cloud Apps": HiCloud,
  Tools: HiTerminal,
  Websites: HiGlobeAlt,
}

const categories = ["All", "Featured", "Cloud Apps", "Tools", "Websites"]

const INITIAL_COUNT = 6

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [showAll, setShowAll] = useState(false)
  const [lightbox, setLightbox] = useState(null) // { projectId, index }

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects
    if (activeCategory === "Featured") return projects.filter((project) => project.featured)
    return projects.filter((project) => project.category === activeCategory)
  }, [activeCategory])

  const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, INITIAL_COUNT)
  const hiddenCount = filteredProjects.length - visibleProjects.length

  const handleCategoryChange = (category) => {
    setActiveCategory(category)
    setShowAll(false)
  }

  const lightboxProject = lightbox ? projects.find((project) => project.id === lightbox.projectId) : null

  const stepLightbox = (step) => {
    setLightbox((current) => {
      if (!current) return current
      const project = projects.find((item) => item.id === current.projectId)
      const total = project?.images?.length ?? 0
      if (total === 0) return current
      return { ...current, index: (current.index + step + total) % total }
    })
  }

  useEffect(() => {
    if (!lightbox) return

    const handleKey = (event) => {
      if (event.key === "Escape") setLightbox(null)
      if (event.key === "ArrowRight") stepLightbox(1)
      if (event.key === "ArrowLeft") stepLightbox(-1)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", handleKey)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKey)
    }
  }, [lightbox])

  return (
    <section id="projects" className="py-20 lg:py-32 bg-secondary/5">
      {/* How I build solutions */}
      <Process />

      {/* Featured problems & solutions */}
      <CaseStudies />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-widest uppercase mb-4">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Cloud platforms, developer tools and production websites - built end to end, from architecture and APIs to
            the interface people actually use.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category
            const count =
              category === "All"
                ? projects.length
                : category === "Featured"
                  ? projects.filter((project) => project.featured).length
                  : projects.filter((project) => project.category === category).length

            return (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                aria-pressed={isActive}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                  isActive
                    ? "text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-primary"
                  />
                )}
                <span className="relative flex items-center gap-2">
                  {category}
                  <span className={`text-xs tabular-nums ${isActive ? "opacity-70" : "text-muted-foreground"}`}>
                    {count}
                  </span>
                </span>
              </button>
            )
          })}
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => {
              const CategoryIcon = categoryIcons[project.category] ?? HiCode
              const shots = project.images?.length ?? 0

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5, delay: Math.min(index, 5) * 0.06 }}
                  viewport={{ once: true, margin: "-60px" }}
                  className="group flex flex-col bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/40 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Preview */}
                  <div className="relative overflow-hidden h-48 bg-muted">
                    {shots > 0 ? (
                      <img
                        src={project.images[0]}
                        alt={`${project.title} screenshot`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-primary/10 via-secondary to-accent">
                        <CategoryIcon className="w-9 h-9 text-primary/60" />
                        <span className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">
                          {project.category}
                        </span>
                      </div>
                    )}

                    {/* Hover actions */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                      {shots > 0 && (
                        <button
                          onClick={() => setLightbox({ projectId: project.id, index: 0 })}
                          aria-label={`View ${project.title} screenshots`}
                          className="bg-primary text-primary-foreground p-3 rounded-full hover:bg-primary/90 transition-colors"
                        >
                          <HiPhotograph className="w-5 h-5" />
                        </button>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          aria-label={`Open ${project.title} live site`}
                          className="bg-secondary text-secondary-foreground p-3 rounded-full hover:bg-accent transition-colors"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <HiExternalLink className="w-5 h-5" />
                        </a>
                      )}
                      {project.codeUrl && (
                        <a
                          href={project.codeUrl}
                          aria-label={`View ${project.title} source code`}
                          className="bg-secondary text-secondary-foreground p-3 rounded-full hover:bg-accent transition-colors"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <HiCode className="w-5 h-5" />
                        </a>
                      )}
                    </div>

                    {project.featured && (
                      <span className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                        Featured
                      </span>
                    )}

                    {shots > 1 && (
                      <span className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/60 text-white px-2 py-1 rounded-full text-xs font-medium backdrop-blur-sm">
                        <HiPhotograph className="w-3.5 h-3.5" />
                        {shots}
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex flex-col flex-1 p-6">
                    <div className="flex items-center gap-2 mb-3 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-semibold tracking-wide uppercase text-primary">
                        <CategoryIcon className="w-3.5 h-3.5" />
                        {project.category}
                      </span>
                      {project.role && (
                        <>
                          <span className="text-border">•</span>
                          <span className="text-muted-foreground">{project.role}</span>
                        </>
                      )}
                    </div>

                    <h3 className="text-xl font-semibold text-foreground mb-2 text-balance group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-5 leading-relaxed">{project.description}</p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-5 mt-auto">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-secondary text-secondary-foreground rounded text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-border">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <HiExternalLink className="w-4 h-4" />
                          Live Site
                        </a>
                      )}
                      {project.codeUrl && (
                        <a
                          href={project.codeUrl}
                          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <HiCode className="w-4 h-4" />
                          Source Code
                        </a>
                      )}
                      {shots > 0 && (
                        <button
                          onClick={() => setLightbox({ projectId: project.id, index: 0 })}
                          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
                        >
                          <HiPhotograph className="w-4 h-4" />
                          Screenshots
                        </button>
                      )}
                      {!project.liveUrl && !project.codeUrl && shots === 0 && (
                        <span className="text-sm text-muted-foreground italic">Private / client project</span>
                      )}
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {/* Show more / less */}
        {filteredProjects.length > INITIAL_COUNT && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button
              onClick={() => setShowAll((current) => !current)}
              className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              {showAll ? "Show Less" : `View All Projects (${hiddenCount} more)`}
            </button>
          </motion.div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${lightboxProject.title} screenshots`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-8"
          >
            <button
              onClick={() => setLightbox(null)}
              aria-label="Close screenshots"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <HiX className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-5xl"
            >
              <img
                key={lightboxProject.images[lightbox.index]}
                src={lightboxProject.images[lightbox.index]}
                alt={`${lightboxProject.title} screenshot ${lightbox.index + 1}`}
                className="w-full max-h-[75vh] object-contain rounded-xl shadow-2xl bg-black"
              />

              <div className="flex items-center justify-between gap-4 mt-4 text-white">
                <div className="min-w-0">
                  <p className="font-semibold truncate">{lightboxProject.title}</p>
                  <p className="text-sm text-white/60">
                    {lightboxProject.category}
                    {lightboxProject.role ? ` · ${lightboxProject.role}` : ""}
                  </p>
                </div>

                {lightboxProject.images.length > 1 && (
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      onClick={() => stepLightbox(-1)}
                      aria-label="Previous screenshot"
                      className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                    >
                      <HiChevronLeft className="w-5 h-5" />
                    </button>
                    <span className="text-sm tabular-nums text-white/70">
                      {lightbox.index + 1} / {lightboxProject.images.length}
                    </span>
                    <button
                      onClick={() => stepLightbox(1)}
                      aria-label="Next screenshot"
                      className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                    >
                      <HiChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
