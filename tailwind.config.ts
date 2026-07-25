/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "var(--text-primary)",
        secondary: "var(--text-secondary)",
        muted: "var(--text-muted)",
        accent: "var(--accent-primary)",
        "accent-secondary": "var(--accent-secondary)",
        "accent-subtle": "var(--accent-subtle)",
        solved: "#7cefb8",
        error: "#ff6b7a",
      },
    },
  },
  plugins: [
    function ({ addUtilities }: { addUtilities: any }) {
      addUtilities(
        {
          ".bg-primary": { backgroundColor: "var(--bg-primary)" },
          ".bg-secondary": { backgroundColor: "var(--bg-secondary)" },
          ".bg-card": { backgroundColor: "var(--bg-card)" },
          ".bg-cell": { backgroundColor: "var(--bg-cell)" },
          ".bg-cell-hover": { backgroundColor: "var(--bg-cell-hover)" },
          ".text-primary": { color: "var(--text-primary)" },
          ".text-secondary": { color: "var(--text-secondary)" },
          ".text-muted": { color: "var(--text-muted)" },
          ".text-accent": { color: "var(--accent-primary)" },
          ".text-accent-secondary": { color: "var(--accent-secondary)" },
          ".border-accent": { borderColor: "var(--border-accent)" },
          ".border-box": { borderColor: "var(--border-box)" },
        },
        { variants: ["responsive", "hover"] }
      );
    },
  ],
};
