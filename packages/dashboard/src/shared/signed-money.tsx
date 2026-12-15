// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { cn } from '@onlyroi/ui';
import { formatSignedMoney } from '../format/money';

export function SignedMoney({ value }: { value: number }) {
  return (
    <span className={cn('tabular-nums', value > 0 && 'text-gain', value < 0 && 'text-loss')}>
      {formatSignedMoney(value)}
    </span>
  );
}
