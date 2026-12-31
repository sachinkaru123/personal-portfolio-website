"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { FaGithub } from "react-icons/fa"

// GitHub's own greens (light, dark); the index is the contribution level 0-4.
const LEVEL_CLASS = [
  "bg-[#ebedf0] dark:bg-[#161b22]",
  "bg-[#9be9a8] dark:bg-[#0e4429]",
  "bg-[#40c463] dark:bg-[#006d32]",
  "bg-[#30a14e] dark:bg-[#26a641]",
  "bg-[#216e39] dark:bg-[#39d353]",
]
const CELL = 11
const GAP = 3
const STEP = CELL + GAP
const DAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""]
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

// timeZone UTC: the dates are plain calendar days, and local time would shift them (and break hydration).
const formatDay = (date) =>
  new Date(date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })

export default function GithubActivity({ calendar }) {
  const scroller = useRef(null)

  // On narrow screens show the most recent weeks first, like github.com does.
  useEffect(() => {
    if (scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth
  }, [calendar])

  if (!calendar) return null

  const { user, total, weeks } = calendar
  const totalLabel = total.toLocaleString("en-US")

  // "Last year" starts mid-week, so the first column is short: pad it so each day lands on its weekday row.
  const days = weeks.flatMap((week, i) =>
    i === 0 && week.length < 7 ? [...Array(new Date(week[0].date).getUTCDay()).fill(null), ...week] : week,
  )

  const month = (week) => new Date(week[0].date).getUTCMonth()
  const monthLabels = weeks
    .flatMap((week, i) => (i === 0 || month(week) !== month(weeks[i - 1]) ? [{ i, name: MONTHS[month(week)] }] : []))
    .filter((label, k, all) => !all[k + 1] || all[k + 1].i - label.i >= 2) // drop a label that would collide with the next

  return (
    <section id="github" className="py-16 lg:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-widest uppercase mb-4">
            Open Source
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">GitHub Activity</h2>
          <p className="text-lg text-muted-foreground">{totalLabel} contributions in the last year</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-60px" }}
          className="bg-card border border-border rounded-2xl p-5 sm:p-6"
        >
          <div ref={scroller} className="overflow-x-auto pb-2">
            <div className="mx-auto w-max">
              <div className="relative ml-8 h-4 text-[11px] text-muted-foreground" aria-hidden="true">
                {monthLabels.map((label) => (
                  <span key={label.i} className="absolute" style={{ left: label.i * STEP }}>
                    {label.name}
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                <div
                  className="grid w-6 text-[10px] text-muted-foreground"
                  style={{ gridTemplateRows: `repeat(7, ${CELL}px)`, rowGap: GAP }}
                  aria-hidden="true"
                >
                  {DAY_LABELS.map((name, i) => (
                    <span key={i} style={{ lineHeight: `${CELL}px` }}>
                      {name}
                    </span>
                  ))}
                </div>

                <div
                  role="img"
                  aria-label={`GitHub contribution graph: ${totalLabel} contributions in the last year`}
                  className="grid grid-flow-col"
                  style={{ gridTemplateRows: `repeat(7, ${CELL}px)`, gridAutoColumns: `${CELL}px`, gap: GAP }}
                >
                  {days.map((day, k) =>
                    day ? (
                      <span
                        key={day.date}
                        title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDay(day.date)}`}
                        className={`rounded-[2px] ${LEVEL_CLASS[day.level]}`}
                      />
                    ) : (
                      <span key={`pad-${k}`} />
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
            <a
              href={`https://github.com/${user}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
            >
              <FaGithub className="w-3.5 h-3.5" /> @{user} on GitHub
            </a>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              Less
              {LEVEL_CLASS.map((cls, level) => (
                <span key={level} className={`rounded-[2px] ${cls}`} style={{ width: CELL, height: CELL }} />
              ))}
              More
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
