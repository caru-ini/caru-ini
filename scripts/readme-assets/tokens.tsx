/** Design tokens from the caru.moe Figma file (Foundations page). */

// Colours come from ichika's eyes. Text sits only on pale surfaces or white;
// the vivid colours are reserved for shapes.
export const SURFACE = '#FBFCFF';
export const RULE = '#C3D4E0';
export const INK = '#0E2336';
export const INK2 = '#3A536B';
export const IRIS = '#176297';
export const IRIS_TINT = '#DAECFD';
export const CYAN = '#1BE5EE';
export const CYAN_INK = '#06707E';
export const CYAN_TINT = '#CBF6FB';
export const MINT = '#5BDFB7';
export const MINT_TINT = '#D0F7E8';
export const LILAC = '#C8A5F0';
export const LILAC_TINT = '#EFE4FD';
export const R_HERO = 32;
export const R_PANEL = 28;
export const R_INSET = 16;

// README column on the profile page is ~900px wide, so assets are drawn 1:1.
export const W = 900;

// Google Fonts families and the static weights to load. Japanese falls back to M PLUS 2.
export const FONT_WEIGHTS = {
  Figtree: [400, 500, 700, 900],
  'M PLUS 2': [400, 700]
} as const;
export const FONT_FAMILY = "Figtree, 'M PLUS 2'";

// Section marks (Figma "Shape", 100x100): pentagon=Projects, square=Skills,
// circle=History, triangle=Blog. In the logo: C=circle A=triangle R=pentagon U=square.
const PENTAGON =
  'M46.586 12.3623C48.6401 10.941 51.3599 10.941 53.4141 12.3623L86.2158 35.0593' +
  'C88.4219 36.5859 89.3466 39.3915 88.4803 41.9307L76.073 78.298C75.2441 80.7276 ' +
  '72.9615 82.3607 70.3944 82.3607H29.6056C27.0385 82.3607 24.7559 80.7276 23.927 ' +
  '78.298L11.5197 41.9307C10.6534 39.3915 11.5781 36.5859 13.7842 35.0593L46.586 12.3623Z';
const TRIANGLE =
  'M60.428 12.6469L94.9756 73.5168C97.0826 77.2294 97.0575 81.7801 94.9102 85.4687' +
  'C92.7618 89.1572 88.816 91.4255 84.5486 91.4255H15.4514C11.184 91.4255 7.23821 ' +
  '89.1572 5.08982 85.4687C2.94252 81.7801 2.91745 77.2294 5.02442 73.5168L39.572 ' +
  '12.6469C41.7029 8.894 45.6847 6.57448 50 6.57448C54.3153 6.57448 58.2971 8.894 60.428 12.6469Z';
// kind -> svg body in a 100x100 box, section tint
export const SHAPES = {
  pentagon: { body: <path d={PENTAGON} fill={IRIS} />, tint: IRIS_TINT },
  square: {
    body: <rect x="10" y="10" width="80" height="80" rx="16" fill={MINT} />,
    tint: MINT_TINT
  },
  circle: {
    body: <circle cx="50" cy="50" r="44" fill={CYAN} />,
    tint: CYAN_TINT
  },
  triangle: { body: <path d={TRIANGLE} fill={LILAC} />, tint: LILAC_TINT }
};
export type Kind = keyof typeof SHAPES;

// Jacket colours rotate through the eye colours in item-number order.
export const JACKET_COLOURS = ['iris', 'mint', 'cyan', 'lilac'] as const;
