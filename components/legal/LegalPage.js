"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { useDispatch, useSelector } from "react-redux"
import { HiArrowLeft, HiMail, HiMoon, HiSun } from "react-icons/hi"
import ReduxProvider from "../providers/ReduxProvider"
import ThemeProvider from "../providers/ThemeProvider"
import { toggleTheme } from "../../redux/slices/uiSlice"

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")

function ThemeToggle() {
  const theme = useSelector((state) => state.ui.theme)
  const dispatch = useDispatch()

  return (
    <button
      onClick={() => dispatch(toggleTheme())}
      aria-label="Toggle theme"
      className="p-2 rounded-lg bg-secondary text-secondary-foreground hover:bg-accent transition-colors"
    >
      {theme === "dark" ? <HiSun className="w-5 h-5" /> : <HiMoon className="w-5 h-5" />}
    </button>
  )
}

function LegalPageBody({ title, description, updated, sections }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            <HiArrowLeft className="w-4 h-4" />
            Back to portfolio
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-widest uppercase mb-4">
            Legal
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">{title}</h1>
          <p className="text-lg text-muted-foreground text-pretty max-w-3xl">{description}</p>
          <p className="text-sm text-muted-foreground mt-4">Last updated: {updated}</p>
        </motion.div>

        <div className="grid lg:grid-cols-[220px_1fr] gap-10">
          {/* Table of contents */}
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-24">
              <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-3">
                On this page
              </p>
              <ol className="space-y-2 border-l border-border">
                {sections.map((section, index) => (
                  <li key={section.heading}>
                    <a
                      href={`#${slugify(section.heading)}`}
                      className="block -ml-px pl-4 border-l border-transparent hover:border-primary text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <span className="tabular-nums opacity-60 mr-1.5">{index + 1}.</span>
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          {/* Content */}
          <article className="space-y-10">
            {sections.map((section, index) => (
              <motion.section
                key={section.heading}
                id={slugify(section.heading)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true, margin: "-60px" }}
                className="scroll-mt-24"
              >
                <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-4 flex items-baseline gap-3">
                  <span className="text-primary/40 text-base tabular-nums font-bold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.heading}
                </h2>

                <div className="space-y-4">
                  {section.body?.map((paragraph) => (
                    <p key={paragraph} className="text-muted-foreground leading-relaxed text-pretty">
                      {paragraph}
                    </p>
                  ))}

                  {section.list && (
                    <ul className="space-y-2.5">
                      {section.list.map((item) => (
                        <li key={item} className="flex gap-3 text-muted-foreground leading-relaxed">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" />
                          <span className="text-pretty">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.footnote && (
                    <p className="text-sm text-foreground/80 bg-primary/5 border border-border rounded-xl p-4 text-pretty">
                      {section.footnote}
                    </p>
                  )}
                </div>
              </motion.section>
            ))}

            {/* Contact card */}
            <div className="bg-card border border-border rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-foreground mb-2">Questions about this page?</h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                Reach out any time and I will get back to you, usually within 24 hours.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="mailto:sachinkaru.tm@gmail.com"
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                  <HiMail className="w-4 h-4" />
                  sachinkaru.tm@gmail.com
                </a>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-accent transition-colors"
                >
                  Contact section
                </Link>
              </div>
            </div>
          </article>
        </div>
      </main>

      {/* Slim footer */}
      <footer className="border-t border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Sachin Karunarathna. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default function LegalPage(props) {
  return (
    <ReduxProvider>
      <ThemeProvider>
        <LegalPageBody {...props} />
      </ThemeProvider>
    </ReduxProvider>
  )
}
