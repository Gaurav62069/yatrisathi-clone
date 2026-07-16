/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      screens: {
        nav: "1339px", // >= 1339 desktop links, < 1339 hamburger
      },
      colors: {
        // YatriSathi brand palette (from real site assets/logo)
        brand: {
          yellow: "#FFBC00",
          yellowdark: "#E0A300",
          navy: "#131A24",
          navylight: "#1E2735",
          ink: "#041C33",
          text: "#2B2B33",
        },
        surface: {
          light: "#F4F7FF",
          gray: "#F1F1F1",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 40px -12px rgba(33, 148, 255, 0.18)",
        soft: "0 8px 30px -10px rgba(52, 64, 84, 0.15)",
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 4s ease-in-out infinite",
        fadeUp: "fadeUp 0.6s ease-out both",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};
