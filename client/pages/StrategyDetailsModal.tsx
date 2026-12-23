import * as React from 'react';
import { Button } from '../components/ld/Button';
import { Icon } from '../components/ld/Icons';

// ─── Donut chart ─────────────────────────────────────────────────────────────
const SEGMENTS = [
  { label: 'Sponsored Search', pct: 54, amount: '$2.97K', color: '#993EF4' },
  { label: 'Onsite Display',   pct: 28, amount: '$1.54K', color: '#0053E2' },
  { label: 'Offsite Display',  pct: 18, amount: '$990',   color: '#4DBDF5' },
];

function DonutChart({ hovered, onHover }: {
  hovered: number | null;
  onHover: (i: number | null) => void;
}) {
  const cx = 100, cy = 100, r = 58, strokeW = 28;
  const C = 2 * Math.PI * r;

  let offset = 0;
  return (
    <svg width="200" height="200" viewBox="0 0 200 200" style={{ display: 'block' }}>
      {/* White background circle */}
      <circle cx={cx} cy={cy} r={r + strokeW / 2 + 2} fill="#fff" />
      {/* Segments */}
      {SEGMENTS.map((seg, i) => {
        const len = (seg.pct / 100) * C;
        const dashOffset = -(offset) + C / 4;
        offset += len;
        return (
          <circle
            key={seg.label}
            cx={cx} cy={cy} r={r}
            fill="none"
            stroke={seg.color}
            strokeWidth={hovered === i ? strokeW + 5 : strokeW}
            strokeDasharray={`${len} ${C - len}`}
            strokeDashoffset={dashOffset}
            style={{ transition: 'stroke-width 0.15s', cursor: 'pointer' }}
            onMouseEnter={() => onHover(i)}
            onMouseLeave={() => onHover(null)}
          />
        );
      })}
      {/* Inner white hole */}
      <circle cx={cx} cy={cy} r={r - strokeW / 2 - 2} fill="#fff" />
    </svg>
  );
}

// ─── Table rows ───────────────────────────────────────────────────────────────
const TABLE_ROWS = [
  {
    audience: 'New pet owners',
    channel: 'Sponsored Search',
    funnel: 'Lower funnel',
    reason: <>Converts <strong>active category demand</strong> from shoppers researching pet care products. <strong>High placement in search results</strong> offers higher conversion.</>,
  },
  {
    audience: 'New pet owners',
    channel: 'Onsite Display',
    funnel: 'Mid / lower funnel',
    reason: <>Builds familiarity and <strong>encourages repeat purchases</strong> during early ownership stages. This level can add up to $2K to <strong>down-funnel conversions</strong>.</>,
  },
  {
    audience: 'Lifestyle wellness shoppers',
    channel: 'Offsite Display',
    funnel: 'Upper / mid funnel',
    reason: <>Introduces the brand to shoppers interested in <strong>premium wellness products in social media</strong> before purchase intent develops. <strong>High social media engagement</strong> heightens interest in brand.</>,
  },
];

const BULLETS = [
  'Geo-based incrementality testing to measure true sales lift',
  'Cross-channel attribution reporting beyond last-click',
  'Weekly optimization, monthly budget reallocation, quarterly strategy reviews',
];

const TAGS = ['Balanced ROAS efficiency', 'Cross-channel attribution', 'Incrementality-aware optimization'];

// ─── Donut + legend with shared hover state ─────────────────────────────────
function DonutWithLegend() {
  const [hov, setHov] = React.useState<number | null>(null);
  return (
    <>
      <DonutChart hovered={hov} onHover={setHov} />
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {SEGMENTS.map((seg, i) => (
          <div key={seg.label}
            style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'default', opacity: hov !== null && hov !== i ? 0.35 : 1, transition: 'opacity 0.15s' }}
            onMouseEnter={() => setHov(i)}
            onMouseLeave={() => setHov(null)}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: seg.color, flexShrink: 0 }} />
            <span style={{ fontSize: 13, fontWeight: 600, color: '#2E2F32', flex: 1 }}>{seg.label}</span>
            <span style={{ fontSize: 12, color: '#74767C', width: 32, textAlign: 'right' }}>{seg.pct}%</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#2E2F32', width: 44, textAlign: 'right' }}>{seg.amount}</span>
          </div>
        ))}
      </div>
    </>
  );
}

// ─── Modal ────────────────────────────────────────────────────────────────────
export default function StrategyDetailsModal({ onClose }: { onClose: () => void }) {
  // Close on overlay click
  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  // Trap escape key
  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div
      onClick={handleOverlayClick}
      style={{
        position: 'fixed', inset: 0, zIndex: 2000,
        backgroundColor: 'rgba(0,0,0,0.45)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 24,
      }}
    >
      <div style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        width: '100%',
        maxWidth: 1080,
        maxHeight: '90vh',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'var(--ld-semantic-font-family-sans, "Everyday Sans UI", sans-serif)',
        boxShadow: '0 8px 40px rgba(0,0,0,0.18)',
      }}>
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '20px 24px',
          borderBottom: '1px solid #E8EAED',
          flexShrink: 0,
        }}>
          <span style={{ fontSize: 18, fontWeight: 700, color: '#2E2F32' }}>Channel strategy</span>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', padding: 4, cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          >
            <Icon name="Close" size="small" style={{ color: '#2E2F32' }} />
          </button>
        </div>

        {/* Scrollable body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>

          {/* Channel allocation */}
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#2E2F32', margin: '0 0 16px' }}>Channel mix</h2>

          <div style={{ display: 'flex', gap: 24, marginBottom: 28 }}>
            {/* Donut + legend */}
            <div style={{
              flexShrink: 0, width: 280,
              border: '1px solid #E8EAED', borderRadius: 12, padding: '16px',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
            }}>
              <DonutWithLegend />
            </div>

            {/* Table */}
            <div style={{ flex: 1, border: '1px solid #E8EAED', borderRadius: 12, overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                <thead>
                  <tr style={{ backgroundColor: '#FAFAFA' }}>
                    {['Audience', 'Channel', 'Funnel position', 'Reason'].map((h) => (
                      <th key={h} style={{
                        padding: '10px 14px', textAlign: 'left',
                        fontSize: 12, fontWeight: 700, color: '#2E2F32',
                        borderBottom: '1px solid #E8EAED',
                      }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {TABLE_ROWS.map((row, i) => (
                    <tr key={i} style={{ borderBottom: i < TABLE_ROWS.length - 1 ? '1px solid #E8EAED' : 'none' }}>
                      <td style={{ padding: '12px 14px', color: '#2E2F32', verticalAlign: 'top', whiteSpace: 'nowrap' }}>{row.audience}</td>
                      <td style={{ padding: '12px 14px', color: '#2E2F32', verticalAlign: 'top', whiteSpace: 'nowrap' }}>{row.channel}</td>
                      <td style={{ padding: '12px 14px', color: '#74767C', verticalAlign: 'top', whiteSpace: 'nowrap' }}>{row.funnel}</td>
                      <td style={{ padding: '12px 14px', color: '#2E2F32', verticalAlign: 'top', lineHeight: 1.55 }}>{row.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Measurement and optimization */}
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#2E2F32', margin: '0 0 12px' }}>Measurement and optimization</h2>
          <ul style={{ margin: '0 0 14px', paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6, listStyleType: 'disc' }}>
            {BULLETS.map((b, i) => (
              <li key={i} style={{ fontSize: 12, color: '#2E2F32', lineHeight: 1.55 }}>{b}</li>
            ))}
          </ul>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {TAGS.map((tag) => (
              <span key={tag} style={{
                fontSize: 12, color: '#2E2F32',
                border: '1px solid #C0C3C7',
                borderRadius: 999, padding: '4px 12px',
                backgroundColor: '#FFFFFF',
              }}>{tag}</span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div style={{
          display: 'flex', justifyContent: 'flex-end',
          padding: '16px 24px',
          borderTop: '1px solid #E8EAED',
          flexShrink: 0,
        }}>
          <Button variant="primary" size="medium" onClick={onClose}>Close</Button>
        </div>
      </div>
    </div>
  );
}
