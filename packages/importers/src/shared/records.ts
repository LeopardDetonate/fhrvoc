// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { RawRecord, RecordKind } from '../contract/raw-record';

export function ofKind(records: readonly RawRecord[], kind: RecordKind): RawRecord[] {
  return records.filter((record) => record.kind === kind);
}
