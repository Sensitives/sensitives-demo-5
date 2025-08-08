/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        darkblue: "#0a1a2f",
        glass: "rgba(255,255,255,0.06)",
        glassBorder: "rgba(255,255,255,0.12)",
        accent: "#38b6ff"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.25)"
      },
      keyframes: {
        flip: {
          "0%": { transform: "rotateY(0deg)" },
          "100%": { transform: "rotateY(180deg)" }
        },
        explode: {
          "0%": { transform: "scale(1)" },
          "20%": { transform: "scale(1.1)" },
          "100%": { transform: "scale(1)" }
        },
        shake: {
          "0%": { transform: "translate(0,0)" },
          "25%": { transform: "translate(2px, -2px)" },
          "50%": { transform: "translate(-2px, 2px)" },
          "75%": { transform: "translate(2px, 2px)" },
          "100%": { transform: "translate(0,0)" }
        },
        fadein: {
          "0%": { opacity: 0, transform: "translateY(4px)" },
          "100%": { opacity: 1, transform: "translateY(0)" }
        }
      },
      animation: {
        flip: "flip .25s ease-out forwards",
        explode: "explode .35s ease-out",
        shake: "shake .25s ease-in-out",
        fadein: "fadein .2s ease-out"
      }
    },
  },
  plugins: [],
}
