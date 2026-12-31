// Server-side reads from the Go feed API (set FEED_API_URL, e.g. https://api.example.com).
// List calls return undefined when the API is unset, down or empty, so each section falls back to
// the data built into its component. A single-item call returns null when the item doesn't exist.
const BASE = process.env.FEED_API_URL?.replace(/\/$/, "")

export async function getFeed(kind, id) {
  if (!BASE) return id ? null : undefined
  try {
    const res = await fetch(`${BASE}/api/${kind}${id ? `/${encodeURIComponent(id)}` : ""}`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    })
    if (res.status === 404 && id) return null
    if (!res.ok) throw new Error(`feed ${kind}${id ? `/${id}` : ""}: HTTP ${res.status}`)
    const data = await res.json()
    return id ? data : data.length ? data : undefined
  } catch (err) {
    console.error("feed fetch failed:", err.message)
    // Throwing makes ISR keep serving the last good page instead of caching a false 404.
    if (id) throw err
    return undefined
  }
}
