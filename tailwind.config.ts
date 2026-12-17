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
        gold: "#c79a45",
        cream: "#fbf9f5",
        sand: "#f3efe8",
        ink: "#1e2b24",
        line: "#d9e2da",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(30, 43, 36, 0.06)",
      },
    },
  },
  plugins: [],
};
export default config;
