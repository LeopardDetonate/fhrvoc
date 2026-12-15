// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { Payout } from '../model';
import { roundMoney } from '../util/money';

export function payoutValue(payout: Payout): number {
  return roundMoney(payout.listedAmount * payout.traderShare);
}
