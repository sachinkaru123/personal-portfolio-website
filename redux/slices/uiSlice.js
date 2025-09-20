import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  theme: "dark", // Default to dark theme based on design inspiration
  isMenuOpen: false,
  activeSection: "hero",
  isContactModalOpen: false,
}

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light"
    },
    setTheme: (state, action) => {
      state.theme = action.payload
    },
    toggleMenu: (state) => {
      state.isMenuOpen = !state.isMenuOpen
    },
    setActiveSection: (state, action) => {
      state.activeSection = action.payload
    },
    toggleContactModal: (state) => {
      state.isContactModalOpen = !state.isContactModalOpen
    },
  },
})

export const { toggleTheme, setTheme, toggleMenu, setActiveSection, toggleContactModal } = uiSlice.actions

export default uiSlice.reducer
