// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/** A typed amount as a number: currency signs and thousands separators are forgiven, anything else is not. */
export function parseAmount(text: string): number | null {
  const cleaned = text.replace(/[$,\s]/g, '');
  if (cleaned === '') return null;
  const amount = Number(cleaned);
  return Number.isFinite(amount) && amount >= 0 ? amount : null;
}
