/**
 * src plus a lighter copy for phones, kept in public/manga/phone/ under the same name.
 * `sizes` understates the width on phones on purpose: a very sharp screen would otherwise fetch the
 * full drawing, for detail nobody can see at that size. From 768px up the full drawing is used.
 */
export function withPhone(src: string) {
  const name = src.split('/').pop()!.replace(/\.\w+$/, '.webp');
  return { sizes: '(max-width: 767px) 160px, 1152px', srcSet: `/manga/phone/${name} 640w, ${src} 1152w`, src };
}
