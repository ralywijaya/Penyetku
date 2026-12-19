/** @type {import('tailwindcss').Config} */
globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'primary': '#E5C158',
        'on-primary': '#0A1F14',
        'secondary': '#8C7843',
        'on-secondary': '#05100A',
        'surface': '#0A1F14',
        'on-surface': '#F3E5AB',
        'surface-deep': '#06130C',
        'on-surface-deep': '#C8D3CD',
        'surface-container': '#163021',
        'on-surface-container': '#F3E5AB',
        'body-text': '#C8D3CD',
        'outline': '#254734',
        'outline-gold': '#8C7843',
      },
      borderRadius: {
        'none': '0px',
        'sm': '4px',
        'DEFAULT': '4px',
        'md': '4px',
        'full': '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        'section-y': '88px',
        'page-margin': '24px',
      },
      fontFamily: {
        'display': ['"Playfair Display"', 'sans-serif'],
        'headline': ['"Playfair Display"', 'sans-serif'],
        'title': ['"Plus Jakarta Sans"', 'sans-serif'],
        'body': ['"Plus Jakarta Sans"', 'sans-serif'],
        'label': ['"Plus Jakarta Sans"', 'sans-serif'],
        'mono': ['"Spline Sans Mono"', 'monospace'],
      },
      fontSize: {
        'display-lg': ['56px', { lineHeight: '62px', letterSpacing: '1.1px', fontWeight: '700' }],
        'display-lg-mobile': ['32px', { lineHeight: '38px', letterSpacing: '0.5px', fontWeight: '700' }],
        'headline-lg': ['38px', { lineHeight: '46px', letterSpacing: '0.4px', fontWeight: '600' }],
        'headline-lg-mobile': ['28px', { lineHeight: '34px', letterSpacing: '0.2px', fontWeight: '600' }],
        'headline-sm': ['22px', { lineHeight: '28px', letterSpacing: '0.2px', fontWeight: '600' }],
        'title-md': ['16px', { lineHeight: '24px', letterSpacing: '0.2px', fontWeight: '600' }],
        'body-md': ['15px', { lineHeight: '25px', letterSpacing: '0px', fontWeight: '400' }],
        'body-sm': ['13px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['13px', { lineHeight: '18px', letterSpacing: '1.2px', fontWeight: '600' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '1.4px', fontWeight: '500' }],
        'mono-sm': ['14px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '500' }],
      },
      transitionDuration: {
        'state-change': '180ms',
        'surface-enter': '280ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'surface-enter': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
      },
    },
  },
};
if (typeof module !== 'undefined') module.exports = globalThis.tailwind.config;
