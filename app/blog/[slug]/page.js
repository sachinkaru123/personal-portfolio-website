import Link from "next/link"
import { notFound } from "next/navigation"
import BlogShell from "../../../components/blog/BlogShell"
import Markdown from "../../../components/blog/Markdown"
import { formatDate } from "../../../components/blog/PostCard"
import { getFeed } from "../../../lib/feed"

export const revalidate = 60

// Nothing is prebuilt; the empty list makes each post render once on first request, then follow the revalidate window.
export const generateStaticParams = async () => []

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = await getFeed("posts", slug)
  if (!post) return { title: "Post not found" }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { type: "article", title: post.title, description: post.excerpt, images: post.cover ? [post.cover] : [] },
  }
}

export default async function PostPage({ params }) {
  const { slug } = await params
  const post = await getFeed("posts", slug)
  if (!post) notFound()

  const body = post.body ?? ""
  const minutes = Math.max(1, Math.round(body.split(/\s+/).length / 200))

  return (
    <BlogShell>
      <article className="mx-auto max-w-3xl">
        <Link href="/blog" className="text-sm text-muted-foreground transition-colors hover:text-primary">
          ← All posts
        </Link>

        <header className="mb-10 mt-6">
          <h1 className="mb-3 text-3xl font-bold text-balance text-foreground sm:text-4xl">{post.title}</h1>
          <p className="text-sm text-muted-foreground">
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> · {minutes} min read
          </p>
          {post.tags?.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs text-primary">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </header>

        {post.cover && <img src={post.cover} alt="" className="mb-10 w-full rounded-xl border border-border" />}

        <Markdown>{body}</Markdown>
      </article>
    </BlogShell>
  )
}
