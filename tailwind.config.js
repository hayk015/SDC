/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FBFBF9",
        creamDeep: "#F4F5F7",
        sky: "#E8F2FA",
        skyLight: "#F0F7FD",
        peri: "#6F21AD",
        periLight: "#9B51E0",
        periDark: "#4E1280",
        lime: "#CFFF5E",
        limeLight: "#E2FF85",
        limeDark: "#B5E83A",
        pink: "#BA10C0",
        pinkLight: "#E03BD5",
        pinkDark: "#940798",
        cyan: "#00D2FF",
        cyanLight: "#5EE2FF",
        cyanDark: "#0098BA",
        ink: "#09090B",
        inkSoft: "#27272A",
      },
      fontFamily: {
        display: ['Montserrat', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        body: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        pixel: ['"Press Start 2P"', 'VT323', 'monospace'],
        pixelVT: ['VT323', '"Press Start 2P"', 'monospace'],
        pixelify: ['"Pixelify Sans"', '"Press Start 2P"', 'monospace'],
      },
      spacing: {
        '4px': '4px',
        '8px': '8px',
        '16px': '16px',
        '24px': '24px',
        '32px': '32px',
        '40px': '40px',
        '48px': '48px',
        '56px': '56px',
        '64px': '64px',
      },
      boxShadow: {
        card: '0px 4px 16px rgba(186, 181, 170, 0.3)',
        hard: '5px 5px 0 rgba(30, 28, 30, 0.9)',
        'hard-soft': '8px 8px 0 rgba(30, 28, 30, 0.2)',
      },
      borderRadius: {
        pill: '999px',
        card: '24px',
        input: '8px',
      },
      maxWidth: {
        content: '1440px',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.75' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fade-in 0.6s ease-out forwards',
        'scale-in': 'scale-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        marquee: 'marquee 25s linear infinite',
        float: 'float 3.5s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}