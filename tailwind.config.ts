import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          black: '#1a1a1a',
          gray: '#424242',
        },
        accent: {
          orange: '#ff6b35',
        },
        light: {
          gray: '#e0e0e0',
        },
      },
    },
  },
  plugins: [],
};
export default config;
