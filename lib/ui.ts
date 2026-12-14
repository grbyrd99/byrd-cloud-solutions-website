// Shared button styles. Colors come from the logo (see app/globals.css).
// Contrast: navy text on the teal accent is about 5.6:1 (WCAG AA).

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-base font-semibold transition-colors";

// Teal button with navy text. The main call to action on every page.
export const btnPrimary = `${base} bg-accent text-navy-950 hover:bg-accent-soft`;

// Outline button for dark (navy) sections.
export const btnOutlineOnDark = `${base} border border-white/70 text-white hover:bg-white/10`;

// Outline button for light sections.
export const btnOutlineOnLight = `${base} border border-navy-800 text-navy-800 hover:bg-navy-800 hover:text-white`;
