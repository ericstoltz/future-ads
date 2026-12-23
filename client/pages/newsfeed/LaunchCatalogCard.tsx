import * as React from 'react';
import { Icon } from '../../components/ld/Icons/Icons';
import { Button } from '../../components/ld/Button/Button';
import { useAnimatedNavigate as useNavigate } from '../../utils/PageTransition';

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

const AUDIENCE_PILLS = [
  { count: '1.6M', label: 'In-market shoppers' },
  { count: '800K', label: 'High-intent viewers' },
];

const PRODUCT_IMAGES = [
  'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F1e77aa2130064bd394a944c97b135537',
  'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F7e7f2509b1034125bc32edcdf731976a',
  'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F1101f109f58e48f3a75635fc69de7eee',
  'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F57fe371566eb4aaab3d742fff269efbc',
];

export default function LaunchCatalogCard() {
  const navigate = useNavigate();

  return (
    <div style={{ backgroundColor: '#FFFFFF', borderRadius: 12, border: '1px solid #E8EAED', overflow: 'hidden' }}>

      {/* Header */}
      <div style={{ padding: '24px 24px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
            <path d="M21.0015 5.3125C21.4587 5.31293 21.7497 5.61786 21.75 6.0625V11.3125H20.2442V7.92871L14.2388 13.8818L14.2418 13.8848L13.7092 14.4112C13.4153 14.7017 12.9414 14.7005 12.649 14.4085L10.1237 11.8867L3.31401 18.6865L2.25 17.626L9.58877 10.2942C9.88243 10.0008 10.3589 10.001 10.6523 10.2945L13.1763 12.8198L19.2184 6.8125H15.7387V5.3125H21.0015Z" fill="#2E2F32"/>
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{
              display: 'inline-flex',
              padding: '2px 8px',
              borderRadius: 4,
              backgroundColor: '#E0F4FB',
              fontSize: 12,
              fontWeight: 400,
              color: '#004A70',
              lineHeight: '16px',
              width: 'fit-content',
              whiteSpace: 'nowrap',
            }}>
              Opportunity
            </span>
            <div style={{ fontSize: 17, fontWeight: 700, color: '#2E2F32', lineHeight: '28px' }}>
              Launch a campaign for 15 new items to unlock a{' '}
              <span style={{ color: '#2A8703' }}>↑6% revenue</span>
              {' '}lift.
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: '16px 20px', paddingTop: 16 }}>

        {/* Two-column body */}
        <div style={{ display: 'flex', alignItems: 'center' }}>

          {/* Left — stats + audience pills in bordered card */}
          <div style={{
            width: 240, flexShrink: 0, border: '1px solid #E8EAED', borderRadius: 10,
            padding: '14px 16px', alignSelf: 'stretch', display: 'flex',
            flexDirection: 'column', justifyContent: 'center', marginRight: 15,
          }}>
            {/* Price range */}
            <div style={{ fontSize: 16, fontWeight: 700, color: '#2E2F32', lineHeight: 1.3 }}>$2K - $6K</div>
            <div style={{ fontSize: 12, color: '#74767C', marginBottom: 14 }}>
              Potential sales from{' '}
              <span style={{ textDecoration: 'underline', cursor: 'pointer', color: '#74767C' }}>Insights</span>
            </div>

            {/* Audience pills — hug content, not stretched */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start' }}>
              {AUDIENCE_PILLS.map(({ count, label }) => (
                <div key={label} style={{
                  display: 'inline-flex', alignItems: 'center', gap: 7,
                  backgroundColor: 'var(--ld-semantic-color-fill-accent-purple-subtle)',
                  borderRadius: 999,
                  padding: '5px 12px', fontSize: 12,
                  color: 'var(--ld-semantic-color-text-accent-purple)',
                  whiteSpace: 'nowrap',
                }}>
                  <Icon name="Users" size="small" style={{ color: 'var(--ld-semantic-color-text-accent-purple)', flexShrink: 0 }} />
                  <span>
                    <strong style={{ color: 'var(--ld-semantic-color-text-accent-purple)' }}>{count}</strong>{' '}{label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — product image cards */}
          <div style={{ flex: 1, display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'flex-start', flexWrap: 'nowrap' }}>
            {/* First 3 — clean product cards with breathing room */}
            {PRODUCT_IMAGES.slice(0, 3).map((src, i) => (
              <div key={i} style={{
                width: 88, height: 116, borderRadius: 10,
                backgroundColor: '#FFFFFF',
                border: '1px solid #E8EAED',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: 12, flexShrink: 0, boxSizing: 'border-box',
              }}>
                <img src={src} alt={`Product ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              </div>
            ))}
            {/* 4th card — product image under +12 dark overlay */}
            <div style={{
              width: 88, height: 116, borderRadius: 10,
              backgroundColor: '#FFFFFF',
              border: '1px solid #E8EAED',
              position: 'relative', flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: 12, boxSizing: 'border-box',
            }}>
              <img src={PRODUCT_IMAGES[3]} alt="More products" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              <div style={{
                position: 'absolute', inset: 0, borderRadius: 10,
                backgroundColor: 'rgba(75, 85, 99, 0.82)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ fontSize: 20, fontWeight: 700, color: '#FFFFFF' }}>+12</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 8, padding: '16px 0 0' }}>
          <TellMeMore />
          <Button
            variant="secondary"
            size="small"
            onClick={() => navigate('/3-generation?dest=/4-review-launch')}
          >
            Create campaign
          </Button>
        </div>

      </div>
    </div>
  );
}
