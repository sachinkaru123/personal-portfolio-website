// Server-side read of the GitHub contribution calendar (GraphQL). Needs GITHUB_TOKEN; without it, or on any
// failure, this returns undefined and the section is simply not shown.
//   GITHUB_TOKEN     classic token with NO scopes = public contributions only; add read:user to count private ones
//   GITHUB_USERNAME  defaults to the account linked in the footer
//   GITHUB_API_URL   override for local testing against a stub
// `next dev` with no token falls back to a public third-party mirror (public contributions only) so the section is visible
// while developing; production never uses it.
const USER = process.env.GITHUB_USERNAME || "sachinkaru123"
const TOKEN = process.env.GITHUB_TOKEN
const API = process.env.GITHUB_API_URL || "https://api.github.com/graphql"

const QUERY = `query($login: String!) { user(login: $login) { contributionsCollection { contributionCalendar {
  totalContributions weeks { contributionDays { date contributionCount contributionLevel } } } } } }`

const MIRROR = process.env.GITHUB_MIRROR_URL || "https://github-contributions-api.jogruber.de/v4"

const LEVELS = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 }

// Returns { user, total, weeks: [[{ date, count, level 0-4 }, ...7 days], ...] } or undefined.
export async function getGithubCalendar() {
  if (!TOKEN) return process.env.NODE_ENV === "development" ? getMirrorCalendar() : undefined
  try {
    const res = await fetch(API, {
      method: "POST",
      headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json", "User-Agent": "portfolio-site" },
      body: JSON.stringify({ query: QUERY, variables: { login: USER } }),
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    })
    const json = await res.json()
    // GraphQL reports most failures (bad login, rate limit) as 200 + an errors array, so check the payload, not just the status.
    const calendar = json.data?.user?.contributionsCollection?.contributionCalendar
    if (!res.ok || json.errors || !calendar) throw new Error(json.errors?.[0]?.message ?? `HTTP ${res.status}`)
    return {
      user: USER,
      total: calendar.totalContributions,
      weeks: calendar.weeks.map((week) =>
        week.contributionDays.map((day) => ({ date: day.date, count: day.contributionCount, level: LEVELS[day.contributionLevel] ?? 0 })),
      ),
    }
  } catch (err) {
    console.error("github fetch failed:", err.message)
    return undefined
  }
}

async function getMirrorCalendar() {
  try {
    const res = await fetch(`${MIRROR}/${encodeURIComponent(USER)}?y=last`, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) })
    const json = await res.json()
    if (!res.ok || !Array.isArray(json.contributions) || !json.contributions.length) throw new Error(json.error ?? `HTTP ${res.status}`)
    const weeks = []
    for (const { date, count, level } of json.contributions) {
      // A new column starts every Sunday; the first and last columns may be partial (the component pads the first).
      if (!weeks.length || new Date(date).getUTCDay() === 0) weeks.push([])
      weeks.at(-1).push({ date, count, level })
    }
    return { user: USER, total: json.contributions.reduce((n, d) => n + d.count, 0), weeks }
  } catch (err) {
    console.error("github mirror fetch failed:", err.message)
    return undefined
  }
}
