"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import {
  HiAcademicCap,
  HiBadgeCheck,
  HiCalendar,
  HiCode,
  HiBookOpen,
  HiSparkles,
  HiIdentification,
} from "react-icons/hi"
import { resolveIcon } from "../../lib/icons"

const defaultEducation = [
  {
    icon: HiAcademicCap,
    logoUrl: null,
    school: "University of Moratuwa",
    degree: "Bachelor of Information Technology, Computer Software Engineering",
    period: "Dec 2020 – Jun 2024",
    highlight: true,
    paragraphs: [
      "Graduated with a degree in Bachelor of Information Technology, specializing in cutting-edge software development and research.",
      "Conducted in-depth research on multi-tenancy architecture, exploring efficient methods for scalable application design and implementation. As part of my academic project, I developed a comprehensive platform to streamline the management of pharmacies  enabling users to find medicines efficiently while incorporating the latest technologies for inventory management and real-time updates.",
      "This experience enhanced my skills in full-stack development, cloud computing, and database optimization, laying a strong foundation for solving real-world challenges with innovative solutions.",
    ],
    skills: "Back-End Web Development, Software Deployment, +17 skills",
  },
  {
    icon: HiCode,
    logoUrl: null,
    school: "University of Moratuwa",
    degree: "Full Stack Developer in Python, Information Technology",
    period: "Jun 2022 – Dec 2022",
    paragraphs: [
      "Completed a Full Stack Developer course covering Python, HTML, CSS, JavaScript, web application development, cloud application fundamentals, data security, databases, APIs, version control, and software development best practices.",
      "Built practical projects while gaining hands-on experience in developing secure, scalable, and responsive web applications using modern development tools and technologies.",
    ],
    skills: null,
  },
  {
    icon: HiBookOpen,
    logoUrl: null,
    school: "Kandegedara Central School",
    degree: "GCE Advanced Level - Technology Stream",
    period: "2015 – 2018",
    paragraphs: [
      "Completed the GCE Advanced Level in the Technology Stream, building a strong foundation in Engineering Technology, Information and Communication Technology (ICT), problem-solving, analytical thinking, and technical concepts that prepared me for higher studies and a career in software engineering.",
    ],
    skills: null,
  },
  {
    icon: HiSparkles,
    logoUrl: null,
    school: "Uva College, Badulla",
    degree: "Primary & Secondary Education - GCE Ordinary Level",
    period: "Jan 2004 – Dec 2015",
    paragraphs: [
      "Completed my primary and secondary education at this school, studying from Primary Grade through the GCE Ordinary Level (O/L). This period provided a strong academic foundation while fostering discipline, teamwork, leadership, and personal growth through both academic and extracurricular activities.",
    ],
    skills: null,
  },
]

const defaultCertifications = [
  {
    title: "Bachelor of Information Technology",
    issuer: "University of Moratuwa",
    issued: "Issued Jan 2024",
    credentialId: null,
  },
  {
    title: "AWS Essentials: A Complete Beginner's Guide",
    issuer: "Udemy",
    issued: "Issued Dec 2025",
    credentialId: "UC-5bff5904-fa46-4c04-95d4-994900966e3c",
  },
  {
    title: "Server-Side Web Programming",
    issuer: "University of Moratuwa",
    issued: "Issued Jan 2024",
    credentialId: "g3skhmcR4m",
  },
  {
    title: "Front-End Web Development",
    issuer: "University of Moratuwa",
    issued: "Issued Dec 2023",
    credentialId: "Front-End_Web_Development_E-Certificate",
  },
  {
    title: "Web Design For Beginners",
    issuer: "University of Moratuwa",
    issued: "Issued Nov 2022",
    credentialId: "isrv5ZL5xz",
  },
  {
    title: "Python for Beginners",
    issuer: "University of Moratuwa",
    issued: "Issued Sep 2022",
    credentialId: "FjrqqFCXyn",
  },
]

export default function Education({ education = defaultEducation, certifications = defaultCertifications }) {
  const timeline = education.map((item) => ({ ...item, icon: resolveIcon(item.icon, HiAcademicCap) }))
  const timelineRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.8", "end 0.7"],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="education" className="py-20 lg:py-28 overflow-x-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-widest uppercase mb-4">
            Academics
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Education &amp; Certifications</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            The academic grounding behind the engineering -from primary school in Badulla to a BIT from the University
            of Moratuwa.
          </p>
        </motion.div>

        {/* Education timeline */}
        <div ref={timelineRef} className="relative mb-20">
          <div className="absolute left-5 sm:left-6 top-2 bottom-2 w-px bg-border" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-5 sm:left-6 top-2 bottom-2 w-px bg-primary origin-top"
          />

          <div className="space-y-6">
            {timeline.map((item, index) => (
              <div key={`${item.school}-${item.period}`} className="relative pl-14 sm:pl-20">
                {/* Node */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  viewport={{ once: true, margin: "-80px" }}
                  className="absolute left-5 sm:left-6 -translate-x-1/2 top-5 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-background border-2 border-primary overflow-hidden flex items-center justify-center shadow-sm"
                >
                  {item.logoUrl ? (
                    <img
                      src={item.logoUrl}
                      alt={`${item.school} logo`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <item.icon className="w-5 h-5 text-primary" />
                  )}
                </motion.div>

                {/* Card */}
                <motion.div
                  initial={{ opacity: 0, x: 0 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.05, ease: "easeOut" }}
                  viewport={{ once: true}}
                  className="group relative bg-card border border-border rounded-xl p-5 sm:p-6 overflow-hidden hover:border-primary/40 hover:shadow-lg transition-all duration-300"
                >
                  {item.highlight && <span className="absolute inset-x-0 top-0 h-0.5 bg-primary/70" />}

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
                    <h3 className="text-lg sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {item.school}
                    </h3>
                    {item.highlight && (
                      <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                        Degree
                      </span>
                    )}
                  </div>

                  <p className="text-sm font-medium text-foreground/80 mb-2 text-pretty">{item.degree}</p>

                  <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground mb-4">
                    <HiCalendar className="w-3.5 h-3.5 text-primary/70" />
                    {item.period}
                  </span>

                  <div className="space-y-3">
                    {item.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-sm text-muted-foreground leading-relaxed text-pretty">
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {item.skills && (
                    <div className="flex items-start gap-2 mt-4 pt-4 border-t border-border text-xs text-muted-foreground">
                      <HiBadgeCheck className="w-3.5 h-3.5 text-primary/70 shrink-0 mt-0.5" />
                      <span>Skills: {item.skills}</span>
                    </div>
                  )}
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">Licenses &amp; Certifications</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Formal training that backs the day-to-day engineering work.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((certification, index) => (
            <motion.div
              key={certification.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              viewport={{ once: true, margin: "-60px" }}
              className="group relative flex flex-col bg-card border border-border rounded-xl p-5 overflow-hidden hover:border-primary/40 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative flex items-start gap-3 mb-3">
                <div className="bg-primary/10 p-2.5 rounded-lg shrink-0">
                  <HiBadgeCheck className="w-5 h-5 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground leading-snug text-balance group-hover:text-primary transition-colors">
                  {certification.title}
                </h4>
              </div>

              <p className="relative text-sm text-muted-foreground">{certification.issuer}</p>
              <p className="relative text-xs text-muted-foreground/80 mt-1">{certification.issued}</p>

              {certification.credentialId && (
                <div className="relative mt-auto pt-4">
                  <div className="flex items-center gap-2 pt-3 border-t border-border">
                    <HiIdentification className="w-3.5 h-3.5 text-primary/70 shrink-0" />
                    <span
                      title={certification.credentialId}
                      className="text-[11px] font-mono text-muted-foreground truncate"
                    >
                      {certification.credentialId}
                    </span>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
