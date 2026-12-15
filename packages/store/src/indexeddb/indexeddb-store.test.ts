// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import 'fake-indexeddb/auto';
import { describeStoreContract } from '../testing/store-contract';
import { createIndexedDbStore } from './indexeddb-store';

let counter = 0;
describeStoreContract('indexeddb', () => createIndexedDbStore(`test-${(counter += 1)}`));
