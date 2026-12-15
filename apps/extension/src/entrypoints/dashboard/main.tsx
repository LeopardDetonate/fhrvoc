// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { CrashScreen } from '@onlyroi/ui';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { comeForwardWhenAsked } from '../../dashboard-tab/come-forward';
import { POPUP_COPY } from '../../popup/copy';
import { DashboardGate } from './dashboard-gate';
import '../../styles/app.css';

comeForwardWhenAsked();

const root = document.getElementById('root');
if (root) {
  createRoot(root).render(
    <StrictMode>
      <CrashScreen copy={POPUP_COPY.crashed}>
        <DashboardGate />
      </CrashScreen>
    </StrictMode>,
  );
}
