"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { HiArrowRight } from "react-icons/hi"
import PostCard from "../blog/PostCard"

export default function Blog({ posts = [] }) {
  if (posts.length === 0) return null

  return (
    <section id="blog" className="py-20 lg:py-28">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-widest uppercase mb-4">
            Writing
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Latest from the Blog</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Notes on engineering, architecture and the things I build.
          </p>
        </motion.div>

        {/* flex + justify-center keeps one or two posts centred; a grid would pin them left */}
        <div className="flex flex-wrap justify-center gap-6">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-60px" }}
            >
              <PostCard post={post} />
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
            View all posts <HiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
