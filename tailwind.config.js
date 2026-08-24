/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './features/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                charcoal: '#171817',
                walnut: '#46352b',
                sage: '#748477',
                ink: "#171815",
                ivory: "#f1eee5",
                parchment: "#e6e0d4",
                moss: "#5d6955",
                brass: "#b79b6c",
                "brass-light": "#d3bd8c",
            },
            fontFamily: {
                serif: ["Cormorant Garamond", "Georgia", "serif"],
                sans: ["DM Sans", "Arial", "sans-serif"],
            },
            boxShadow: {
                soft: "0 18px 48px rgba(17, 17, 14, 0.18)",
            },
            backgroundImage: {
                "grain-soft": "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.07), transparent 30%)",
            },
        },
    },
}
