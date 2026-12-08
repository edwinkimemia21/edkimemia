import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#142D40",
          50: "#eef3f6",
          100: "#d7e1e8",
          700: "#1d3f59",
          800: "#142D40",
          900: "#0d1f2d",
        },
        teal: {
          DEFAULT: "#168C89",
          50: "#e8f6f5",
          100: "#c9ebe9",
          500: "#168C89",
          600: "#12726f",
          700: "#0e5c5a",
        },
        gold: {
          DEFAULT: "#C29A3B",
          100: "#F7EFDA",
          200: "#EEDFAE",
          500: "#C29A3B",
          600: "#A37F2A",
          700: "#84671F",
        },
        mist: "#F4F7F8",
      },
      fontFamily: {
        heading: ["var(--font-manrope)", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(20,45,64,0.25)",
        card: "0 10px 30px -12px rgba(20,45,64,0.18)",
      },
      borderRadius: { xl2: "1.25rem" },
    },
  },
  plugins: [],
};
export default config;
