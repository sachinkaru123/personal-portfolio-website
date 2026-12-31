"use client"

import { motion } from "framer-motion"
import {
  HiExclamation,
  HiLightBulb,
  HiTrendingUp,
  HiLockClosed,
  HiOfficeBuilding,
  HiLightningBolt,
} from "react-icons/hi"
import { resolveIcon } from "../../lib/icons"

const defaultCaseStudies = [
  {
    icon: HiLockClosed,
    tag: "Security & Platform",
    title: "Enterprise Credential Vault & Knowledge Platform",
    challenge:
      "Development teams shared infrastructure credentials through chat applications and direct messages. This created security risks, inconsistent access control, limited auditing, and increased the likelihood of credential leakage.",
    solutionIntro:
      "I analyzed the complete workflow and designed a secure internal platform that combines a collaborative knowledge base with an enterprise credential vault.",
    solutionPoints: [
      "Two-tier envelope encryption for sensitive secrets",
      "Encryption at rest for stored credentials",
      "Role-based and tiered access control",
      "Centralized credential management",
      "Integrated documentation and knowledge sharing",
      "Secure access without exposing credentials through messaging platforms",
    ],
    impact:
      "The platform eliminated insecure credential sharing, significantly improved security, simplified access management, and provided a scalable foundation for securely managing sensitive operational information across the organization.",
  },
  {
    icon: HiOfficeBuilding,
    tag: "Architecture",
    title: "Multi-Tenant Platform Architecture",
    challenge:
      "A licensed enterprise application required each customer to host its own database for security and compliance. The existing architecture also restricted users to a single tenant per email address, creating operational limitations for organizations managing multiple environments.",
    solutionIntro:
      "I designed and implemented a scalable multi-tenant architecture with a centralized identity and tenant management layer.",
    solutionPoints: [
      "Centralized authentication with tenant resolution",
      "Multi-tenant request interception",
      "Support for multiple tenant access using a single user account",
      "Secure storage of tenant credentials using strong cryptographic encryption",
      "Server hardening and enhanced access control",
      "Improved tenant isolation while maintaining centralized management",
    ],
    impact:
      "The new architecture removed previous tenant limitations, strengthened security, simplified user management, and created a scalable foundation capable of supporting future enterprise growth.",
  },
  {
    icon: HiLightningBolt,
    tag: "Performance",
    title: "High-Performance Pagination with Intelligent Redis Caching",
    challenge:
      "Users experienced noticeable delays when navigating large datasets because every page request triggered a new database query.",
    solutionIntro:
      "I designed a predictive caching strategy using Redis. Instead of caching only the current page, the system intelligently preloaded the previous, current, and next page.",
    solutionPoints: [
      "Predictive preloading of previous, current, and next pages",
      "Cached results served instantly whenever available",
      "Background services continuously refreshing surrounding pages",
      "Automated cache invalidation to remove unused Redis keys",
      "Efficient memory usage without compromising data consistency",
    ],
    impact:
      "The solution dramatically reduced database load, minimized response times during pagination, and delivered a significantly smoother user experience for large datasets without compromising data consistency.",
  },
]

export default function CaseStudies({ caseStudies = defaultCaseStudies }) {
  const studies = caseStudies.map((study) => ({ ...study, icon: resolveIcon(study.icon) }))

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 lg:mb-32">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-widest uppercase mb-4">
          Case Studies
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Featured Problems &amp; Solutions</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
          Real engineering challenges, the decisions behind each solution, and the impact they delivered.
        </p>
      </motion.div>

      <div className="space-y-8">
        {studies.map((study, index) => (
          <motion.article
            key={study.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, margin: "-80px" }}
            className="group relative bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/40 hover:shadow-xl transition-all duration-500"
          >
            {/* Accent bar */}
            <span className="absolute inset-y-0 left-0 w-1 bg-primary/70 scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-500" />

            {/* Card header */}
            <div className="flex flex-wrap items-center gap-4 p-6 sm:p-8 border-b border-border">
              <div className="bg-primary/10 p-3 rounded-xl shrink-0">
                <study.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-xs font-semibold tracking-widest uppercase text-primary">{study.tag}</span>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground text-balance mt-1">{study.title}</h3>
              </div>
              <span className="text-4xl sm:text-5xl font-bold text-primary/10 leading-none tabular-nums select-none">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            {/* Challenge + Solution */}
            <div className="grid lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x divide-border">
              {/* Challenge */}
              <div className="lg:col-span-2 p-6 sm:p-8">
                <div className="flex items-center gap-2 mb-3">
                  <HiExclamation className="w-4 h-4 text-destructive" />
                  <h4 className="text-sm font-semibold tracking-wide uppercase text-foreground">Challenge</h4>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{study.challenge}</p>
              </div>

              {/* Solution */}
              <div className="lg:col-span-3 p-6 sm:p-8">
                <div className="flex items-center gap-2 mb-3">
                  <HiLightBulb className="w-4 h-4 text-primary" />
                  <h4 className="text-sm font-semibold tracking-wide uppercase text-foreground">Solution</h4>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{study.solutionIntro}</p>
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                  {study.solutionPoints.map((point, pointIndex) => (
                    <motion.li
                      key={point}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: pointIndex * 0.06 }}
                      viewport={{ once: true, margin: "-40px" }}
                      className="flex gap-2.5 text-sm text-muted-foreground leading-relaxed"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" />
                      <span>{point}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Impact */}
            <div className="bg-primary/5 border-t border-border p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-3">
                <HiTrendingUp className="w-4 h-4 text-primary" />
                <h4 className="text-sm font-semibold tracking-wide uppercase text-foreground">Impact</h4>
              </div>
              <p className="text-sm sm:text-base text-foreground/80 leading-relaxed text-pretty">{study.impact}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  )
}
