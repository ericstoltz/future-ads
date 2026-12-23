import * as React from 'react';
import { MagicIcon } from './MagicIcon';
import { Button } from '../../components/ld/Button';

const PURPLE = 'var(--ld-semantic-color-text-accent-purple, #63327E)';

const UsersIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M9.0003 4.78516C9.0003 4.23287 8.55259 3.78516 8.00031 3.78516C7.44802 3.78516 7.00031 4.23287 7.00031 4.78516C7.00031 5.33744 7.44802 5.78516 8.00031 5.78516V6.78516C6.89574 6.78516 6.00031 5.88973 6.00031 4.78516C6.00031 3.68059 6.89574 2.78516 8.00031 2.78516C9.10488 2.78516 10.0003 3.68059 10.0003 4.78516C10.0003 5.88973 9.10488 6.78516 8.00031 6.78516V5.78516C8.55259 5.78516 9.0003 5.33744 9.0003 4.78516Z" fill={PURPLE}/>
    <path d="M4.75031 5.53516C4.75031 5.12094 4.41452 4.78516 4.00031 4.78516C3.58609 4.78516 3.25031 5.12094 3.25031 5.53516C3.25031 5.94937 3.58609 6.28516 4.00031 6.28516V7.28516C3.03381 7.28516 2.25031 6.50165 2.25031 5.53516C2.25031 4.56866 3.03381 3.78516 4.00031 3.78516C4.9668 3.78516 5.75031 4.56866 5.75031 5.53516C5.75031 6.50165 4.9668 7.28516 4.00031 7.28516V6.28516C4.41452 6.28516 4.75031 5.94937 4.75031 5.53516Z" fill={PURPLE}/>
    <path d="M12.7503 5.53516C12.7503 5.12094 12.4145 4.78516 12.0003 4.78516C11.5861 4.78516 11.2503 5.12094 11.2503 5.53516C11.2503 5.94937 11.5861 6.28516 12.0003 6.28516V7.28516C11.0338 7.28516 10.2503 6.50165 10.2503 5.53516C10.2503 4.56866 11.0338 3.78516 12.0003 3.78516C12.9668 3.78516 13.7503 4.56866 13.7503 5.53516C13.7503 6.50165 12.9668 7.28516 12.0003 7.28516V6.28516C12.4145 6.28516 12.7503 5.94937 12.7503 5.53516Z" fill={PURPLE}/>
    <path d="M3.53156 7.82268C3.92985 7.75969 4.33602 7.77723 4.72589 7.87444C4.47921 8.1518 4.26898 8.45935 4.09991 8.78948C3.96257 8.78265 3.82453 8.78836 3.68781 8.80999C3.37605 8.85931 3.0799 8.98192 2.82452 9.16741C2.56936 9.35287 2.36131 9.59631 2.21808 9.87737C2.07488 10.1585 2.00031 10.4701 2.00031 10.7856V13.2121H1.0278L1.00031 10.7856C1.00031 10.3122 1.11258 9.84505 1.32745 9.42327C1.5424 9.00154 1.85465 8.63605 2.23761 8.35784C2.62058 8.07978 3.0641 7.89665 3.53156 7.82268Z" fill={PURPLE}/>
    <path d="M11.2747 7.87444C11.6646 7.77723 12.0708 7.75969 12.4691 7.82268C12.9365 7.89665 13.38 8.07978 13.763 8.35784C14.146 8.63605 14.4582 9.00154 14.6732 9.42327C14.888 9.84505 15.0003 10.3122 15.0003 10.7856V13.2121H14.0003V10.7856C14.0003 10.4701 13.9257 10.1585 13.7825 9.87737C13.6393 9.59631 13.4313 9.35287 13.1761 9.16741C12.9207 8.98192 12.6246 8.85931 12.3128 8.80999C12.1754 8.78826 12.0367 8.78248 11.8987 8.78948C11.7299 8.45955 11.5211 8.15165 11.2747 7.87444Z" fill={PURPLE}/>
    <path d="M9.34015 7.4156C8.91551 7.23971 8.45993 7.149 8.00031 7.149C7.54068 7.149 7.0851 7.23971 6.66046 7.4156C6.236 7.59149 5.85059 7.8495 5.5257 8.17439C5.20081 8.49928 4.94279 8.88469 4.76691 9.30915C4.59102 9.73379 4.50031 10.1894 4.50031 10.649V13.2121H5.50031V10.649C5.50031 10.3207 5.5651 9.99528 5.69073 9.69197C5.81637 9.38878 6.00066 9.11348 6.23273 8.88142C6.46479 8.64936 6.74009 8.46506 7.04327 8.33943C7.34659 8.21379 7.672 8.149 8.00031 8.149C8.32861 8.149 8.65402 8.21379 8.95734 8.33943C9.26052 8.46506 9.53582 8.64936 9.76788 8.88142C9.99995 9.11348 10.1842 9.38878 10.3099 9.69197C10.4355 9.99528 10.5003 10.3207 10.5003 10.649V13.2121H11.5003V10.649C11.5003 10.1894 11.4096 9.73379 11.2337 9.30915C11.0578 8.88469 10.7998 8.49928 10.4749 8.17439C10.15 7.8495 9.76461 7.59149 9.34015 7.4156Z" fill={PURPLE}/>
  </svg>
);

const VDiv = () => (
  <div style={{ width: 1, height: 40, backgroundColor: '#E3E4E5', flexShrink: 0 }} />
);

function MetricCol({ label, value, delta, deltaColor = '#2A8703' }: {
  label: string; value: string; delta: string; deltaColor?: string;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
      <span style={{ fontSize: 14, fontWeight: 400, color: '#000' }}>{label}</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <span style={{ fontSize: 16, fontWeight: 700, color: '#000' }}>{value}</span>
        <span style={{ fontSize: 12, color: deltaColor }}>{delta}</span>
      </div>
    </div>
  );
}

function AudienceRow({ count, name, roas, roasDelta, impressions, impDelta, ntb, ntbDelta, deltaColor }: {
  count: string; name: string;
  roas: string; roasDelta: string;
  impressions: string; impDelta: string;
  ntb: string; ntbDelta: string;
  deltaColor?: string;
}) {
  const dc = deltaColor ?? '#2A8703';
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 16,
      padding: '12px 16px', borderRadius: 16,
      border: '1px solid #E3E4E5', backgroundColor: '#FFF',
    }}>
      {/* Audience pill */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '8px 12px', borderRadius: 999,
        border: '1px solid var(--ld-semantic-color-separator, #E3E4E5)',
        backgroundColor: 'var(--ld-semantic-color-fill-accent-purple-subtle, #F2E4FC)',
        whiteSpace: 'nowrap', flexShrink: 0,
      }}>
        <UsersIcon />
        <span style={{ fontSize: 14, fontWeight: 700, color: PURPLE }}>{count}</span>
        <span style={{ fontSize: 14, fontWeight: 400, color: PURPLE }}>{name}</span>
      </div>

      {/* Metrics */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginLeft: 'auto' }}>
        <MetricCol label="RoAS" value={roas} delta={roasDelta} deltaColor={dc} />
        <VDiv />
        <MetricCol label="Impressions" value={impressions} delta={impDelta} deltaColor={dc} />
        <VDiv />
        <MetricCol label="NTB%" value={ntb} delta={ntbDelta} deltaColor={dc} />
      </div>
    </div>
  );
}

function SectionLabel({ title, sub }: { title: string; sub: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
      <span style={{ fontSize: 14, fontWeight: 700, color: '#000' }}>{title}</span>
      <button style={{ background: 'none', border: 'none', padding: 0, fontSize: 12, color: '#74767C', textDecoration: 'underline', cursor: 'pointer' }}>{sub}</button>
    </div>
  );
}

export function AudienceBenchmarkCard() {
  return (
    <div style={{ backgroundColor: '#FFF', borderRadius: 16, boxShadow: '0 -1px 2px 0 rgba(0,0,0,0.10), 0 1px 2px 1px rgba(0,0,0,0.15)', overflow: 'hidden', flex: 1, height: 594, display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px 24px 0' }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#2E2F32', margin: 0 }}>Audience benchmark</h2>
        <Button variant="tertiary" size="small">View all audiences</Button>
      </div>

      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: 16, flex: 1 }}>

        {/* AI insight */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
          <MagicIcon size={24} style={{ marginTop: 1, flexShrink: 0 }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <p style={{ margin: 0, fontSize: 14, color: '#2E2F32', lineHeight: 1.5 }}>
              "New pet owners" yield{' '}
              <strong style={{ color: '#2A8703' }}>2.3x ROAS and 12.5K impressions</strong>
              , your strongest segment. "Pet health needs" audiences underperform, reducing efficiency.{' '}
              <strong>Focus spending on top audiences for better returns and customer growth.</strong>
            </p>
            <button style={{ background: 'none', border: 'none', padding: 0, fontSize: 14, color: '#2E2F32', textDecoration: 'underline', cursor: 'pointer', textAlign: 'left', width: 'fit-content' }}>
              Optimize audience mix
            </button>
          </div>
        </div>

        {/* Audience sections — vertically centered, 48px gap between them */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 48 }}>

          {/* Top performing */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <SectionLabel title="Top performing audience" sub="vs benchmark" />
            <AudienceRow
              count="11.2M" name="New pet owners"
              roas="2.3x" roasDelta="↑9%"
              impressions="12.5K" impDelta="↑12%"
              ntb="6%" ntbDelta="↑12%"
            />
          </div>

          {/* Low performing */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <SectionLabel title="Low performing audience" sub="vs benchmark" />
            <AudienceRow
              count="6.3M" name="Pet health needs"
              roas="1.2x" roasDelta="↓3%"
              impressions="8.2K" impDelta="↓8%"
              ntb="2%" ntbDelta="↓16%"
              deltaColor="#EA1100"
            />
          </div>

        </div>

      </div>
    </div>
  );
}
