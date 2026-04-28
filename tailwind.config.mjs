/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        "obsidian-carbon": "#1A1A1D",
        "obsidian-light": "#2A2A2D",
        "obsidian-lighter": "#3A3A3D",
        "tempered-silver": "#E1E1E6",
        "silver-dim": "#B1B1B6",
        "crimson-edge": "#C8102E",
        "crimson-dark": "#A01024",
        "crimson-light": "#E8304E",
        "primary-container": "#c8102e",
        "surface-container-lowest": "#190a0a",
      },
      fontFamily: {
        "body-main": ["Inter", "sans-serif"],
        "product-title": ["Cinzel", "serif"],
        "label-industrial": ["Oswald", "sans-serif"],
        "section-h2": ["Cinzel", "serif"],
        "hero-h1": ["Cinzel", "serif"],
        "body-specs": ["Inter", "sans-serif"],
        "label-category": ["Oswald", "sans-serif"]
      },
      spacing: {
        "section-py-desktop": "96px",
        "section-py-mobile": "64px",
      }
    },
  },
  plugins: [],
}
