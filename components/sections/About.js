"use client"

import { motion } from "framer-motion"
import { HiCode, HiLightBulb, HiUsers } from "react-icons/hi"

const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "PostgreSQL",
  "MongoDB",
  "AWS",
  "Docker",
  "Git",
  "Figma",
]

const highlights = [
  {
    icon: HiCode,
    title: "Full-Stack Development",
    description: "Building end-to-end applications with modern technologies and best practices.",
  },
  {
    icon: HiLightBulb,
    title: "Problem Solving",
    description: "Turning complex challenges into elegant, scalable solutions.",
  },
  {
    icon: HiUsers,
    title: "Collaboration",
    description: "Working closely with cross-functional teams to deliver exceptional products.",
  },
]

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 p-8 flex items-center justify-center">
              {/* TODO: Replace with actual profile image */}
              <img src="/software-engineer-headshot.png" alt="Profile" className="w-full h-full object-cover rounded-xl" />
            </div>

            {/* Floating elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
              className="absolute -top-4 -right-4 bg-primary text-primary-foreground p-4 rounded-xl shadow-lg"
            >
              <HiCode className="w-6 h-6" />
            </motion.div>
          </motion.div>

          {/* Right column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">About Me</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  I'm a passionate software engineer with over 5 years of experience crafting digital experiences that
                  make a difference. My journey began with a curiosity about how things work, which led me to pursue
                  Computer Science and eventually specialize in full-stack development.
                </p>
                <p>
                  Currently, I'm a Senior Frontend Engineer at{" "}
                  <span className="text-primary font-medium">TechCorp</span>, where I lead the development of
                  user-facing applications that serve millions of users worldwide. I'm particularly passionate about
                  accessibility, performance optimization, and creating intuitive user experiences.
                </p>
                <p>
                  When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects,
                  or sharing knowledge through technical writing and mentoring.
                </p>
              </div>
            </div>

            {/* Highlights */}
            <div className="grid gap-6">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={highlight.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4 p-4 rounded-lg bg-card border border-border hover:bg-accent/50 transition-colors"
                >
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <highlight.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{highlight.title}</h3>
                    <p className="text-sm text-muted-foreground">{highlight.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Skills */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Technologies I work with</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-medium hover:bg-accent transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
