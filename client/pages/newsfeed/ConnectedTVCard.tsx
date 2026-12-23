import * as React from 'react';
import { Button } from '../../components/ld/Button/Button';
import { Icon } from '../../components/ld/Icons/Icons';
import { useAnimatedNavigate as useNavigate } from '../../utils/PageTransition';

const GradientSparkle = () => (
  <img
    src="https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F1c00ab48d7e84c92bd48f1a323da17fe"
    alt="" width={14} height={14} style={{ display: 'block', flexShrink: 0 }}
  />
);

const ArrowUpRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
    <path d="M14.001 3.54199C14.3058 3.54228 14.4998 3.74556 14.5 4.04199V7.54199H13.4962V5.28613L9.49255 9.25488L9.49451 9.25684L9.13946 9.60779C8.94353 9.80147 8.62761 9.80067 8.43266 9.606L6.74912 7.9248L2.20934 12.458L1.5 11.751L6.39251 6.8631C6.58828 6.66751 6.90592 6.66763 7.10154 6.86336L8.78419 8.54688L12.8123 4.54199H10.4925V3.54199H14.001Z" fill="#2E2F32"/>
  </svg>
);

const CartIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
    <path d="M2.85071 2H0.999512V3H2.6275L4.0206 7.64367L4.97842 7.35633L3.97153 4H13.9263L13.139 7.54254L5.19847 8.42482C4.5444 8.4975 4.04956 9.05036 4.04956 9.70846C4.04956 10.4218 4.6278 11 5.3411 11H13.4995V10H5.3411C5.18009 10 5.04956 9.86947 5.04956 9.70846C5.04956 9.55991 5.16126 9.43511 5.3089 9.41871L13.4626 8.51273C13.7602 8.47968 14.0037 8.26109 14.0687 7.96887L14.9836 3.85185C15.0807 3.41469 14.7481 3 14.3002 3H3.67153L3.52118 2.49886C3.43236 2.20277 3.15983 2 2.85071 2Z" fill="#2E2F32"/>
    <path d="M5.99951 14C6.5518 14 6.99951 13.5523 6.99951 13C6.99951 12.4477 6.5518 12 5.99951 12C5.44723 12 4.99951 12.4477 4.99951 13C4.99951 13.5523 5.44723 14 5.99951 14Z" fill="#2E2F32"/>
    <path d="M12.4995 14C13.0518 14 13.4995 13.5523 13.4995 13C13.4995 12.4477 13.0518 12 12.4995 12C11.9472 12 11.4995 12.4477 11.4995 13C11.4995 13.5523 11.9472 14 12.4995 14Z" fill="#2E2F32"/>
  </svg>
);

const STATS = [
  { label: 'Potential reach', value: '2.84%', delta: '↑19% vs current' },
  { label: 'Attr. sales',     value: '$3.1K',  delta: '↑15% vs current' },
  { label: 'RoAS',            value: '1.0',    delta: '↑24% vs current' },
];

export default function ConnectedTVCard() {
  const navigate = useNavigate();

  return (
    <div style={{
      backgroundColor: '#FFFFFF',
      borderRadius: 16,
      boxShadow: '0 -1px 2px 0 rgba(0,0,0,0.10), 0 1px 2px 1px rgba(0,0,0,0.15)',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{ padding: '24px 24px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Icon name="Dollar" size="medium" style={{ flexShrink: 0, color: '#2E2F32' }} />

          {/* Tag + heading */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{
              display: 'inline-flex',
              padding: '2px 8px', borderRadius: 4,
              backgroundColor: '#E0F4FB',
              fontSize: 12, fontWeight: 400, color: '#004A70', lineHeight: '16px',
              width: 'fit-content', whiteSpace: 'nowrap',
            }}>
              Opportunity
            </span>
            <div style={{ fontSize: 17, fontWeight: 700, color: '#2E2F32', lineHeight: '28px' }}>
              Launch a connected TV ad campaign with your{' '}
              <span style={{ color: '#2A8703' }}>$500</span>{' '}
              credit by June 30, 2026.
            </div>
          </div>
        </div>
      </div>

      {/* Content: left info + right TV mockup */}
      <div style={{ padding: '16px 24px 0', display: 'flex', gap: 24, alignItems: 'flex-start' }}>
        {/* Left: bullet points + metrics */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, flex: 1, minWidth: 0 }}>
          {/* Bullet points */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, minHeight: 28 }}>
              <ArrowUpRightIcon />
              <span style={{ fontSize: 14, color: '#2E2F32' }}>
                Drive <strong>+$3K–$4.5K</strong> in future sales
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, minHeight: 28 }}>
              <CartIcon />
              <span style={{ fontSize: 14, color: '#2E2F32' }}>
                Increase new-to-brand shoppers by <strong>10–15%</strong>
              </span>
            </div>
          </div>

          {/* Metrics row */}
          <div style={{
            display: 'flex', alignItems: 'center', flexWrap: 'nowrap',
            gap: 24, minWidth: 0,
            padding: '14px 20px',
            borderRadius: 16, border: '1px solid #E3E4E5',
          }}>
            {STATS.map((s, i) => (
              <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 24, flexShrink: 0 }}>
                {i > 0 && <div style={{ width: 1, height: 40, backgroundColor: '#E3E4E5', flexShrink: 0 }} />}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2, whiteSpace: 'nowrap' }}>
                  <span style={{ fontSize: 14, fontWeight: 400, color: '#000' }}>{s.label}</span>
                  <span style={{ fontSize: 16, fontWeight: 700, color: '#000' }}>{s.value}</span>
                  <span style={{ fontSize: 12, fontWeight: 400, color: '#2A8703' }}>{s.delta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: TV mockup */}
        <div style={{ flex: '0 1 260px', minWidth: 0, position: 'relative' }}>
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2Fa297843089a64d7bb6031472d1f94d90?format=webp&width=800"
            alt="Connected TV ad creative – Zesty Paws"
            style={{ display: 'block', width: '100%', height: 'auto', borderRadius: 8, objectFit: 'cover', marginTop: 6 }}
          />
        </div>
      </div>

      {/* Footer */}
      <div style={{
        padding: '12px 24px 24px',
        display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 12,
      }}>
        <button style={{
          display: 'flex', alignItems: 'center', gap: 6,
          background: 'none', border: 'none', padding: '4px 0',
          cursor: 'pointer', fontSize: 14, color: '#2E2F32',
          textDecoration: 'underline', fontFamily: 'inherit',
        }}>
          <GradientSparkle />
          Tell me more
        </button>
        <Button variant="tertiary" size="small" onClick={() => navigate('/4-review-spring')}>Create campaign</Button>
      </div>
    </div>
  );
}
