"use client"

import { motion } from "framer-motion"
import { HiExternalLink, HiCode, HiEye } from "react-icons/hi"
import { useState } from "react"
import Process from "./Process"
import CaseStudies from "./CaseStudies"

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce solution built with Next.js, featuring real-time inventory management, secure payments, and an intuitive admin dashboard.",
    image: "/project-ecommerce.png",
    technologies: ["Next.js", "TypeScript", "Stripe", "PostgreSQL", "Tailwind CSS"],
    liveUrl: "#",
    codeUrl: "#",
    featured: true,
  },
  {
    id: 2,
    title: "Task Management App",
    description:
      "Collaborative project management tool with real-time updates, drag-and-drop functionality, and team collaboration features.",
    image: "/project-taskmanager.png",
    technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Material-UI"],
    liveUrl: "#",
    codeUrl: "#",
    featured: true,
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description:
      "Interactive weather application with location-based forecasts, historical data visualization, and responsive design.",
    image: "/project-weather.png",
    technologies: ["Vue.js", "Chart.js", "OpenWeather API", "Sass"],
    liveUrl: "#",
    codeUrl: "#",
    featured: false,
  },
  {
    id: 4,
    title: "Portfolio Website",
    description:
      "Personal portfolio showcasing projects and skills with smooth animations and modern design principles.",
    image: "/project-portfolio.png",
    technologies: ["Next.js", "Framer Motion", "Three.js", "Tailwind CSS"],
    liveUrl: "#",
    codeUrl: "#",
    featured: false,
  },
  {
    id: 5,
    title: "Social Media Analytics",
    description:
      "Analytics dashboard for social media metrics with data visualization and automated reporting features.",
    image: "/project-analytics.png",
    technologies: ["React", "D3.js", "Python", "FastAPI", "PostgreSQL"],
    liveUrl: "#",
    codeUrl: "#",
    featured: false,
  },
  {
    id: 6,
    title: "Learning Management System",
    description: "Educational platform with course management, progress tracking, and interactive learning modules.",
    image: "/project-lms.png",
    technologies: ["React", "Express.js", "MongoDB", "JWT", "Bootstrap"],
    liveUrl: "#",
    codeUrl: "#",
    featured: false,
  },
]

const categories = ["All", "Featured", "Web Apps", "Mobile", "Tools"]

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [filteredProjects, setFilteredProjects] = useState(projects)

  const handleCategoryChange = (category) => {
    setActiveCategory(category)
    if (category === "All") {
      setFilteredProjects(projects)
    } else if (category === "Featured") {
      setFilteredProjects(projects.filter((project) => project.featured))
    } else {
      // For demo purposes, showing all projects for other categories
      setFilteredProjects(projects)
    }
  }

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
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            A collection of projects that showcase my skills in full-stack development, UI/UX design, and
            problem-solving.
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
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-accent"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a
                    href={project.liveUrl}
                    className="bg-primary text-primary-foreground p-3 rounded-full hover:bg-primary/90 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <HiEye className="w-5 h-5" />
                  </a>
                  <a
                    href={project.codeUrl}
                    className="bg-secondary text-secondary-foreground p-3 rounded-full hover:bg-accent transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <HiCode className="w-5 h-5" />
                  </a>
                </div>
                {project.featured && (
                  <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                    Featured
                  </div>
                )}
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{project.description}</p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-secondary text-secondary-foreground rounded text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2 py-1 bg-muted text-muted-foreground rounded text-xs">
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>

                {/* Project Links */}
                <div className="flex gap-3">
                  <a
                    href={project.liveUrl}
                    className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <HiExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                  <a
                    href={project.codeUrl}
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <HiCode className="w-4 h-4" />
                    Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors">
            View All Projects
          </button>
        </motion.div>
      </div>
    </section>
  )
}
