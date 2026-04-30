/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./App.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // ── Islamic Onboarding Palette ──────────────────────────────
        background:           '#F5EFE3',   // warm parchment
        'background-dark':    '#1A1208',   // rich ink
        surface:              '#EDE6D4',   // cream card
        'surface-dark':       '#2A1F0A',   // dark surface
        'surface-2':          '#E0D5BF',

        // Gold system
        primary:              '#C9A84C',   // gold
        'primary-light':      '#E8CC80',   // gold light
        'primary-dark':       '#8B6914',   // gold dark
        'primary-foreground': '#1A1208',   // ink on gold

        // Accent = gold
        accent:               '#C9A84C',
        'accent-foreground':  '#1A1208',
        'accent-soft':        'rgba(201,168,76,0.18)',
        'accent-glow':        '#E8CC80',

        // Semantic tones matching islamic-onboarding.jsx
        ink:                  '#1A1208',
        'ink-light':          '#3D2E10',
        cream:                '#FAF6EE',
        muted:                '#8B7D65',
        'muted-foreground':   '#8B7D65',
        subtle:               '#F0E8D5',
        'subtle-foreground':  '#A69070',

        // Hub accent colors
        sage:                 '#4A7C59',
        rose:                 '#B85C5C',
        dusk:                 '#3B2458',
        sky:                  '#1E3A5F',

        border:               'rgba(201,168,76,0.22)',
        'border-dark':        'rgba(201,168,76,0.15)',
        eyebrow:              '#C9A84C',
      },
      fontFamily: {
        display: ['Cormorant', 'Fraunces', 'serif'],
        arabic:  ['Amiri', 'serif'],
        sans:    ['DMSans', 'Inter', 'sans-serif'],
        medium:  ['DMSans-Medium', 'Inter-Medium', 'sans-serif'],
        semibold:['DMSans-Bold', 'Inter-SemiBold', 'sans-serif'],
        bold:    ['Cormorant-Bold', 'Fraunces-Bold', 'serif'],
        italic:  ['Cormorant-Italic', 'serif'],
      },
      boxShadow: {
        glow:       '0 8px 32px rgba(201,168,76,0.35)',
        'glow-sm':  '0 4px 16px rgba(201,168,76,0.25)',
        'glow-lg':  '0 12px 48px rgba(201,168,76,0.45)',
      },
    },
  },
  plugins: [],
}
