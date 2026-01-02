export default {
    plugins: {
        '@tailwindcss/postcss': {},
        autoprefixer: {}, // autoprefixer is usually included in @tailwindcss/postcss but safe to keep or remove if double-applied, but standard v4 migration often suggests just the one plugin or both. Let's start with explicit.
    },
}
