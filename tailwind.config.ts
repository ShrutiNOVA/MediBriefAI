import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          50: '#F0FDFA',
          100: '#CCFBF1',
          200: '#99F6E4',
          500: '#14B8A6',
          600: '#0D9488', // Primary teal
          700: '#0F766E',
          800: '#115E59', // Dark teal
          900: '#134E4A',
        },
        background: "#F8FAFC",
        surface: "#FFFFFF",
        primaryText: "#0F172A",
        secondaryText: "#64748B",
        borderText: "#E2E8F0",
        successText: "#16A34A",
        warningText: "#D97706",
        criticalText: "#DC2626",
      },
      borderRadius: {
        'card': '14px',
      }
    },
  },
  plugins: [],
};
export default config;
