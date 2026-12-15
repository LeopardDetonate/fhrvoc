// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/**
 * The largest size at which a line of digits fits a width, never above `max`. Digits, signs and separators in
 * the certificate's face are close to one width, so a count of characters is measure enough.
 */
export function fitSize(text: string, width: number, max: number, advance: number): number {
  return Math.min(max, Math.floor(width / (Math.max(1, text.length) * advance)));
}
