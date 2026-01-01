/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2C5F7C",
          50: "#E8F1F5",
          100: "#D1E3EB",
          200: "#A3C7D7",
          300: "#75ABC3",
          400: "#478FAF",
          500: "#2C5F7C",
          600: "#234C63",
          700: "#1A394A",
          800: "#122631",
          900: "#091318"
        },
        secondary: {
          DEFAULT: "#8B7355",
          50: "#F5F2EE",
          100: "#EBE5DD",
          200: "#D7CBBB",
          300: "#C3B199",
          400: "#AF9777",
          500: "#8B7355",
          600: "#6F5C44",
          700: "#534533",
          800: "#372E22",
          900: "#1C1711"
        },
        accent: {
          DEFAULT: "#D4AF37",
          50: "#FCF9ED",
          100: "#F9F3DB",
          200: "#F3E7B7",
          300: "#EDDB93",
          400: "#E7CF6F",
          500: "#D4AF37",
          600: "#AA8C2C",
          700: "#7F6921",
          800: "#554616",
          900: "#2A230B"
        },
        success: "#2D7A4F",
        warning: "#F59E0B",
        error: "#DC2626",
        info: "#3B82F6"
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', "sans-serif"],
        body: ["Inter", "sans-serif"]
      },
      fontSize: {
        "display-lg": ["3.5rem", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }],
        "display-md": ["2.5rem", { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "700" }],
        "display-sm": ["2rem", { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "600" }]
      },
      boxShadow: {
        "card": "0 4px 8px rgba(0, 0, 0, 0.08)",
        "card-hover": "0 8px 16px rgba(0, 0, 0, 0.12)",
        "elevated": "0 12px 24px rgba(0, 0, 0, 0.15)"
      }
    }
  },
  plugins: []
};