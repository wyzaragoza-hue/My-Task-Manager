/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",
        "primary-dim": "#1d4ed8",
        "primary-container": "#dbeafe",
        "on-primary": "#ffffff",
        "on-primary-container": "#1e40af",
        secondary: "#0d9488",
        "secondary-container": "#ccfbf1",
        "on-secondary-container": "#115e59",
        tertiary: "#e11d48",
        "tertiary-container": "#ffe4e6",
        "on-tertiary-container": "#9f1239",
        surface: "#f8fafc",
        "surface-dim": "#f1f5f9",
        "surface-bright": "#ffffff",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f8fafc",
        "surface-container": "#f1f5f9",
        "surface-container-high": "#e2e8f0",
        "surface-container-highest": "#cbd5e1",
        "on-surface": "#0f172a",
        "on-surface-variant": "#475569",
        outline: "#94a3b8",
        "outline-variant": "#e2e8f0",
        "inverse-surface": "#1e293b",
        "inverse-on-surface": "#f1f5f9",
      },
      fontFamily: {
        headline: ["PlusJakartaSans-Bold"],
        body: ["Inter-Regular"],
      },
    },
  },
  plugins: [],
};
