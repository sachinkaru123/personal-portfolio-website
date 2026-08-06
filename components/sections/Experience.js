"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { HiBriefcase, HiCalendar, HiLocationMarker, HiTag } from "react-icons/hi"
import { formatPeriod } from "../../lib/duration"

const experiences = [
  {
    company: "Tecnnovates",
    logoUrl: "https://media.licdn.com/dms/image/v2/C510BAQE0pk1kj8ekFg/company-logo_200_200/company-logo_200_200/0/1630566997663?e=1787184000&v=beta&t=DcJeQVJVJLDeqjTwAm9xFRB8LozsTNM_WwDWSY59r5c",
    period: formatPeriod("12/01/2025"),
    location: "Colombo, Western Province, Sri Lanka · Remote",
    current: true,
    roles: [
      {
        title: "Software Engineer",
        type: "Full-time",
        period: formatPeriod("12/01/2025"),
        summary:
          "Full-stack developer specializing in NestJS & Next.js -building scalable CRM systems, AI-powered features, and WordPress solutions while driving end-to-end architecture, third-party integrations, and deployment.",
        points: [
          "Designed and architected a scalable CRM system from the ground up, implementing a modular architecture using NestJS (backend) and Next.js (frontend) for maintainability and scalability.",
          "Collaborated on server deployment and coordinated with external project management workflows, ensuring smooth cross-team delivery and production readiness.",
          "Developed a smart AI-integrated filter system, enhancing data discovery and user experience across the CRM platform.",
          "Integrated third-party platforms including Meta for Business APIs, enabling seamless business communication and lead management workflows within the CRM.",
        ],
        skills: "Application Engineering, Software Design and +14 skills",
      },
    ],
  },
  {
    company: "TECHNOVITY FZC-LLC",
    logoUrl: "https://media.licdn.com/dms/image/v2/D560BAQE2aYxcWksy4w/company-logo_200_200/company-logo_200_200/0/1733189609325/technovity_fzc_llc_logo?e=1787184000&v=beta&t=VDmC6IkdsPoQ2s8gENO7k9jMkm9p95YLY7UU8rAbYlY",
    period: formatPeriod("01/01/2025", "02/01/2026"),
    location: null,
    roles: [
      {
        title: "Associate Software Engineer",
        type: "Full-time",
        period: formatPeriod("01/01/2025", "02/01/2026"),
        summary: null,
        points: [
          "Designed and developed features across 3 Laravel applications and 2 Next.js frontends, including RESTful APIs, Redux-based state management, and scalable integrations.",
          "Engineered PostgreSQL stored procedures, functions, and queries optimized for data processing, reporting, and performance tuning.",
          "Built and maintained cron jobs for scheduled automation and backend workflows.",
          "Designed and implemented responsive UI components with Tailwind CSS, ensuring modern, user-friendly interfaces.",
          "Developed reusable controllers and services to improve maintainability and streamline business logic across modules.",
          "Integrated email automation, notifications, and management systems for improved communication workflows.",
          "Utilized Redis caching to enhance system performance, scalability, and reliability.",
          "Contributed to an asset management and optimization platform, focusing on efficiency, scalability, and enterprise-grade performance.",
        ],
        skills: "PHP, Application Engineering and +17 skills",
      },
    ],
  },
  {
    company: "Fiverr",
    logoUrl: "https://media.licdn.com/dms/image/v2/D4E0BAQHyYjoQyL45qA/company-logo_200_200/B4EZ.GDhzbJYAE-/0/1784660499948/fiverr_com_logo?e=1787184000&v=beta&t=sHHNZoN_vxXUIkJlZaLgpPl0SZ8h3IoysffBreIDAcM",
    period: formatPeriod("03/01/2024", "02/01/2025"),
    location: "Sri Lanka · Remote",
    roles: [
      {
        title: "Freelance Full Stack Web Developer",
        type: "Freelance",
        period: formatPeriod("03/01/2024", "02/01/2025"),
        summary: null,
        points: [
          "Designed and developed RESTful APIs and backend services to support web and mobile applications.",
          "Integrated multiple payment gateways, handling secure transactions, callbacks, and error scenarios.",
          "Built and customized WordPress websites, including theme customization, plugin integration, and performance optimizations.",
          "Developed new application features and user interfaces based on client requirements and UX considerations.",
          "Fixed production bugs and improved existing systems through refactoring and performance tuning.",
          "Collaborated with distributed freelance teams, breaking down requirements into manageable tasks and delivering features independently.",
          "Worked in both frontend-only and backend-only roles depending on project needs, ensuring smooth integration across the stack.",
          "Communicated directly with clients and team members to clarify requirements, timelines, and deliverables.",
        ],
        skills: "Website Building, Freelancing and +12 skills",
      },
    ],
  },
  {
    company: "ServerClub",
    logoUrl: "https://media.licdn.com/dms/image/v2/C560BAQH5JkNLh85k-g/company-logo_200_200/company-logo_200_200/0/1630582659211/serverclub_logo?e=1787184000&v=beta&t=Hpcw7LGC0nPvYtQPgYOo0tNlaCHqpmDc5WPuo_FNL_c",
    period: formatPeriod("08/01/2022", "12/01/2023"),
    location: "Sri Lanka",
    roles: [
      {
        title: "IT Consultant",
        type: "Full-time",
        period: formatPeriod("10/01/2023", "12/01/2023"),
        location: "Sri Lanka · On-site",
        summary: null,
        points: [
          "Researched and implemented server OS installations, configurations, and SSL setups for secure hosting environments.",
          "Consulted clients to understand requirements, prepared technical quotations, and recommended the most suitable hosting solutions.",
          "Oversaw project deployments across technologies such as Next.js, NestJS, Laravel, WordPress, and Spring Boot.",
          "Coordinated with the technical support team to assign and resolve client hosting issues effectively.",
          "Collaborated closely with company leadership to align IT solutions with business goals and client needs.",
          "Utilized cPanel and Plesk for hosting environment management and familiarized with best practices in scalability, performance, and security.",
        ],
        skills: "PHP, Site Build and +6 skills",
      },
      {
        title: "Full Stack Developer",
        type: "Full-time",
        period: formatPeriod("10/01/2022", "10/01/2023"),
        location: "Sri Lanka · Hybrid",
        summary: null,
        points: [
          "Deployed and maintained projects on Plesk and cPanel hosting environments.",
          "Developed and extended Laravel-based applications, implementing new features and business functionalities.",
          "Maintained and enhanced company web applications to support internal operations and client needs.",
          "Built a Server Cost Calculator using JavaScript, jQuery, and Bootstrap for improved cost estimation.",
          "Delivered 4+ client projects, ensuring quality, scalability, and timely delivery.",
          "Worked with RESTful APIs, CORS handling, and authentication management for secure integrations.",
          "Gained strong knowledge of Bootstrap, database management, and web application architecture.",
          "Collaborated with team members, providing support and knowledge sharing to improve project outcomes.",
        ],
        skills: "PHP, Laravel and +24 skills",
      },
      {
        title: "Full Stack Engineer",
        type: null,
        period: formatPeriod("10/01/2022", "04/01/2023"),
        summary:
          "Maintained and optimized company websites for performance, security, and responsiveness, resolving hosting and application issues to minimize downtime. Delivered 3+ client projects using Laravel and WordPress, building scalable, user-friendly solutions with Bootstrap and custom plugins.",
        points: [],
        skills: null,
      },
      {
        title: "Web Developer Internship",
        type: "Full-time",
        period: formatPeriod("08/01/2022", "02/01/2023"),
        location: "Sri Lanka",
        summary: null,
        points: [
          "Assisted in developing and maintaining Laravel PHP applications, gaining hands-on experience in backend development.",
          "Built and customized WordPress projects for clients, improving their online presence and functionality.",
          "Worked with phpMyAdmin for database management, including queries and optimizations.",
          "Utilized AJAX, jQuery, and jQuery UI to create dynamic and interactive web features.",
          "Designed responsive web pages with Bootstrap, CSS, and modern UI/UX best practices.",
          "Integrated RESTful APIs for seamless communication between frontend and backend systems.",
          "Learned and applied industry best practices in web development, version control (git), and deployment.",
        ],
        skills: null,
      },
    ],
  },
]

function RoleCard({ role, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
      viewport={{ once: true, margin: "-60px" }}
      className="group bg-card border border-border rounded-xl p-5 sm:p-6 hover:border-primary/40 hover:shadow-lg transition-all duration-300"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2">
        <h4 className="text-base sm:text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
          {role.title}
        </h4>
        {role.type && (
          <span className="px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">
            {role.type}
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground mb-4">
        <span className="flex items-center gap-1.5">
          <HiCalendar className="w-3.5 h-3.5 text-primary/70" />
          {role.period}
        </span>
        {role.location && (
          <span className="flex items-center gap-1.5">
            <HiLocationMarker className="w-3.5 h-3.5 text-primary/70" />
            {role.location}
          </span>
        )}
      </div>

      {role.summary && (
        <p className="text-sm text-foreground/80 leading-relaxed mb-4 text-pretty">{role.summary}</p>
      )}

      {role.points.length > 0 && (
        <ul className="space-y-2">
          {role.points.map((point) => (
            <li key={point} className="flex gap-2.5 text-sm text-muted-foreground leading-relaxed">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}

      {role.skills && (
        <div className="flex items-start gap-2 mt-4 pt-4 border-t border-border text-xs text-muted-foreground">
          <HiTag className="w-3.5 h-3.5 text-primary/70 shrink-0 mt-0.5" />
          <span>{role.skills}</span>
        </div>
      )}
    </motion.div>
  )
}

export default function Experience() {
  const timelineRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.8", "end 0.7"],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="experience" className="py-20 lg:py-28">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30, overflow: "hidden" }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-widest uppercase mb-4">
            Career
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Experience</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            From internship to architecting enterprise platforms -the roles that shaped how I build software.
          </p>
        </motion.div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          <div className="absolute left-5 sm:left-6 top-2 bottom-2 w-px bg-border" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-5 sm:left-6 top-2 bottom-2 w-px bg-primary origin-top"
          />

          <div className="space-y-12">
            {experiences.map((experience) => (
              <div key={experience.company} className="relative pl-14 sm:pl-20">
                {/* Company node */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  viewport={{ once: true, margin: "-80px" }}
                  className="absolute left-5 sm:left-6 -translate-x-1/2 top-1 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-background border-2 border-primary overflow-hidden shadow-sm"
                >
                  <img
                    src={experience.logoUrl || "/placeholder.svg"}
                    alt={`${experience.company} logo`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  {experience.current && (
                    <span className="absolute inset-0 rounded-full border-2 border-primary animate-ping opacity-40" />
                  )}
                </motion.div>

                {/* Company header */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true, margin: "-80px" }}
                  className="mb-5"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-foreground">{experience.company}</h3>
                    {experience.current && (
                      <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                        Current
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground mt-1">
                    <span className="flex items-center gap-1.5">
                      <HiBriefcase className="w-4 h-4 text-primary/70" />
                      {experience.period}
                    </span>
                    {experience.location && (
                      <span className="flex items-center gap-1.5">
                        <HiLocationMarker className="w-4 h-4 text-primary/70" />
                        {experience.location}
                      </span>
                    )}
                  </div>
                </motion.div>

                {/* Roles */}
                <div className="space-y-4">
                  {experience.roles.map((role, roleIndex) => (
                    <RoleCard key={role.title} role={role} delay={roleIndex * 0.08} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
