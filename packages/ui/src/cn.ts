// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}
