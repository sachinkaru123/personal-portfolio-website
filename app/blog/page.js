import BlogShell from "../../components/blog/BlogShell"
import PostCard from "../../components/blog/PostCard"
import { getFeed } from "../../lib/feed"

export const revalidate = 60

export const metadata = {
  title: "Blog",
  description: "Notes on engineering, architecture and the things I build.",
}

export default async function BlogIndex() {
  const posts = (await getFeed("posts")) ?? []

  return (
    <BlogShell>
      <h1 className="mb-2 text-3xl font-bold text-foreground sm:text-4xl">Blog</h1>
      <p className="mb-10 text-lg text-muted-foreground">Notes on engineering, architecture and the things I build.</p>
      {posts.length === 0 ? (
        <p className="text-muted-foreground">No posts yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </BlogShell>
  )
}
