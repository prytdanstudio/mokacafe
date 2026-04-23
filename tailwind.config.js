/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#f7f0e6',
        linen: '#efe1cf',
        almond: '#ddc4aa',
        mocha: '#7b573d',
        espresso: '#3d281d',
        terracotta: '#b57456',
        olive: '#66715d',
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        serif: ['Cormorant Garamond', 'serif'],
      },
      boxShadow: {
        soft: '0 18px 45px rgba(61, 40, 29, 0.10)',
        card: '0 14px 30px rgba(72, 48, 33, 0.08)',
      },
      backgroundImage: {
        grain:
          "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.65), transparent 35%), radial-gradient(circle at 80% 0%, rgba(181,116,86,0.15), transparent 30%), radial-gradient(circle at 50% 100%, rgba(123,87,61,0.10), transparent 35%)",
      },
    },
  },
  plugins: [],
}
