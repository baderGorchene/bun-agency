/** Real pixel sizes: [width, height, width of the phone copy]. Update these when a drawing is replaced. */
const DRAWINGS: Record<string, [width: number, height: number, phone: number]> = {
  'ai-search-aeo': [1344, 756, 960],
  'cafe-empty': [1152, 648, 960],
  'cover-back': [864, 616, 600],
  'cover-girl': [820, 1050, 600],
  'heroine-arrives': [760, 932, 600],
  'owner-worried': [720, 854, 600],
};

/**
 * Everything an <img> needs for a drawing that has a lighter copy for phones, in public/manga/phone/.
 * On phones `sizes` asks for a third of the phone copy's width on purpose: that copy then covers even 3x
 * screens, which would otherwise fetch the full drawing. From 768px up the full drawing is used.
 */
export function withPhone(name: string) {
  const [width, height, phone] = DRAWINGS[name] ?? [1152, 864, 800];
  const src = `/manga/${name}.webp`;
  return {
    sizes: `(max-width: 767px) ${phone / 3}px, ${width}px`,
    srcSet: `/manga/phone/${name}.webp ${phone}w, ${src} ${width}w`,
    src,
    width,
    height,
  };
}
