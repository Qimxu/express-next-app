/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "DM Sans", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Space Grotesk", "sans-serif"],
        serif: ["Instrument Serif", "Georgia", "serif"],
      },
      colors: {
        // Cotton Candy Color System - Pink × Blue
        background: "var(--background)",
        foreground: "var(--foreground)",
        muted: "var(--muted)",
        border: "var(--border)",

        // Brand Colors - Pink + Blue
        express: {
          DEFAULT: "var(--express-pink)",
          dark: "var(--express-pink-dark)",
          light: "#f9a8d4",
          rose: "#fb7185",
        },
        next: {
          DEFAULT: "var(--next-blue)",
          dark: "var(--next-blue-dark)",
          sky: "#7dd3fc",
          light: "#bae6fd",
        },

        // Neon accents - Pink + Blue
        neon: {
          pink: "var(--neon-pink)",
          rose: "var(--neon-rose)",
          blue: "var(--neon-blue)",
          sky: "var(--neon-sky)",
        },

        // Primary scale (pink based)
        primary: {
          50: "oklch(0.97 0.03 350)",
          100: "oklch(0.94 0.06 350)",
          200: "oklch(0.88 0.12 350)",
          300: "oklch(0.80 0.15 350)",
          400: "oklch(0.75 0.15 350)",
          500: "oklch(0.65 0.15 350)",
          600: "oklch(0.55 0.12 350)",
          700: "oklch(0.45 0.10 350)",
          800: "oklch(0.35 0.08 350)",
          900: "oklch(0.25 0.06 350)",
          950: "oklch(0.15 0.04 350)",
        },

        // Accent scale (blue based)
        accent: {
          DEFAULT: "var(--accent)",
          50: "oklch(0.96 0.05 220)",
          100: "oklch(0.92 0.10 220)",
          200: "oklch(0.85 0.15 220)",
          300: "oklch(0.80 0.15 220)",
          400: "oklch(0.75 0.15 220)",
          500: "oklch(0.65 0.15 220)",
          600: "oklch(0.55 0.12 220)",
          700: "oklch(0.45 0.10 220)",
          800: "oklch(0.35 0.08 220)",
          900: "oklch(0.25 0.06 220)",
          950: "oklch(0.15 0.04 220)",
        },

        // Cyber card colors
        card: {
          bg: "rgba(255, 255, 255, 0.02)",
          border: "rgba(255, 255, 255, 0.06)",
          hover: "oklch(0.75 0.15 350 / 0.05)",
        },

        // Input colors
        input: {
          bg: "rgba(0, 0, 0, 0.3)",
          border: "rgba(255, 255, 255, 0.08)",
          focus: "oklch(0.75 0.15 350 / 0.55)",
        },

        // Semantic colors
        error: {
          DEFAULT: "var(--error)",
          light: "var(--error-light)",
        },
        success: "var(--success)",
        warning: "var(--warning)",
      },
      backgroundImage: {
        "gradient-brand":
          "linear-gradient(135deg, #f472b6 0%, #ec4899 40%, #38bdf8 100%)",
        "gradient-text":
          "linear-gradient(135deg, #fb7185 0%, #f472b6 30%, #38bdf8 70%, #0ea5e9 100%)",
        "gradient-pink":
          "linear-gradient(135deg, #fb7185 0%, #f472b6 50%, #ec4899 100%)",
        "gradient-blue":
          "linear-gradient(135deg, #7dd3fc 0%, #38bdf8 50%, #0ea5e9 100%)",
        "gradient-radial":
          "radial-gradient(ellipse at center, var(--tw-gradient-stops))",
      },
      boxShadow: {
        "neon-sm": "0 0 10px oklch(0.75 0.15 350 / 0.3)",
        neon: "0 0 20px oklch(0.75 0.15 350 / 0.3), 0 4px 16px rgba(0, 0, 0, 0.35)",
        "neon-lg":
          "0 0 32px oklch(0.75 0.15 350 / 0.5), 0 0 64px oklch(0.75 0.12 330 / 0.4), 0 8px 24px rgba(0, 0, 0, 0.45)",
        card: "0 0 30px oklch(0.75 0.15 350 / 0.1), 0 20px 40px rgba(0, 0, 0, 0.3)",
      },
      animation: {
        "fade-in-up": "fade-in-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        float: "float 4s ease-in-out infinite",
        "spin-slow": "spin-slow 20s linear infinite",
        "spin-reverse": "spin-reverse 15s linear infinite",
      },
      keyframes: {
        "fade-in-up": {
          from: {
            opacity: "0",
            transform: "translateY(20px)",
          },
          to: {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        "pulse-glow": {
          "0%, 100%": {
            opacity: "1",
            boxShadow: "0 0 6px var(--express-pink)",
          },
          "50%": {
            opacity: "0.6",
            boxShadow:
              "0 0 18px var(--express-pink), 0 0 36px oklch(0.75 0.15 350 / 0.3)",
          },
        },
        float: {
          "0%, 100%": {
            transform: "translateY(0) translateX(0)",
            opacity: "0.3",
          },
          "50%": {
            transform: "translateY(-20px) translateX(10px)",
            opacity: "0.6",
          },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "spin-reverse": {
          from: { transform: "rotate(360deg)" },
          to: { transform: "rotate(0deg)" },
        },
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      transitionDuration: {
        400: "400ms",
      },
    },
  },
  plugins: [],
};
