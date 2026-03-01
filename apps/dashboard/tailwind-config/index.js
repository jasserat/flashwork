const defaultTheme = require('tailwindcss/defaultTheme');
const plugin = require('tailwindcss/plugin');
const {
  colors,
  backgroundImage,
  container,
  screens,
  text,
  shadows,
} = require('./style/index');
/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [],
  theme: {
    extend: {
      colors: {
        ...defaultTheme.colors,
        ...colors,
      },
      backgroundImage: {
        ...defaultTheme.backgroundImage,
        ...backgroundImage,
      },
      fontFamily: {
        Nunito: ['"Nunito"', ...defaultTheme.fontFamily.sans],
      },
    },
    container,
    screens,
  },
  plugins: [
    require('daisyui'),
    require('tailwindcss-debug-screens'),
    plugin(function ({ addComponents }) {
      addComponents({ ...text, ...shadows });
    }),
  ],
  daisyui: require('./daisyui.config'),
};
