import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 藍 (ai) — indigo ink, the primary voice of the app
        ai: {
          DEFAULT: "#4655C4",
          deep: "#2E3A9E",
          soft: "#7C86E0",
          wash: "#E9EBFB",
        },
        // 墨 (sumi) — ink for text
        sumi: {
          DEFAULT: "#20243A",
          soft: "#515A78",
          faint: "#8B93AE",
        },
        // 朱 (shu) — vermilion seal-red, feedback + emphasis
        shu: {
          DEFAULT: "#E5484D",
          bright: "#F0575B",
          wash: "#FCE7E7",
        },
        // 桜 (sakura) — soft cherry-blossom pink, playful accent
        sakura: {
          DEFAULT: "#F4739E",
          soft: "#F9A8C4",
          wash: "#FCE4EE",
        },
        // 空 (sora) — sky blue, cool accent
        sora: {
          DEFAULT: "#38A9E0",
          soft: "#7FCCEE",
          wash: "#E2F3FB",
        },
        // 若草 (wakakusa) — young-grass green for progress + mastery
        wakakusa: {
          DEFAULT: "#4EA36A",
          soft: "#78C48E",
          wash: "#E3F4E8",
        },
        // 山吹 (yamabuki) — golden accent for streaks / rewards
        yamabuki: {
          DEFAULT: "#F0A93B",
          soft: "#F7C877",
          wash: "#FCEFD7",
        },
        // 生成り (kinari) — warm unbleached washi paper
        washi: {
          DEFAULT: "#FBF7EF",
          card: "#FFFFFF",
          edge: "#EDE7DA",
        },
      },
      fontFamily: {
        display: ["var(--font-maru)", "system-ui", "sans-serif"],
        serif: ["var(--font-mincho)", "serif"],
        sans: ["var(--font-gothic)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1.125rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        // soft clay-inspired depth
        card: "0 1px 2px rgba(32,36,58,0.04), 0 10px 30px -14px rgba(32,36,58,0.18)",
        lift: "0 6px 16px rgba(32,36,58,0.10), 0 24px 48px -20px rgba(70,85,196,0.28)",
        clay: "0 2px 4px rgba(32,36,58,0.06), 0 12px 28px -12px rgba(70,85,196,0.22), inset 0 -3px 6px rgba(32,36,58,0.05), inset 0 2px 3px rgba(255,255,255,0.7)",
        pop: "0 8px 0 0 var(--tw-shadow-color)",
      },
      keyframes: {
        stamp: {
          "0%": { opacity: "0", transform: "scale(1.8) rotate(-18deg)" },
          "60%": { opacity: "1", transform: "scale(0.92) rotate(-8deg)" },
          "100%": { opacity: "1", transform: "scale(1) rotate(-8deg)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pop: {
          "0%": { opacity: "0", transform: "scale(0.8)" },
          "70%": { transform: "scale(1.06)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        shake: {
          "10%, 90%": { transform: "translateX(-1px)" },
          "20%, 80%": { transform: "translateX(2px)" },
          "30%, 50%, 70%": { transform: "translateX(-4px)" },
          "40%, 60%": { transform: "translateX(4px)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(-18px) translateX(8px)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        "confetti-fall": {
          "0%": { opacity: "1", transform: "translateY(-10px) rotate(0deg)" },
          "100%": { opacity: "0", transform: "translateY(120px) rotate(360deg)" },
        },
      },
      animation: {
        stamp: "stamp 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-up": "fade-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        pop: "pop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
        shake: "shake 0.4s ease-in-out",
        float: "float 9s ease-in-out infinite",
        wiggle: "wiggle 0.4s ease-in-out",
      },
    },
  },
  plugins: [],
};

export default config;
