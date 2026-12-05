// Tailwind CDN theme: colours, fonts and animations

tailwind.config = {
    theme: {
        extend: {
            colors: {
                alabaster: '#FAF8F4',
                alabasterDark: '#F4F1EA',
                charcoal: '#1A1E1C',
                charcoalSoft: '#2E3430',
                sage: '#1B4D3E',
                sageMuted: '#8FA89B',
                sageLight: '#E3ECE7',
                terracotta: '#C87D63',
                terracottaDark: '#B0664D',
                hairline: 'rgba(27, 77, 62, 0.12)'
            },
            fontFamily: {
                serif: ['"Cormorant Garamond"', '"Noto Sans Bengali"', 'Georgia', 'serif'],
                sans: ['"Plus Jakarta Sans"', '"Noto Sans Bengali"', 'sans-serif'],
                mono: ['"JetBrains Mono"', '"Noto Sans Bengali"', 'monospace'],
            },
            animation: {
                'float-slow': 'float 9s ease-in-out infinite',
                'float-delayed': 'float 11s ease-in-out 3s infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px) scale(1)' },
                    '50%': { transform: 'translateY(-14px) scale(1.02)' },
                }
            }
        }
    }
};
