/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // We will use the 'dark' class on the body
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        bg2: 'var(--bg2)',
        bg3: 'var(--bg3)',
        sf: 'var(--sf)',
        sf2: 'var(--sf2)',
        br: 'var(--br)',
        br2: 'var(--br2)',
        dk: 'var(--dk)',
        dk2: 'var(--dk2)',
        ac: 'var(--ac)',
        ac2: 'var(--ac2)',
        tx: 'var(--tx)',
        tx2: 'var(--tx2)',
        tx3: 'var(--tx3)',
        re: 'var(--re)',
        gr: 'var(--gr)',
      },
      boxShadow: {
        s1: 'var(--s1)',
        s2: 'var(--s2)',
        s3: 'var(--s3)',
      },
      fontFamily: {
        inter: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}