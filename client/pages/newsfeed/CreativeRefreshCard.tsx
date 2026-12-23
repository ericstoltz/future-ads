import * as React from 'react';
import { Button } from '../../components/ld/Button/Button';

// Same GradientSparkle + TellMeMore pattern as MediaPlanScaleCard
const GradientSparkle = () => (
  <img
    src="https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F1c00ab48d7e84c92bd48f1a323da17fe"
    alt="" width={14} height={14}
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

// Image positions match Figma left→right order
const IMG_SERUM = 'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F2e761cb1544d439e888f52cf77bf8ff2';
const IMG_MAIN4 = 'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2Febd226140bad4dd08a9ff419405cc93c';
const IMG_COMBO = 'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F78abf013c74544ef882ec324676f6971';
const IMG_SI04  = 'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2Fefee849774154297a4efc26b1b921c12';

const AD_PLACEMENTS = [
  { label: 'Sponsored Search', count: 5, total: 8 },
  { label: 'Onsite Display', count: 2, total: 8 },
  { label: 'Offsite Display', count: 1, total: 8 },
];

export default function CreativeRefreshCard() {
  return (
    <div style={{ backgroundColor: '#FFFFFF', borderRadius: 12, border: '1px solid #E8EAED', overflow: 'hidden' }}>

      {/* Header */}
      <div style={{ padding: '24px 24px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
            <path d="M3.75 3C3.33579 3 3 3.33579 3 3.75V12H1.5V3.75C1.5 2.50736 2.50736 1.5 3.75 1.5H20.25C21.4926 1.5 22.5 2.50736 22.5 3.75V12H21V3.75C21 3.33579 20.6642 3 20.25 3H3.75Z" fill="#2E2F32"/>
            <path d="M16.0119 10.6806C16.2928 10.4398 16.7072 10.4398 16.9881 10.6806L22.2381 15.1806C22.4043 15.323 22.5 15.5311 22.5 15.75V20.25C22.5 21.4926 21.4926 22.5 20.25 22.5H3.75C2.50736 22.5 1.5 21.4926 1.5 20.25V17.25C1.5 17.0274 1.59887 16.8163 1.76986 16.6738L6.26986 12.9238C6.49877 12.7331 6.81889 12.6959 7.08541 12.8292L11.14 14.8565L16.0119 10.6806ZM16.5 12.2378L11.7381 16.3194C11.509 16.5158 11.1845 16.5558 10.9146 16.4208L6.85332 14.3902L3 17.6013V20.25C3 20.6642 3.33579 21 3.75 21H20.25C20.6642 21 21 20.6642 21 20.25V16.095L16.5 12.2378Z" fill="#2E2F32"/>
            <path d="M10.5 7.5C10.5 9.15685 9.15685 10.5 7.5 10.5C5.84315 10.5 4.5 9.15685 4.5 7.5C4.5 5.84315 5.84315 4.5 7.5 4.5C9.15685 4.5 10.5 5.84315 10.5 7.5ZM9 7.5C9 6.67157 8.32843 6 7.5 6C6.67157 6 6 6.67157 6 7.5C6 8.32843 6.67157 9 7.5 9C8.32843 9 9 8.32843 9 7.5Z" fill="#2E2F32"/>
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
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
            <div style={{ fontSize: 17, fontWeight: 700, color: '#2E2F32', lineHeight: '28px' }}>
              Refresh your creatives to drive up to{' '}
              <span style={{ color: '#2A8703' }}>↑25%</span>
              {' '}higher engagement and conversions.
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: '16px 24px' }}>

        {/* Image mosaic + info panel
            Proportions from Figma scaled to 670px content width:
            Left 186px | Center 169px | Right 132px | Info 153px | gaps 3×12px = 36px
        */}
        <div style={{ display: 'flex', gap: 12, height: 215 }}>

          {/* Left – tall wide (Olay Super Serum) */}
          <div style={{ flex: '0 0 186px', borderRadius: 12, overflow: 'hidden', background: '#FFF5F0' }}>
            <img src={IMG_SERUM} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}/>
          </div>

          {/* Center – two stacked */}
          <div style={{ flex: '0 0 169px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ flex: '0 0 101px', borderRadius: 12, overflow: 'hidden', background: '#FFF8F0' }}>
              <img src={IMG_MAIN4} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}/>
            </div>
            <div style={{ flex: 1, borderRadius: 12, overflow: 'hidden', background: '#FFFBF0' }}>
              <img src={IMG_COMBO} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}/>
            </div>
          </div>

          {/* Right – narrow tall (Olay SI04) */}
          <div style={{ flex: '0 0 132px', borderRadius: 12, overflow: 'hidden', background: '#F5F0FF' }}>
            <img src={IMG_SI04} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}/>
          </div>

          {/* Info panel */}
          <div style={{
            flex: '0 0 153px',
            backgroundColor: '#F8E7B1',
            borderRadius: 12,
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 16,
            overflow: 'hidden',
            position: 'relative',
          }}>
            {/* Decorative accent circles */}
            <div style={{ position: 'absolute', top: 12, left: 12, width: 40, height: 40, borderRadius: 10, background: 'rgba(255,255,255,0.29)' }}/>
            <div style={{ position: 'absolute', bottom: 12, right: 12, width: 48, height: 48, borderRadius: 14, background: 'rgba(255,255,255,0.23)' }}/>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 2, position: 'relative' }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#2E2F32', lineHeight: '18px' }}>Super Pets</div>
              <div style={{ fontSize: 11, color: '#515357', lineHeight: '16px' }}>8 Ad placements</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, position: 'relative' }}>
              {AD_PLACEMENTS.map((p) => (
                <div key={p.label} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#2E2F32' }}>{p.label}</span>
                    <span style={{ fontSize: 11, color: '#2E2F32' }}>{p.count}</span>
                  </div>
                  <div style={{ height: 3, borderRadius: 99, backgroundColor: 'rgba(0,0,0,0.12)' }}>
                    <div style={{ height: '100%', width: `${(p.count / p.total) * 100}%`, borderRadius: 99, backgroundColor: '#D4881A' }}/>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer — right-aligned, matches MediaPlanScaleCard pattern */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 8,
          padding: '16px 0 0',
        }}>
          <TellMeMore />
          <Button variant="tertiary" size="small">Refresh creative</Button>
        </div>

      </div>
    </div>
  );
}
