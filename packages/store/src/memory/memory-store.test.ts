// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { describeStoreContract } from '../testing/store-contract';
import { createMemoryStore } from './memory-store';

describeStoreContract('memory', createMemoryStore);
