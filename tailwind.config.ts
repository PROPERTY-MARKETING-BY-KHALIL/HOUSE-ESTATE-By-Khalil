import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0b3d66",
        accent: "#f5a623",
        paper: "#f7f9fc",
        ink: "#1c2430",
        muted: "#5b6675",
        line: "#e4e8ee",
      },
    },
  },
  plugins: [],
};
export default config;
