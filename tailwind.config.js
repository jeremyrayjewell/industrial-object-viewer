export default {
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    theme: {
        extend: {
            colors: {
                steel: {
                    950: '#080b10',
                    900: '#0d1218',
                    850: '#121922',
                    800: '#19212a',
                    700: '#2b3947',
                    500: '#61758d',
                    300: '#aebbc8',
                    100: '#e7edf2',
                },
                accent: {
                    500: '#78b7ff',
                    400: '#95c8ff',
                    300: '#b7d8ff',
                },
                signal: {
                    good: '#3ddc97',
                    warn: '#ffbf47',
                    alert: '#ff6f61',
                },
            },
            boxShadow: {
                panel: '0 24px 60px rgba(0, 0, 0, 0.35)',
            },
            fontFamily: {
                sans: ['"Segoe UI"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
            },
            backgroundImage: {
                'industrial-shell': 'radial-gradient(circle at top, rgba(120, 183, 255, 0.12), transparent 30%), linear-gradient(180deg, #111823 0%, #090d12 100%)',
            },
        },
    },
    plugins: [],
};
