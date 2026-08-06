"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { HiCode, HiLightBulb, HiUsers } from "react-icons/hi"

const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "PostgreSQL",
  "Laravel",
  "AWS",
  "Docker",
  "Git",
  "Figma",
  "Go",
  "NestJS",
  "Tailwind CSS",
  "Framer Motion",
  "Three.js",
  "Redux",
  "Redis",
  "WordPress",
  "BullMQ"
]

const skillRows = [
  skills.filter((_, i) => i % 2 === 0),
  skills.filter((_, i) => i % 2 === 1),
]

function SkillMarquee({ items, reverse = false, duration = "40s" }) {
  return (
    <div className="marquee">
      <div
        className={`marquee-track ${reverse ? "marquee-track-reverse" : ""}`}
        style={{ "--marquee-duration": duration }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex gap-2 pr-2" aria-hidden={copy === 1}>
            {items.map((skill) => (
              <span
                key={skill}
                className="whitespace-nowrap px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-medium hover:bg-accent transition-colors cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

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
    <section id="about" className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">          {/* Left column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative mx-auto w-full max-w-[16rem] sm:max-w-xs md:max-w-sm lg:max-w-[28rem] xl:max-w-[32rem]"
          >
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 p-2 sm:p-4 md:p-6">
          <Image
            src="/sachinkarunarathna.png"
            alt="Sachin Karunarathna"
            fill
            sizes="(min-width: 1280px) 32rem, (min-width: 1024px) 28rem, (min-width: 768px) 24rem, (min-width: 640px) 20rem, 16rem"
            className="rounded-xl object-cover object-center"
            priority
          />
        </div>

          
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
                <p className="text-lg font-medium text-foreground/90">
                  Software Engineer specializing in full-stack development with a Bachelor of Information Technology from the University of Moratuwa.
                </p>
                
                <p>
                  I build robust web applications using best technologies there is.
                </p>

                <p>
                  I transform ideas into scalable solutions, combining technical precision with creative problem-solving. My experience spans freelance projects and enterprise environments, always focusing on clean code and exceptional user experiences.
                </p>
              </div>
            </div>            {/* Highlights */}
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
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="space-y-2"
              >
                <SkillMarquee items={skillRows[0]} duration="38s" />
                <SkillMarquee items={skillRows[1]} duration="45s" reverse />
              </motion.div>
            </div>
          </motion.div>
        </div>

        
      </div>
    </section>
  )
}
