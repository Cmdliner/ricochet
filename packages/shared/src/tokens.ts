export const colors = {
  dark: {
    canvas: "#0c0e13",
    surface: "#141720",
    raised: "#1d212c",
    line: "#2a2f3d",
    ink: "#f4f6fb",
    muted: "#99a1b4",
    /** The accent as small text on this background. */
    accentText: "#ff9a7b",
    danger: "#f87171",
    online: "#34d399",
  },
  light: {
    canvas: "#f6f7fa",
    surface: "#ffffff",
    raised: "#eceef4",
    line: "#e1e4ec",
    ink: "#12141c",
    muted: "#5b6375",
    accentText: "#bd421d",
    danger: "#b91c1c",
    online: "#1f9d68",
  },
  accent: "#e9714e",
  accentInk: "#1f0c05",
  avatar: {
    coral: "#ff9d9d",
    mint: "#7ee2bc",
    amber: "#ffcd6b",
    sky: "#92c4ff",
  },
} as const;

export const radius = { bubble: 18, card: 24, pill: 999 } as const;

export const space = { 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32 } as const;
