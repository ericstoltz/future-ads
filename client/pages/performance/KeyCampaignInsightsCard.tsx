import * as React from 'react';
import { MagicIcon } from './MagicIcon';
import { Button } from '../../components/ld/Button';

const CAMPAIGNS = [
  { name: 'Smart pets campaign',        roas: '4.2x', roasDelta: '↑18% MoM', roasUp: true,  sales: '$23.1K', salesDelta: '↑22% MoM', salesUp: true  },
  { name: 'New Product Launch',         roas: '3.8x', roasDelta: '↑21% MoM', roasUp: true,  sales: '$10.2K', salesDelta: '↑32% MoM', salesUp: true  },
  { name: 'Evergreen campaign for pets',roas: '2.1x', roasDelta: '↓8% MoM',  roasUp: false, sales: '$5.8K',  salesDelta: '↓6% MoM',  salesUp: false },
];

export function KeyCampaignInsightsCard() {
  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column',
      backgroundColor: '#FFF', borderRadius: 16,
      boxShadow: '0 -1px 2px 0 rgba(0,0,0,0.10), 0 1px 2px 1px rgba(0,0,0,0.15)',
      overflow: 'hidden', height: 594,
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px 24px 0' }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#2E2F32', margin: 0 }}>Key campaign insights</h2>
        <Button variant="tertiary" size="small">View all campaigns (15)</Button>
      </div>

      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: 24, flex: 1, justifyContent: 'center' }}>

        {/* KPI summary row */}
        <div style={{
          display: 'flex', alignItems: 'flex-start', padding: '12px 24px',
          borderRadius: 16, backgroundColor: '#FFF',
          border: '1px solid #E3E4E5',
        }}>
          {[
            { label: 'Total campaigns', value: '15' },
            { label: 'Pacing well',     value: '5'  },
            { label: 'Pacing under',    value: '6'  },
            { label: 'Pacing over',     value: '3'  },
          ].map((kpi, i) => (
            <React.Fragment key={kpi.label}>
              {i > 0 && <div style={{ width: 1, backgroundColor: '#E3E4E5', alignSelf: 'stretch', margin: '0 16px' }} />}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
                <span style={{ fontSize: 14, fontWeight: 400, color: '#515357', lineHeight: 1.43 }}>{kpi.label}</span>
                <span style={{ fontSize: 20, fontWeight: 700, color: '#000', lineHeight: 1.4 }}>{kpi.value}</span>
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* AI insight banner */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
          <MagicIcon size={24} style={{ marginTop: 1, flexShrink: 0 }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <p style={{ margin: 0, fontSize: 14, color: '#2E2F32', lineHeight: 1.5 }}>
              Your top-performing campaign achieved{' '}
              <strong style={{ color: '#2A8703' }}>4.2× ROAS and $23.1K in sales</strong>
              , while 6 campaigns remain under pace.{' '}
              <strong>Optimizing budget allocation could unlock +$38K in additional sales.</strong>
            </p>
            <button style={{ background: 'none', border: 'none', padding: 0, fontSize: 14, color: '#2E2F32', textDecoration: 'underline', cursor: 'pointer', textAlign: 'left', width: 'fit-content' }}>
              View all recommendations
            </button>
          </div>
        </div>

        {/* Campaign rows */}
        <div style={{ display: 'flex', flexDirection: 'column', borderRadius: 16, overflow: 'hidden', border: '1px solid #E3E4E5' }}>
          {CAMPAIGNS.map((c, i) => (
            <div key={c.name} style={{
              display: 'flex', alignItems: 'center',
              padding: '12px 16px',
              borderBottom: i < CAMPAIGNS.length - 1 ? '1px solid #E3E4E5' : 'none',
              backgroundColor: '#FFF',
            }}>
              <button style={{ flex: 1, background: 'none', border: 'none', padding: 0, fontSize: 14, color: '#000', textDecoration: 'underline', cursor: 'pointer', textAlign: 'left', lineHeight: 1.5 }}>
                {c.name}
              </button>
              <div style={{ display: 'flex', gap: 13, flexShrink: 0, padding: '0 24px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2, width: 75 }}>
                  <span style={{ fontSize: 14, fontWeight: 400, color: '#000' }}>RoAS</span>
                  <span style={{ fontSize: 16, fontWeight: 700, color: '#000' }}>{c.roas}</span>
                  <span style={{ fontSize: 12, color: c.roasUp ? '#2A8703' : '#EA1100' }}>{c.roasDelta}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2, width: 75 }}>
                  <span style={{ fontSize: 14, fontWeight: 400, color: '#000' }}>Sales</span>
                  <span style={{ fontSize: 16, fontWeight: 700, color: '#000' }}>{c.sales}</span>
                  <span style={{ fontSize: 12, color: c.salesUp ? '#2A8703' : '#EA1100' }}>{c.salesDelta}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
