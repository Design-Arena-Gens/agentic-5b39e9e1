import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          100: "#F5F3FF",
          500: "#7C3AED",
          600: "#6D28D9",
          900: "#4C1D95"
        }
      }
    }
  },
  plugins: []
};

export default config;
