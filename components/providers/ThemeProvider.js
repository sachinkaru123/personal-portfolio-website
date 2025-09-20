"use client"

import { useEffect } from "react"
import { useSelector, useDispatch } from "react-redux"
import { setTheme } from "../../redux/slices/uiSlice"

export default function ThemeProvider({ children }) {
  const theme = useSelector((state) => state.ui.theme)
  const dispatch = useDispatch()

  useEffect(() => {
    // Apply theme to document
    const root = document.documentElement
    if (theme === "dark") {
      root.classList.add("dark")
    } else {
      root.classList.remove("dark")
    }
  }, [theme])

  useEffect(() => {
    // Check for saved theme preference or default to dark
    const savedTheme = localStorage.getItem("theme") || "dark"
    dispatch(setTheme(savedTheme))
  }, [dispatch])

  useEffect(() => {
    // Save theme preference
    localStorage.setItem("theme", theme)
  }, [theme])

  return <>{children}</>
}
