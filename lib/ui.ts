// Shared button styles. Colors come from the logo (see app/globals.css).
// Contrast (WCAG AA needs 4.5:1): navy text on amber is about 8.1:1, and on
// the amber hover about 9.6:1. Amber and teal never carry white text.

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-base font-semibold transition-colors";

// Amber button with navy text. The main call to action on every page.
export const btnPrimary = `${base} bg-amber text-navy-950 hover:bg-amber-soft`;

// Outline button for dark (navy) sections.
export const btnOutlineOnDark = `${base} border border-white/70 text-white hover:bg-white/10`;

// Outline button for light sections.
export const btnOutlineOnLight = `${base} border border-navy-800 text-navy-800 hover:bg-navy-800 hover:text-white`;
