export function formatMonth(yyyyMm, language) {
  const locale = language === 'pt' ? 'pt-BR' : 'en-US';
  return new Date(`${yyyyMm}-01T00:00:00`).toLocaleDateString(locale, {
    month: 'short',
    year: 'numeric',
  });
}