import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: "#1f4d3a",
        moss: "#2f6b52",
        gold: "#d4a853",
        cream: "#faf7f2",
        sand: "#f0e9dd",
        ink: "#1c2a24",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px rgba(28, 42, 36, 0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
