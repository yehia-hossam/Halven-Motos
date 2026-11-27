// Theme tokens → CSS variables (applied in app/layout.tsx). Change values here to re-theme.
export const theme = {
  ink: "#0b0b10", bone: "#f4f1ea", accent: "#f5c400", steel: "#6b6f7a", line: "rgba(11,11,16,0.12)",
  fontDisplay: "'Arial Narrow','Helvetica Neue',Impact,Arial,sans-serif",
  fontBody: "'Helvetica Neue',Helvetica,Arial,system-ui,sans-serif",
};
export const themeVars = {
  "--c-ink": theme.ink, "--c-bone": theme.bone, "--c-accent": theme.accent, "--c-steel": theme.steel,
  "--c-line": theme.line, "--font-display": theme.fontDisplay, "--font-body": theme.fontBody,
} as Record<string, string>;
