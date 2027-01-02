/**
 * Every price on the site comes from this file, as [euros, Tunisian dinars].
 * In the locale files, {{p.<id>}} prints the euro price and {{q.<id>}} the dinar price.
 */
export const PRICES = {
  websites: [490, 1490],
  'video-creation': [190, 590],
  'graphic-design': [190, 590],
  'marketing-strategy': [190, 590],
  automation: [290, 890],
  seo: [190, 590], // per month
  'ai-search-aeo': [240, 740],
  printing: [90, 290],
  launch: [590, 1790],
  growth: [790, 2390],
  autopilot: [349, 1090], // per month
} satisfies Record<string, [number, number]>;

/** Domain name and hosting of a client's website, per year, in euros. Prints as {{hosting}}. */
export const YEARLY_HOSTING_EUR = 39;

export type PriceId = keyof typeof PRICES;

export const MONTHLY: readonly string[] = ['seo', 'autopilot'];

export function formatPrice([eur, tnd]: readonly number[], lang: string) {
  // Arabic keeps plain digits: in Tunisia "1,490" would read as one dinar and 490 millimes.
  const n = (v: number) =>
    lang === 'ar' ? String(v) : v.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-US').replace(/\s/g, '\u00a0');
  const euros = lang === 'en' ? `€${n(eur)}` : `${n(eur)}\u00a0${lang === 'ar' ? 'يورو' : '€'}`;
  const dinars = `${n(tnd)}\u00a0${lang === 'ar' ? 'دينار' : 'TND'}`;
  return lang === 'ar'
    ? { euros, dinars, main: dinars, other: euros }
    : { euros, dinars, main: euros, other: dinars };
}

/** Fills the {{p.<id>}} and {{q.<id>}} placeholders. Shared by the site and the chat Worker. */
export function withPrices(lang: string, strings: Record<string, string>) {
  return Object.fromEntries(
    Object.entries(strings).map(([key, text]) => [
      key,
      text.replace(/\{\{([pq])\.([\w-]+)\}\}/g, (_, currency, id) => {
        const { euros, dinars } = formatPrice(PRICES[id as PriceId], lang);
        return currency === 'p' ? euros : dinars;
      }).replaceAll('{{hosting}}', formatPrice([YEARLY_HOSTING_EUR, 0], lang).euros),
    ])
  );
}
