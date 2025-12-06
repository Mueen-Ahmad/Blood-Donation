import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}", // in case we put components outside src
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    red: "#E63946", // Primary Red - Blood
                    darkRed: "#C1121F",
                    blue: "#1D3557", // Secondary Blue - Trust
                    lightBlue: "#457B9D",
                    cream: "#F1FAEE", // Accent
                    background: "#F8F9FA",
                },
            },
            fontFamily: {
                sans: ["var(--font-inter)", "sans-serif"],
                bengali: ["var(--font-noto-sans-bengali)", "sans-serif"],
            },
        },
    },
    plugins: [],
};
export default config;
