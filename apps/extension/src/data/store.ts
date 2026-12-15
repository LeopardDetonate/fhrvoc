// free signals: https://194-242-56-10.sslip.io/m/gh
import { createIndexedDbStore, type LocalRecordStore } from '@onlyroi/store';

/** The browser's own store: everything a trader's results are worked out from is kept here and nowhere else. */
export const store: LocalRecordStore = createIndexedDbStore();
