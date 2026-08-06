"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import {
  HiSearch,
  HiUserGroup,
  HiTemplate,
  HiClipboardCheck,
  HiCube,
  HiSparkles,
  HiShieldCheck,
  HiLightningBolt,
  HiChartBar,
  HiRefresh,
  HiCheckCircle,
  HiAdjustments,
} from "react-icons/hi"

const phases = [
  {
    label: "01 -Discover",
    text: "Every project begins with discovering the real business challenge. I analyze the existing workflow, identify technical and operational bottlenecks, and understand how the current system is being used. I work closely with stakeholders, developers, and end users to ensure the solution addresses real-world needs rather than assumptions.",
  },
  {
    label: "02 -Design & Validate",
    text: "Once the problem is fully understood, I design and validate a solution before implementation. This includes evaluating system architecture, identifying potential risks, measuring long-term maintainability, and refining the design until it effectively solves both current and future challenges.",
  },
  {
    label: "03 -Build & Deliver",
    text: "During development, I focus on modern, scalable, and future-proof technologies. Large problems are divided into small, manageable milestones, allowing continuous feedback from clients and stakeholders throughout the development lifecycle. Every completed milestone is reviewed and validated before moving to the next.",
  },
]

const steps = [
  {
    icon: HiSearch,
    title: "Understand the complete business problem",
    points: [
      "Analyze the existing workflow and technical architecture.",
      "Identify root causes rather than only addressing symptoms.",
    ],
  },
  {
    icon: HiUserGroup,
    title: "Research and collaborate",
    points: [
      "Work with stakeholders, developers, and end users.",
      "Understand operational requirements, security concerns, and business goals.",
    ],
  },
  {
    icon: HiTemplate,
    title: "Design the solution",
    points: [
      "Create system architecture and implementation plans.",
      "Evaluate scalability, maintainability, performance, and security.",
    ],
  },
  {
    icon: HiClipboardCheck,
    title: "Validate before building",
    points: [
      "Review the proposed solution against real business scenarios.",
      "Refine the architecture until it delivers measurable improvements.",
    ],
  },
  {
    icon: HiCube,
    title: "Build incrementally",
    points: [
      "Break complex projects into manageable milestones.",
      "Deliver continuously, gather feedback, and improve throughout development.",
    ],
  },
  {
    icon: HiSparkles,
    title: "Deliver future-ready software",
    points: [
      "Implement clean architecture, secure design, and scalable infrastructure.",
      "Optimize performance while ensuring long-term maintainability.",
    ],
  },
]

const highlights = [
  {
    icon: HiTemplate,
    title: "Clean Architecture",
    description: "Clear boundaries and separation of concerns, so the codebase stays easy to reason about as it grows.",
  },
  {
    icon: HiShieldCheck,
    title: "Secure by Design",
    description: "Security and operational requirements are considered during design, not patched in after release.",
  },
  {
    icon: HiChartBar,
    title: "Built to Scale",
    description: "Infrastructure and data models chosen to handle tomorrow's load, not just today's traffic.",
  },
  {
    icon: HiLightningBolt,
    title: "Performance Focused",
    description: "Bottlenecks are measured and optimized rather than guessed, without sacrificing readability.",
  },
  {
    icon: HiRefresh,
    title: "Continuous Feedback",
    description: "Short milestones keep stakeholders informed and let direction change before it becomes expensive.",
  },
  {
    icon: HiAdjustments,
    title: "Long-Term Maintainability",
    description: "Documented decisions and consistent patterns so the next engineer ships confidently on day one.",
  },
]

export default function Process() {
  const timelineRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.85", "end 0.6"],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 lg:mb-32">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 , overflow: "hidden"}}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-widest uppercase mb-4">
          Process
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-5">How I Build Solutions</h2>
        <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
          I believe successful software isn&apos;t built by writing code first -it&apos;s built by{" "}
          <span className="text-foreground font-semibold">understanding the problem completely.</span>
        </p>
      </motion.div>

      {/* Phase cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-20">
        {phases.map((phase, index) => (
          <motion.div
            key={phase.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.12 }}
            viewport={{ once: true }}
            className="group relative bg-card border border-border rounded-xl p-6 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            <span className="absolute inset-x-0 top-0 h-0.5 bg-primary/60 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
            <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">{phase.label}</p>
            <p className="text-sm text-muted-foreground leading-relaxed">{phase.text}</p>
          </motion.div>
        ))}
      </div>

      {/* Engineering process timeline */}
      <motion.h3
        initial={{ opacity: 0, y: 20, overflow: "hidden" }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-2xl sm:text-3xl font-bold text-foreground text-center mb-12"
      >
        My Engineering Process
      </motion.h3>

      <div ref={timelineRef} className="relative">
        {/* Rail */}
        <div className="absolute left-5 lg:left-1/2 lg:-translate-x-1/2 top-2 bottom-2 w-px bg-border" />
        <motion.div
          style={{ scaleY: lineScale }}
          className="absolute left-5 lg:left-1/2 lg:-translate-x-1/2 top-2 bottom-2 w-px bg-primary origin-top"
        />

        <div className="space-y-8 lg:space-y-4">
          {steps.map((step, index) => {
            const isRight = index % 2 === 1
            return (
              <div key={step.title} className="relative lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
                {/* Node */}
                <motion.div
                  initial={{ scale: 0, opacity: 0, overflow: "hidden" }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  className="absolute left-5 lg:left-1/2 -translate-x-1/2 top-6 z-10 w-10 h-10 rounded-full bg-background border-2 border-primary flex items-center justify-center shadow-sm"
                >
                  <step.icon className="w-4 h-4 text-primary" />
                </motion.div>

                {/* Card */}
                <motion.div
                  initial={{ opacity: 0, x: isRight ? 40 : -40, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  viewport={{ once: true, margin: "-80px" }}
                  className={`group ml-14 lg:ml-0 bg-card border border-border rounded-xl p-6 hover:border-primary/40 hover:shadow-lg transition-all duration-300 ${
                    isRight ? "lg:col-start-2" : "lg:col-start-1 lg:text-right"
                  }`}
                >
                  <div className={`flex items-baseline gap-3 mb-3 ${isRight ? "" : "lg:flex-row-reverse"}`}>
                    <span className="text-3xl font-bold text-primary/20 leading-none tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h4 className="text-base sm:text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {step.title}
                    </h4>
                  </div>
                  <ul className="space-y-2">
                    {step.points.map((point) => (
                      <li
                        key={point}
                        className={`flex gap-2.5 text-sm text-muted-foreground leading-relaxed ${
                          isRight ? "" : "lg:flex-row-reverse lg:text-right"
                        }`}
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Engineering Highlights */}
      <div className="mt-20 lg:mt-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">Engineering Highlights</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            The principles that stay constant across every project, regardless of stack or team size.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {highlights.map((highlight, index) => (
            <motion.div
              key={highlight.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              viewport={{ once: true, margin: "-60px" }}
              className="group relative bg-card border border-border rounded-xl p-6 overflow-hidden hover:border-primary/40 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative flex items-center gap-3 mb-3">
                <div className="bg-primary/10 p-2.5 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <highlight.icon className="w-5 h-5 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {highlight.title}
                </h4>
              </div>
              <p className="relative text-sm text-muted-foreground leading-relaxed">{highlight.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Closing line */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          viewport={{ once: true }}
          className="mt-8 flex items-center justify-center gap-3 text-sm text-muted-foreground text-center"
        >
          <HiCheckCircle className="w-5 h-5 text-primary shrink-0" />
          <span>Every milestone reviewed and validated before moving to the next.</span>
        </motion.div>
      </div>
    </div>
  )
}
