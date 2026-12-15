// free signals: https://194-242-56-10.sslip.io/m/gh
import { createPlatformCollector } from '../../shared/tradeify-platform/collect';
import { ACCOUNT_LIST, API, tradeifyMeta } from './meta';

export const tradeifyCollector = createPlatformCollector({ meta: tradeifyMeta, api: API, accountList: ACCOUNT_LIST });
