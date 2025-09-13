import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f6f6f6",
          100: "#e7e7e7",
          200: "#cfcfcf",
          300: "#b1b1b1",
          400: "#8f8f8f",
          500: "#6d6d6d",
          600: "#4f4f4f",
          700: "#3b3b3b",
          800: "#232323",
          900: "#0f0f0f",
          950: "#050505"
        }
      }
    }
  },
  plugins: []
} satisfies Config;
