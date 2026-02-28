/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#0D9488',
                    foreground: '#FFFFFF',
                },
                sidebar: {
                    DEFAULT: '#0F172A',
                    foreground: '#FFFFFF',
                },
                background: '#F8FAFC',
                success: '#10B981',
                danger: '#EF4444',
                card: {
                    DEFAULT: '#FFFFFF',
                    foreground: '#0F172A',
                },
                muted: {
                    DEFAULT: '#F1F5F9',
                    foreground: '#64748B',
                },
                border: '#E2E8F0',
            },
            fontFamily: {
                sans: ['Cairo', 'sans-serif'],
            },
            boxShadow: {
                'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
            }
        },
    },
    plugins: [],
}
