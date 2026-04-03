import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        panel: "#121212",
        accent: "#f59e0b"
      },
      boxShadow: {
        glow: "0 0 60px rgba(245, 158, 11, 0.15)"
      }
    }
  },
  plugins: []
};

export default config;
