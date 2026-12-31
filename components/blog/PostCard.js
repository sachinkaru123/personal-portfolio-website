import Link from "next/link"

// timeZone UTC: publishedAt is a plain date, and local time would shift it by a day west of Greenwich.
export const formatDate = (date) =>
  date ? new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" }) : ""

export default function PostCard({ post }) {
  return (
    <Link
      href={`/blog/${post.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
    >
      {post.cover && <img src={post.cover} alt="" loading="lazy" className="aspect-video w-full object-cover" />}
      <div className="flex flex-1 flex-col p-5">
        <time dateTime={post.publishedAt} className="mb-2 text-xs text-muted-foreground">
          {formatDate(post.publishedAt)}
        </time>
        <h3 className="mb-2 text-lg font-bold text-balance text-foreground transition-colors group-hover:text-primary">
          {post.title}
        </h3>
        {post.excerpt && <p className="mb-4 text-sm leading-relaxed text-pretty text-muted-foreground">{post.excerpt}</p>}
        {post.tags?.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}
