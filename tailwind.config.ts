import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FAF6EE",
        surface: "#FFFDF8",
        coral: {
          DEFAULT: "#E47A5A",
          dark: "#C75E40",
          soft: "#F4B59E",
        },
        sage: {
          DEFAULT: "#9CAE94",
          dark: "#7B9070",
        },
        mustard: "#D9A45B",
        ink: "#2E261F",
        muted: "#7A6F66",
        line: "#E8DFD1",
      },
      fontFamily: {
        sans: ["var(--font-pretendard)", "system-ui", "sans-serif"],
        serif: ["var(--font-gowun)", "serif"],
      },
      boxShadow: {
        soft: "0 8px 24px -12px rgba(46, 38, 31, 0.18)",
        polaroid: "0 16px 32px -18px rgba(46, 38, 31, 0.35)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      backgroundImage: {
        "warm-gradient":
          "linear-gradient(135deg, #FAF6EE 0%, #F6E8D6 50%, #F4D7C0 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
