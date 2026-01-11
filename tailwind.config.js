/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: "#0f172a", // slate-900
        card: "#1e293b",       // slate-800
        input: "#334155",      // slate-700
        primary: "#6366f1",    // indigo-500
        muted: "#94a3b8",      // slate-400
      },
    },
  },
  plugins: [],
};
