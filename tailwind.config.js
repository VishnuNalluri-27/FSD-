/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                saffron: {
                    50: '#fff8f0',
                    100: '#fff0db',
                    200: '#ffddb3',
                    300: '#ffc880',
                    400: '#ffad4d',
                    500: '#FF9933',
                    600: '#e68a2e',
                    700: '#cc7a29',
                    800: '#b36b24',
                    900: '#995c1f',
                },
                tricolor: {
                    green: {
                        50: '#f0faf4',
                        100: '#d6f2e0',
                        200: '#ade5c1',
                        300: '#84d8a2',
                        400: '#5bcb83',
                        500: '#138808',
                        600: '#117a07',
                        700: '#0f6b06',
                        800: '#0d5d05',
                        900: '#0b4e04',
                    },
                },
                navy: {
                    50: '#f0f4f8',
                    100: '#d9e2ec',
                    200: '#bcccdc',
                    300: '#9fb3c8',
                    400: '#829ab1',
                    500: '#000080',
                    600: '#000070',
                    700: '#000060',
                    800: '#000050',
                    900: '#000040',
                },
                chakra: {
                    blue: '#000080',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Outfit', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                'card': '0 2px 12px rgba(0, 0, 0, 0.08)',
                'card-hover': '0 8px 30px rgba(0, 0, 0, 0.12)',
                'glow-saffron': '0 0 20px rgba(255, 153, 51, 0.3)',
                'glow-green': '0 0 20px rgba(19, 136, 8, 0.3)',
            },
            borderRadius: {
                'xl': '1rem',
                '2xl': '1.5rem',
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'slide-up': 'slideUp 0.5s ease-out',
                'fade-in': 'fadeIn 0.5s ease-out',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
            },
        },
    },
    plugins: [],
}
