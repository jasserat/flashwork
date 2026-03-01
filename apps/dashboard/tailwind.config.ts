import type { Config } from "tailwindcss";
import daisyui from "daisyui";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        red: "#F75555",
        green: "#27A376",
        blue: "#246BFD",
        yellow: "#FACC15",
        orange: "#FF981F",
      },
    },
  },
  presets: [require("./tailwind-config/index")],
} satisfies Config;
