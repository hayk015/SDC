/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Kringle-inspired clean canvas + SDC Club Logo spectrum
        canvas: "#F5F4F8",
        canvasAlt: "#EAE8F2",
        ink: "#110E1B",
        inkSoft: "#635E73",
        hairline: "rgba(17, 14, 27, 0.12)",

        // Sampled directly from public/logo.png
        logoMagenta: "#D808C8",
        logoMagentaLight: "#FF3EEB",
        logoMagentaSoft: "#FAD2F6",
        logoPurple: "#7020B0",
        logoPurpleDark: "#531587",
        logoLavender: "#DFD0FF",
        logoIndigo: "#583DF6",
        logoIndigoDark: "#3D26C9",
        logoCyan: "#18A0E0",
        logoCyanLight: "#5CC8FF",
        logoSky: "#B4ECFF",

        // Harmonized compatibility aliases for internal interactive simulators
        cream: "#F5F4F8",
        creamDeep: "#EAE8F2",
        sky: "#B4ECFF",
        skyLight: "#E8F8FF",
        peri: "#583DF6",
        periLight: "#8772FF",
        periDark: "#3D26C9",
        lime: "#18A0E0",
        limeLight: "#B4ECFF",
        limeDark: "#0E7BB0",
        pink: "#D808C8",
        pinkLight: "#FAD2F6",
        pinkDark: "#9E0592",
        cyan: "#18A0E0",
        cyanLight: "#5CC8FF",
        cyanDark: "#0B6E9E",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        pixel: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        pixelVT: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        pixelify: ['"Bricolage Grotesque"', 'sans-serif'],
      },
      borderRadius: {
        pill: '999px',
        card: '28px',
        poster: '32px',
        input: '14px',
      },
      boxShadow: {
        kringle: '0px 2px 4px 0px rgba(17, 14, 27, 0.05), 0px 24px 48px -12px rgba(17, 14, 27, 0.16)',
        'kringle-lg': '0px 40px 70px -28px rgba(17, 14, 27, 0.35)',
        card: '0px 12px 32px -10px rgba(17, 14, 27, 0.12)',
        hard: '0px 16px 36px -14px rgba(17, 14, 27, 0.18)',
        'hard-soft': '0px 10px 24px -10px rgba(17, 14, 27, 0.1)',
      },
      maxWidth: {
        content: '1360px',
      },
      transitionTimingFunction: {
        kringle: 'cubic-bezier(0.22, 1, 0.36, 1)',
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
          '50%': { transform: 'translateY(-4px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.72' },
        },
        'sticker-bob': {
          '0%, 100%': { transform: 'rotate(-14deg)' },
          '50%': { transform: 'rotate(10deg)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-in': 'fade-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'scale-in': 'scale-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        marquee: 'marquee 25s linear infinite',
        float: 'float 1.4s ease-in-out infinite alternate',
        'pulse-soft': 'pulse-soft 2.5s ease-in-out infinite',
        'sticker-bob': 'sticker-bob 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
