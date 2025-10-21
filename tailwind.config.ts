import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#1e3a8a",
          light: "#3b82f6",
          dark: "#1e40af"
        }
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, rgba(30,58,138,0.95), rgba(59,130,246,0.85))"
      },
      boxShadow: {
        card: "0 20px 50px -20px rgba(15, 23, 42, 0.3)"
      }
    }
  },
  plugins: []
};

export default config;
