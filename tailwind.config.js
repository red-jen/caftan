import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
                serif: ['Playfair Display', 'Georgia', 'serif'],
            },
            colors: {
                moroccan: {
                    50: '#fefaf7',
                    100: '#fdf4ed',
                    200: '#fae7d3',
                    300: '#f6d4b3',
                    400: '#f0b783',
                    500: '#ea9a52',
                    600: '#d97f2e',
                    700: '#b86725',
                    800: '#94521e',
                    900: '#764218',
                },
                gold: {
                    50: '#fffef7',
                    100: '#fffaeb',
                    200: '#fff3c4',
                    300: '#ffe999',
                    400: '#ffd960',
                    500: '#ffc82c',
                    600: '#efb008',
                    700: '#cc9003',
                    800: '#a1710a',
                    900: '#855d0e',
                },
                caftan: {
                    50: '#fef7f0',
                    100: '#fceee0',
                    200: '#f8d9b8',
                    300: '#f3c08a',
                    400: '#eda55c',
                    500: '#e88b3a',
                    600: '#d9732f',
                    700: '#b55d28',
                    800: '#914a26',
                    900: '#753d22',
                },
                royal: {
                    50: '#f8f5ff',
                    100: '#f0e8ff',
                    200: '#e1d5ff',
                    300: '#cbb5ff',
                    400: '#a888ff',
                    500: '#8b5cf6',
                    600: '#7c3aed',
                    700: '#6d28d9',
                    800: '#5b21b6',
                    900: '#4c1d95',
                },
                emerald: {
                    50: '#ecfdf5',
                    100: '#d1fae5',
                    200: '#a7f3d0',
                    300: '#6ee7b7',
                    400: '#34d399',
                    500: '#10b981',
                    600: '#059669',
                    700: '#047857',
                    800: '#065f46',
                    900: '#064e3b',
                },
                ruby: {
                    50: '#fef2f2',
                    100: '#fee2e2',
                    200: '#fecaca',
                    300: '#fca5a5',
                    400: '#f87171',
                    500: '#ef4444',
                    600: '#dc2626',
                    700: '#b91c1c',
                    800: '#991b1b',
                    900: '#7f1d1d',
                },
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'sway': 'sway 4s ease-in-out infinite',
                'fadeInLeft': 'fadeInLeft 1s ease-out',
                'fadeInRight': 'fadeInRight 1s ease-out 0.3s both',
                'fadeInUp': 'fadeInUp 0.8s ease-out both',
                'shimmer': 'shimmer 3s linear infinite',
                'pulse-slow': 'pulse 3s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
                    '33%': { transform: 'translateY(-10px) rotate(1deg)' },
                    '66%': { transform: 'translateY(-5px) rotate(-1deg)' },
                },
                sway: {
                    '0%, 100%': { transform: 'translateX(0px) rotate(12deg)' },
                    '50%': { transform: 'translateX(10px) rotate(15deg)' },
                },
                fadeInLeft: {
                    '0%': { opacity: '0', transform: 'translateX(-50px)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' },
                },
                fadeInRight: {
                    '0%': { opacity: '0', transform: 'translateX(50px)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' },
                },
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% center' },
                    '100%': { backgroundPosition: '200% center' },
                },
            },
            boxShadow: {
                '3xl': '0 35px 60px -12px rgba(0, 0, 0, 0.25)',
                'moroccan': '0 10px 40px rgba(234, 154, 82, 0.3)',
                'gold': '0 10px 40px rgba(255, 200, 44, 0.3)',
            },
            backgroundImage: {
                'moroccan-pattern': "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><defs><pattern id=\"p\" x=\"0\" y=\"0\" width=\"20\" height=\"20\" patternUnits=\"userSpaceOnUse\"><circle cx=\"10\" cy=\"10\" r=\"2\" fill=\"%23f59e0b\" opacity=\"0.1\"/></pattern></defs><rect width=\"100\" height=\"100\" fill=\"url(%23p)\"/></svg>')",
                'arabesque': "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 60 60\"><defs><pattern id=\"arabesque\" x=\"0\" y=\"0\" width=\"30\" height=\"30\" patternUnits=\"userSpaceOnUse\"><path d=\"M15,5 Q20,10 15,15 Q10,10 15,5 M15,15 Q20,20 15,25 Q10,20 15,15\" stroke=\"%23ea9a52\" stroke-width=\"1\" fill=\"none\" opacity=\"0.3\"/></pattern></defs><rect width=\"60\" height=\"60\" fill=\"url(%23arabesque)\"/></svg>')",
                'zellige': "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><defs><pattern id=\"zellige\" x=\"0\" y=\"0\" width=\"20\" height=\"20\" patternUnits=\"userSpaceOnUse\"><rect x=\"0\" y=\"0\" width=\"10\" height=\"10\" fill=\"%23d9732f\" opacity=\"0.1\"/><rect x=\"10\" y=\"10\" width=\"10\" height=\"10\" fill=\"%23d9732f\" opacity=\"0.1\"/></pattern></defs><rect width=\"40\" height=\"40\" fill=\"url(%23zellige)\"/></svg>')",
                'caftan-texture': "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 80 80\"><defs><pattern id=\"caftan\" x=\"0\" y=\"0\" width=\"40\" height=\"40\" patternUnits=\"userSpaceOnUse\"><path d=\"M20,5 Q30,15 20,25 Q10,15 20,5 M20,25 Q30,35 20,45 Q10,35 20,25\" stroke=\"%23e88b3a\" stroke-width=\"2\" fill=\"none\" opacity=\"0.2\"/></pattern></defs><rect width=\"80\" height=\"80\" fill=\"url(%23caftan)\"/></svg>')",
            },
        },
    },

    plugins: [forms],
};
