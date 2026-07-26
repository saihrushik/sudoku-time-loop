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
        // Warm espresso base
        espresso: {
          950: "#0C0906",
          900: "#120D08",
          800: "#1A130C",
          700: "#241A11",
          600: "#33261A",
        },
        // Turmeric / saffron gold accent
        gold: {
          50: "#FBF3E2",
          100: "#F6E6C4",
          200: "#EFD199",
          300: "#E7BB6C",
          400: "#E0A13C",
          500: "#CE8A22",
          600: "#A66C18",
        },
        cream: {
          50: "#FBF7F0",
          100: "#F5EEE1",
          200: "#EADFC9",
        },
        // Banana leaf whisper
        leaf: {
          400: "#5B7B54",
          500: "#456A3E",
        },
        chilli: "#C7462E",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(0,0,0,0.4), 0 12px 32px -12px rgba(0,0,0,0.55)",
        "card-hover":
          "0 2px 4px rgba(0,0,0,0.4), 0 28px 60px -20px rgba(0,0,0,0.7)",
        glow: "0 0 0 1px rgba(224,161,60,0.35), 0 8px 30px -8px rgba(224,161,60,0.35)",
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #F6E6C4 0%, #E0A13C 45%, #A66C18 100%)",
        "espresso-radial":
          "radial-gradient(120% 120% at 50% -10%, #241A11 0%, #120D08 45%, #0C0906 100%)",
      },
      keyframes: {
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        shimmer: "shimmer 1.6s infinite",
        "fade-up": "fade-up 0.6s cubic-bezier(0.22,1,0.36,1) both",
      },
      letterSpacing: {
        luxe: "0.28em",
      },
    },
  },
  plugins: [],
};

export default config;
