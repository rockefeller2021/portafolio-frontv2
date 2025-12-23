/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        // Colores Cyberpunk
        "cyber-black": "#000000",
        "cyber-dark": "#0a0a0a",
        "cyber-gray": "#1a1a1a",
        "cyber-cyan": {
          DEFAULT: "#00ffff",
          light: "#66ffff",
          dark: "#00cccc",
          glow: "rgba(0, 255, 255, 0.5)",
        },
        "cyber-magenta": {
          DEFAULT: "#ff00ff",
          light: "#ff66ff",
          dark: "#cc00cc",
          glow: "rgba(255, 0, 255, 0.5)",
        },
        "cyber-green": {
          DEFAULT: "#00ff00",
          light: "#66ff66",
          dark: "#00cc00",
          glow: "rgba(0, 255, 0, 0.5)",
        },
        "cyber-purple": {
          DEFAULT: "#9d00ff",
          light: "#b366ff",
          dark: "#7d00cc",
        },
        "cyber-blue": {
          DEFAULT: "#0066ff",
          light: "#3399ff",
          dark: "#0052cc",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["Fira Code", "Consolas", "monospace"],
      },
      boxShadow: {
        "neon-cyan":
          "0 0 10px rgba(0, 255, 255, 0.5), 0 0 20px rgba(0, 255, 255, 0.3)",
        "neon-magenta":
          "0 0 10px rgba(255, 0, 255, 0.5), 0 0 20px rgba(255, 0, 255, 0.3)",
        "neon-green":
          "0 0 10px rgba(0, 255, 0, 0.5), 0 0 20px rgba(0, 255, 0, 0.3)",
        "glow-sm": "0 0 5px currentColor",
        "glow-md": "0 0 10px currentColor",
        "glow-lg": "0 0 20px currentColor",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        glow: "glow 2s ease-in-out infinite alternate",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        glow: {
          "0%": { boxShadow: "0 0 5px currentColor, 0 0 10px currentColor" },
          "100%": {
            boxShadow:
              "0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor",
          },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
