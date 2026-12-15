// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { StoredRecord } from './types';

export function groupByFirm(records: readonly StoredRecord[]): Map<string, StoredRecord[]> {
  const groups = new Map<string, StoredRecord[]>();
  for (const record of records) {
    const group = groups.get(record.firm);
    if (group) group.push(record);
    else groups.set(record.firm, [record]);
  }
  return groups;
}
