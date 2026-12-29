// Scales a rem size linearly between a 360px and a 1240px wide viewport.
const fluid = (min, max) => {
  const slope = ((max - min) * 16) / (1240 - 360);
  const base = min - slope * (360 / 16);
  return `clamp(${min}rem, ${base.toFixed(4)}rem + ${(slope * 100).toFixed(4)}vw, ${max}rem)`;
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // The whole palette. Change a value here and the site follows.
      colors: {
        ink: '#1F1A2B',
        soft: '#575064',
        line: '#ECE3D8',
        cream: '#FBF6EF',
        sun: '#FFD56B',
        coral: '#FF9A6E',
        sky: '#CDEBFA',
        butter: '#FFE9AE',
        blush: '#FFD3C0',
        mint: '#C6F0D8',
        lilac: '#E2D9FF',
        // Hover versions. Butter and blush brighten to sun and coral.
        'sky-vivid': '#74C8F0',
        'mint-vivid': '#6FD8A2',
        'lilac-vivid': '#BFA8FF',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
      },
      fontSize: {
        sm: [fluid(0.9375, 1), '1.5'],
        base: [fluid(1.0625, 1.1875), '1.65'],
        lg: [fluid(1.1875, 1.4375), '1.55'],
        xl: [fluid(1.375, 1.75), '1.25'],
        '2xl': [fluid(1.625, 2.25), '1.15'],
        '3xl': [fluid(2.125, 3.5), '1.05'],
        hero: [fluid(2.4, 4), '1'],
      },
      spacing: {
        edge: fluid(0.5, 3), // white margin around the page
        gutter: fluid(1, 3),
        gap: fluid(1.5, 3),
        card: fluid(1.5, 2.75),
        section: fluid(4.5, 8.5),
      },
      borderRadius: {
        card: fluid(1.5, 2.5),
      },
    },
  },
  plugins: [
    // `hover:` is a mouse over it, a press, or `data-lit`, which TouchGlow sets on touch
    // screens. Real :hover is for mice only, as a tap would leave things coloured in.
    ({ addVariant }) => {
      const mouse = '@media (hover: hover) and (pointer: fine)';
      addVariant('hover', [`${mouse} { &:hover }`, '&:active', '&[data-lit]']);
      addVariant('group-hover', [
        `${mouse} { :merge(.group):hover & }`,
        ':merge(.group):active &',
        ':merge(.group)[data-lit] &',
      ]);
    },
  ],
};
