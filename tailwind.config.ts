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
        wood: {
          50: '#fdf8f6',
          100: '#f2e8e5',
          200: '#e4d0cb',
          300: '#d0afaa',
          400: '#b88982',
          500: '#9e6760',
          600: '#854e48',
          700: '#6e3c38',
          800: '#5c3230',
          900: '#4f2d2b',
          950: '#2b1514',
        },
        forest: {
          50: '#f2f9f4',
          100: '#e1f2e5',
          200: '#c5e4cd',
          300: '#9bcea7',
          400: '#6bb17b',
          500: '#479459',
          600: '#347744',
          700: '#2a5f37',
          800: '#244c2f',
          900: '#1f3f28',
          950: '#0d2214',
        },
        amber: {
          500: '#f59e0b',
          600: '#d97706',
        }
      },
    },
  },
  plugins: [],
};

export default config;
