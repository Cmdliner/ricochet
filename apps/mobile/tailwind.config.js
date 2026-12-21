const { colors } = require("@ricochet/shared/tokens");

const kebab = (name) => name.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);

// Colours that change with the theme point at CSS variables. The theme provider sets the
// variables for light or dark (see src/theme), so `bg-canvas` works in both without `dark:`.
const themed = Object.fromEntries(
  Object.keys(colors.dark).map((name) => [kebab(name), `rgb(var(--${kebab(name)}) / <alpha-value>)`]),
);

/** @type {import('tailwindcss').Config} */
module.exports = {
  // The app picks its own theme (system, light or dark), so NativeWind must not follow the system.
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      // Custom fonts have one file per weight, so every weight is its own family.
      // Use font-sans for body text, font-sans-medium/semibold/bold for emphasis,
      // and font-display for headings.
      fontFamily: {
        sans: ["PlusJakartaSans_400Regular"],
        "sans-medium": ["PlusJakartaSans_500Medium"],
        "sans-semibold": ["PlusJakartaSans_600SemiBold"],
        "sans-bold": ["PlusJakartaSans_700Bold"],
        display: ["PlusJakartaSans_800ExtraBold"],
        "display-semibold": ["PlusJakartaSans_700Bold"],
        "display-black": ["PlusJakartaSans_800ExtraBold"],
      },
      colors: {
        ...themed,
        accent: colors.accent,
        "accent-ink": colors.accentInk,
        avatar: colors.avatar,
      },
    },
  },
  plugins: [],
};
