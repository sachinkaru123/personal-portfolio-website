"use client"

import Link from "next/link"
import { useDispatch, useSelector } from "react-redux"
import { HiArrowLeft, HiMoon, HiSun } from "react-icons/hi"
import ReduxProvider from "../providers/ReduxProvider"
import ThemeProvider from "../providers/ThemeProvider"
import { toggleTheme } from "../../redux/slices/uiSlice"

function Header() {
  const dispatch = useDispatch()
  const theme = useSelector((state) => state.ui.theme)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
          <HiArrowLeft className="h-4 w-4" /> Portfolio
        </Link>
        <Link href="/blog" className="font-semibold text-foreground">
          Blog
        </Link>
        <button
          onClick={() => dispatch(toggleTheme())}
          aria-label="Toggle theme"
          className="rounded-lg bg-secondary p-2 transition-colors hover:bg-accent"
        >
          {theme === "dark" ? <HiSun className="h-4 w-4" /> : <HiMoon className="h-4 w-4" />}
        </button>
      </div>
    </header>
  )
}

// Blog pages are server components; this shell supplies the theme providers and header they can't.
export default function BlogShell({ children }) {
  return (
    <ReduxProvider>
      <ThemeProvider>
        <div className="min-h-screen bg-background text-foreground">
          <Header />
          <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">{children}</main>
        </div>
      </ThemeProvider>
    </ReduxProvider>
  )
}
