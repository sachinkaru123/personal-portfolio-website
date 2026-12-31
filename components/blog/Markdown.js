import ReactMarkdown from "react-markdown"

// Tailwind's preflight strips default element styles, so every element gets its classes here.
// react-markdown escapes raw HTML and blocks javascript: links by default, which is what we want for CMS text.
const el = (Tag, className) =>
  function Styled({ node, ...props }) {
    return <Tag className={className} {...props} />
  }

const components = {
  h1: el("h2", "mt-10 mb-4 text-2xl font-bold text-foreground"), // the post title is the page's h1
  h2: el("h2", "mt-10 mb-4 text-2xl font-bold text-foreground"),
  h3: el("h3", "mt-8 mb-3 text-xl font-semibold text-foreground"),
  h4: el("h4", "mt-6 mb-2 text-lg font-semibold text-foreground"),
  p: el("p", "mb-5 leading-relaxed text-foreground/90"),
  ul: el("ul", "mb-5 list-disc space-y-1.5 pl-6 text-foreground/90"),
  ol: el("ol", "mb-5 list-decimal space-y-1.5 pl-6 text-foreground/90"),
  blockquote: el("blockquote", "mb-5 border-l-4 border-primary/40 pl-4 italic text-muted-foreground"),
  hr: el("hr", "my-10 border-border"),
  pre: el("pre", "mb-5 overflow-x-auto rounded-lg border border-border bg-secondary p-4 text-sm [&_code]:bg-transparent [&_code]:p-0"),
  code: el("code", "rounded bg-secondary px-1.5 py-0.5 font-mono text-[0.9em]"),
  img: ({ node, ...props }) => <img loading="lazy" className="my-6 max-w-full rounded-lg border border-border" {...props} />,
  a: ({ node, href = "", ...props }) => {
    const external = /^https?:\/\//.test(href)
    return (
      <a
        href={href}
        className="text-primary underline underline-offset-4 hover:opacity-80"
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        {...props}
      />
    )
  },
}

export default function Markdown({ children }) {
  return <ReactMarkdown components={components}>{children}</ReactMarkdown>
}
