/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Hanken Grotesk Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
        heading: ['"Bricolage Grotesque Variable"', '"Hanken Grotesk Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        // Deep sea blue. Replaces the old orange scale across the app.
        brand: {
          50: "#ECF5F8",
          100: "#D5E8EF",
          200: "#ABD2E0",
          300: "#78B5CC",
          400: "#3E94B3",
          500: "#0B6F94",
          600: "#0B5A78",
          700: "#094A63",
          800: "#083B4F",
          900: "#072C3B",
        },
        // Buoy coral. Reserved for discounts, stock warnings and the cart count.
        coral: {
          50: "#FDF0EB",
          100: "#FADDD2",
          500: "#D8502A",
          600: "#C4411B",
          700: "#A33516",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
      },
      // One squarer radius scale for the whole app. Pages that ask for
      // rounded-2xl or rounded-3xl get a tighter corner without edits.
      borderRadius: {
        sm: "2px",
        DEFAULT: "4px",
        md: "4px",
        lg: "6px",
        xl: "8px",
        "2xl": "10px",
        "3xl": "12px",
        "4xl": "12px",
      },
    },
  },
  plugins: [],
}
