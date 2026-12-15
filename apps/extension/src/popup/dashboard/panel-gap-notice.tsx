// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { GapNotice } from '@onlyroi/dashboard';
import { dashboardSource } from '../../data/dashboard-source';

export default function PanelGapNotice() {
  return <GapNotice source={dashboardSource} />;
}
