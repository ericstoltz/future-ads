import * as React from 'react';
import { TellMeMore, CtaButton } from './FeedCard';

function HorizontalBar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
      <div style={{ fontSize: 10, color: '#74767C', width: 55, flexShrink: 0, textAlign: 'right' }}>{label}</div>
      <div style={{ flex: 1, height: 10, backgroundColor: '#F2F3F4', borderRadius: 4, overflow: 'hidden' }}>
        <div style={{ width: `${(value / max) * 100}%`, height: '100%', backgroundColor: color, borderRadius: 4 }}/>
      </div>
    </div>
  );
}

export default function BudgetIncreaseCard() {
  return (
    <div style={{ backgroundColor: '#FFFFFF', borderRadius: 12, border: '1px solid #E8EAED', overflow: 'hidden' }}>
      <div style={{ padding: '16px 20px' }}>
        {/* Eyebrow */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          <span style={{ fontSize: 12, color: '#74767C' }}>Budget items are below daily limits, making up to <strong>5K</strong> in customer sales</span>
        </div>

        <div style={{ display: 'flex', gap: 20 }}>
          {/* Left: chart area */}
          <div style={{ flex: 1 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'baseline', gap: 4,
              backgroundColor: '#FEF9EC', borderRadius: 6, padding: '4px 10px', marginBottom: 12,
            }}>
              <span style={{ fontSize: 18, fontWeight: 700, color: '#D97706' }}>-$5k</span>
              <span style={{ fontSize: 11, color: '#D97706' }}>Potential sales decline</span>
            </div>

            <HorizontalBar label="Campaign A" value={70} max={100} color="#D97706"/>
            <HorizontalBar label="Campaign B" value={55} max={100} color="#F59E0B"/>
            <HorizontalBar label="Campaign C" value={40} max={100} color="#FCD34D"/>

            <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, backgroundColor: '#D97706' }}/>
                <span style={{ fontSize: 10, color: '#74767C' }}>Below target</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, backgroundColor: '#F2F3F4' }}/>
                <span style={{ fontSize: 10, color: '#74767C' }}>Missed revenue</span>
              </div>
            </div>
          </div>

          {/* Right: campaign details */}
          <div style={{
            flexShrink: 0, width: 200,
            backgroundColor: '#F8F9FA', borderRadius: 8, padding: '12px 14px',
            display: 'flex', flexDirection: 'column', gap: 8,
          }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#2E2F32' }}>Campaign: Pro Allergy Relief</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
              <div>
                <div style={{ color: '#74767C', fontSize: 11 }}>Current daily budget</div>
                <div style={{ fontWeight: 700, color: '#2E2F32' }}>$400</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ color: '#74767C', fontSize: 11 }}>Rec. daily budget</div>
                <div style={{ fontWeight: 700, color: '#16A34A' }}>$460 <span style={{ fontSize: 10, color: '#16A34A' }}>+15%</span></div>
              </div>
            </div>
            <div style={{ borderTop: '1px solid #E8EAED', paddingTop: 8 }}>
              <div style={{ fontSize: 11, color: '#74767C' }}>Potential sales</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#2E2F32' }}>+$2K–5K</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: '#74767C' }}>Potential impressions</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#2E2F32' }}>+$1.2K–$300K</div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16, paddingTop: 12, borderTop: '1px solid #F2F3F4', marginTop: 12 }}>
          <TellMeMore />
          <CtaButton label="Update budget" />
        </div>
      </div>
    </div>
  );
}
