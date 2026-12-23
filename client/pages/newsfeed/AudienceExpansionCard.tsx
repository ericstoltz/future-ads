import * as React from 'react';
import { Icon } from '../../components/ld/Icons/Icons';
import { Button } from '../../components/ld/Button/Button';

const GradientSparkle = () => (
  <img
    src="https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F1c00ab48d7e84c92bd48f1a323da17fe"
    alt=""
    width={14}
    height={14}
    style={{ display: 'block', flexShrink: 0 }}
  />
);

const TellMeMore = () => (
  <button style={{
    display: 'flex', alignItems: 'center', gap: 5,
    background: 'none', border: 'none', cursor: 'pointer',
    padding: 0, fontFamily: 'inherit',
  }}>
    <GradientSparkle />
    <span style={{ fontSize: 13, color: '#2E2F32', textDecoration: 'underline' }}>Tell me more</span>
  </button>
);

const DATE_LABELS  = ['1/4','3/4','6/4','19/4','12/4','15/4','18/2','21/4','24/4','27/4','30/4'];
// Exact bar heights in px from Figma (max = 57px at index 7 / 21/4)
const BAR_HEIGHTS  = [31, 39, 49, 36, 26, 33, 40, 57, 50, 42, 31];
const BAR_DELTAS   = ['+18%','+22%','','','+28%','+31%','+25%','+35%','+29%','+20%','+14%'];
const DEFAULT_IDX  = 7; // 21/4 — tallest bar

function ImpressionsChart() {
  const [activeIdx, setActiveIdx] = React.useState(DEFAULT_IDX);

  return (
    <div>
      {/* Metric + period selector */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
        <span style={{ fontSize: 16, fontWeight: 700, color: '#2E2F32', lineHeight: 1.3 }}>13.2K</span>
        <span style={{ fontSize: 11, color: '#16A34A', fontWeight: 400, lineHeight: '16px' }}>↑ +4% vs current trend</span>
        <div style={{
          marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 4,
          fontSize: 11, color: '#2E2F32', border: '1px solid #E8EAED',
          borderRadius: 6, padding: '3px 10px', cursor: 'pointer', flexShrink: 0,
          userSelect: 'none', backgroundColor: '#FFFFFF',
        }}>
          30 days
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M6 9l6 6 6-6"/></svg>
        </div>
      </div>

      {/* Bar chart — paddingTop reserves space for tooltip above tallest bar */}
      <div style={{ paddingTop: 36 }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          {BAR_HEIGHTS.map((h, i) => {
            const isActive = i === activeIdx;
            const delta = BAR_DELTAS[i];
            return (
              <div
                key={i}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, cursor: 'pointer' }}
                onMouseEnter={() => setActiveIdx(i)}
              >
                {/* Bar */}
                <div style={{
                  position: 'relative',
                  width: 18,
                  height: h,
                  borderRadius: 8,
                  backgroundColor: isActive ? '#0053E2' : '#D6E5FF',
                  transition: 'background-color 0.15s',
                  flexShrink: 0,
                }}>
                  {/* Tooltip — only shown for active bar with a non-empty delta */}
                  {isActive && delta && (
                    <div style={{
                      position: 'absolute',
                      bottom: '100%',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      marginBottom: 8,
                      backgroundColor: '#2E2F32', color: '#fff',
                      fontSize: 12, fontWeight: 700, padding: '3px 8px',
                      borderRadius: 5, whiteSpace: 'nowrap',
                      display: 'flex', alignItems: 'center', gap: 4,
                      zIndex: 10,
                    }}>
                      <svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="#00AC4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="14 4 8.5 10 5.5 7 1 11"/>
                        <polyline points="10 4 14 4 14 8"/>
                      </svg>
                      {delta}
                      <div style={{
                        position: 'absolute', top: '100%', left: '50%',
                        transform: 'translateX(-50%)',
                        width: 0, height: 0,
                        borderLeft: '4px solid transparent',
                        borderRight: '4px solid transparent',
                        borderTop: '4px solid #2E2F32',
                      }} />
                    </div>
                  )}
                </div>

                {/* Label */}
                <span style={{
                  fontSize: 10, textAlign: 'center',
                  color: isActive ? '#0071DC' : '#515357',
                  fontWeight: isActive ? 700 : 400,
                  transition: 'color 0.15s',
                  lineHeight: 1,
                }}>
                  {DATE_LABELS[i]}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const CartIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4B5563" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 1 }}>
    <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
    <path d="M1 1h4l2.68 13.39a2 2 0 001.98 1.61h9.72a2 2 0 001.98-1.61L23 6H6"/>
  </svg>
);

const TrendUpIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4B5563" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 1 }}>
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
    <polyline points="17 6 23 6 23 12"/>
  </svg>
);

const DollarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4B5563" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 1 }}>
    <line x1="12" y1="1" x2="12" y2="23"/>
    <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
  </svg>
);

const BULLETS = [
  { Icon: CartIcon,    text: <>Based on <strong>12.3K</strong> verified shoppers' omni purchase history.</> },
  { Icon: TrendUpIcon, text: <>Boost reach by <strong>25–35%</strong> beyond current targeting.</> },
  { Icon: DollarIcon,  text: <>Drive up to <strong>+$6K</strong> in incremental sales.</> },
];

export default function AudienceExpansionCard() {
  return (
    <div style={{
      backgroundColor: '#FFFFFF',
      borderRadius: 16,
      border: '1px solid #E8EAED',
      overflow: 'hidden',
    }}>

      {/* Header */}
      <div style={{ padding: '24px 24px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Icon name="Users" size="medium" style={{ flexShrink: 0, color: '#2E2F32' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{
                display: 'inline-flex',
                padding: '2px 8px',
                borderRadius: 4,
                backgroundColor: '#F3EEF7',
                fontSize: 12,
                fontWeight: 400,
                color: '#452358',
                lineHeight: '16px',
                width: 'fit-content',
                whiteSpace: 'nowrap',
              }}>
                Recommendation
              </span>
              <span style={{ fontSize: 14, color: '#74767C' }}>
                Powered by <strong style={{ color: '#63327E' }}>Scintilla</strong>
              </span>
            </div>
            <div style={{ fontSize: 17, fontWeight: 700, color: '#2E2F32', lineHeight: '28px' }}>
              Target "Allergy Prone Pet Owners" to gain{' '}
              <span style={{ color: '#2A8703' }}>↑25–35%</span>
              {' '}more reach and revenue.
            </div>
          </div>
        </div>
      </div>

      {/* Two-column body — equal panels, 16px gap */}
      <div style={{ display: 'flex', gap: 16, padding: '16px 24px 0', alignItems: 'stretch' }}>

        {/* Left — white bordered panel with bullets */}
        <div style={{
          flex: '0 0 calc(50% - 8px)',
          minWidth: 0,
          backgroundColor: '#FFFFFF',
          border: '1px solid rgba(227, 228, 229, 0.87)',
          borderRadius: 12,
          padding: '17px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          justifyContent: 'center',
        }}>
          {BULLETS.map(({ Icon: BulletIcon, text }, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
              <BulletIcon />
              <span style={{ fontSize: 12, color: '#4A4B4F', lineHeight: 1.5 }}>{text}</span>
            </div>
          ))}
        </div>

        {/* Right — subtle background panel with chart */}
        <div style={{
          flex: '0 0 calc(50% - 8px)',
          minWidth: 0,
          overflow: 'hidden',
          backgroundColor: '#F7F8FA',
          borderRadius: 12,
          padding: '17px 24px',
        }}>
          <ImpressionsChart />
        </div>
      </div>

      {/* Footer */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
        gap: 12, padding: '12px 24px 24px',
      }}>
        <TellMeMore />
        <Button variant="secondary" size="small">
          Add new audience
        </Button>
      </div>

    </div>
  );
}
