// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { CountryCode } from '@onlyroi/core';
import { useSource } from '../data/source-context';

/** A country's flag as a small round image. Decoration: the country's name is always written beside it. */
export function Flag({ code }: { code: CountryCode }) {
  const source = useSource();
  return <img src={source.flagUrl(code)} alt="" width={16} height={16} className="size-4 flex-none rounded-full" />;
}
