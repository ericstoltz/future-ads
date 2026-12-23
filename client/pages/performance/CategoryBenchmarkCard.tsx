import * as React from 'react';
import { MagicIcon } from './MagicIcon';
import { Button } from '../../components/ld/Button';

// Exact Figma SVG — no strokes on competitor segments, only Zesty Paws has white stroke
function DonutChart() {
  return (
    <svg width="207" height="207" viewBox="0 0 207 207" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Brand 5 - orange */}
      <path d="M37.6742 173.342C35.7164 175.325 32.5046 175.333 30.6477 173.255C26.936 169.1 23.5665 164.644 20.5729 159.932C19.104 157.62 19.9259 154.585 22.2902 153.202L39.1704 143.326C41.5732 141.921 44.6473 142.759 46.1897 145.077C47.8469 147.566 49.6545 149.95 51.6024 152.213C53.387 154.286 53.4017 157.405 51.48 159.353L37.6742 173.342Z" fill="#FFF0E6" />
      {/* Brand 2 - pink */}
      <path d="M22.8768 52.8128C20.5292 51.4021 19.743 48.3576 21.2384 46.063C29.9051 32.7647 41.5239 21.6745 55.1908 13.697C68.8271 5.7373 84.0861 1.11932 99.7502 0.179435C102.507 0.0140098 104.77 2.24415 104.796 5.00594L104.967 22.7274C104.994 25.4882 102.775 27.7302 100.022 27.9465C89.0629 28.8077 78.4088 32.1376 68.8477 37.7186C59.2903 43.2974 51.1052 50.962 44.873 60.1316C43.3081 62.4341 40.2236 63.2365 37.8372 61.8025L22.8768 52.8128Z" fill="#FCE9F5" />
      {/* Brand 4 - purple */}
      <path d="M105.74 201.109C105.74 203.87 103.5 206.122 100.742 205.984C78.9528 204.893 58.0868 196.698 41.2643 182.621C39.1661 180.865 39.0277 177.728 40.8566 175.693L53.2623 161.891C55.1254 159.818 58.3137 159.683 60.4878 161.427C72.0252 170.683 86.0626 176.185 100.744 177.206C103.499 177.398 105.74 179.618 105.74 182.38L105.74 201.109Z" fill="#EFEBF2" />
      {/* Brand 1 - green */}
      <path d="M108.297 4.64183C108.445 1.88437 110.802 -0.243675 113.55 0.0363532C138.144 2.54334 161.105 13.7429 178.246 31.7086C196.54 50.883 206.824 76.3179 206.998 102.819C207.171 129.32 197.222 154.887 179.18 174.299C162.276 192.488 139.464 203.988 114.904 206.817C112.161 207.133 109.776 205.036 109.592 202.28L108.397 184.367C108.213 181.612 110.301 179.246 113.038 178.881C130.488 176.558 146.651 168.24 158.705 155.27C171.897 141.075 179.172 122.38 179.045 103.002C178.918 83.6239 171.398 65.0254 158.022 51.0048C145.799 38.1937 129.528 30.0878 112.05 27.9935C109.308 27.665 107.189 25.3268 107.337 22.5693L108.297 4.64183Z" fill="#EAF3E6" />
      {/* Zesty Paws - solid blue, white stroke to lift it */}
      <path d="M18.1918 151.817C15.7966 153.235 12.6924 152.429 11.4212 149.953C3.94883 135.393 0.020667 119.205 8.13047e-05 102.745C-0.0205045 86.2846 3.86721 70.0865 11.3033 55.5075C12.5681 53.0277 15.6702 52.214 18.069 53.6266L38.905 65.8962C41.2653 67.2861 42.0498 70.3094 40.8622 72.7776C36.3871 82.078 34.0533 92.3108 34.0663 102.701C34.0793 113.091 36.4387 123.318 40.937 132.607C42.1308 135.072 41.354 138.097 38.9973 139.493L18.1918 151.817Z" fill="#3175FF" stroke="white" strokeWidth="2" />
    </svg>
  );
}

const BRANDS = [
  { label: 'Brand 1',    percent: '39.6%', fill: '#EAF3E6', stroke: '#2A8703' },
  { label: 'Brand 2',    percent: '38.9%', fill: '#FCE9F5', stroke: '#CB2C90' },
  { label: 'Zesty paws', percent: '27.6%', fill: '#3175FF', stroke: null      },
  { label: 'Brand 4',    percent: '22.6%', fill: '#EFEBF2', stroke: '#993EF4' },
  { label: 'Brand 5',    percent: '20.3%', fill: '#FFF0E6', stroke: '#C83C00' },
] as const;

export function CategoryBenchmarkCard() {
  return (
    <div style={{
      backgroundColor: '#FFF', borderRadius: 16,
      boxShadow: '0 -1px 2px 0 rgba(0,0,0,0.10), 0 1px 2px 1px rgba(0,0,0,0.15)',
      overflow: 'hidden', flex: 1, height: 594,
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px 24px 0' }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#2E2F32', margin: 0 }}>Category benchmark</h2>
        <Button variant="tertiary" size="small">View all ad insights</Button>
      </div>

      {/* Content — Figma: flex column, centered, gap 12 */}
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, flex: 1, overflow: 'hidden' }}>

        {/* AI insight block */}
        <div style={{ padding: '8px 0', display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 5 }}>
            <MagicIcon size={24} style={{ marginTop: 1, flexShrink: 0 }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <p style={{ margin: 0, fontSize: 14, color: '#2E2F32', lineHeight: 1.5 }}>
                Zesty Paws captures{' '}
                <strong style={{ color: '#2A8703' }}>27% of category demand</strong>
                , making it one of the top-performing brands in the category.{' '}
                <strong>Expand investment in high-performing products to continue growing your share.</strong>
              </p>
              <button style={{ background: 'none', border: 'none', padding: 0, fontSize: 14, color: '#2E2F32', textDecoration: 'underline', cursor: 'pointer', textAlign: 'left', width: 'fit-content' }}>
                View growth opportunities
              </button>
            </div>
          </div>
        </div>

        {/* Chart + Legend — Figma: height 340px, padding 18px 0 31px 0, centered */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '18px 0 31px 0', flex: 1 }}>
          {/* Donut chart: 229×230 container with 41px right padding */}
          <div style={{ width: 229, height: 230, display: 'flex', justifyContent: 'center', alignItems: 'center', paddingRight: 41, flexShrink: 0, boxSizing: 'border-box' }}>
            <DonutChart />
          </div>

          {/* Legend rows */}
          <div style={{ display: 'flex', flexDirection: 'column', paddingRight: 24 }}>
            {BRANDS.map((b) => (
              <div key={b.label} style={{ display: 'flex', width: 194, alignItems: 'center', gap: 12, padding: '6px 8px' }}>
                {b.stroke === null
                  ? <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="6" fill={b.fill} /></svg>
                  : <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="6" fill={b.fill} /><circle cx="6" cy="6" r="6" stroke={b.stroke} /></svg>
                }
                <span style={{ fontSize: 16, color: '#404040', flexShrink: 0, width: 83 }}>{b.label}</span>
                <span style={{ fontSize: 14, fontWeight: 500, color: '#0A0A0A', textAlign: 'right', flex: 1 }}>{b.percent}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
