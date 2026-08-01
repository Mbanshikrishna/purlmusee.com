import type { Config } from "tailwindcss";
const config: Config = { content: ["./src/**/*.{ts,tsx}"], theme: { extend: { colors: { blush: "#FFF8F5", pink: "#F8BBD0", rose: "#E91E63", cream: "#FFFDFB", ink: "#4A333C" }, fontFamily: { display: ["var(--font-playfair)"], body: ["var(--font-poppins)"] }, boxShadow: { soft: "0 16px 45px rgba(110, 61, 80, .10)" } } }, plugins: [] };
export default config;
