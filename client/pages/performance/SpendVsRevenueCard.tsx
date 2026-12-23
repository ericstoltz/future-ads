import * as React from 'react';
import { MagicIcon } from './MagicIcon';
import { Button } from '../../components/ld/Button';

// ─── Chart constants ──────────────────────────────────────────────────────────
const CHART_W = 469;
const CHART_H = 224;
const YAXIS_W = 32;

// Exact bar paths from Figma (index 7 = Today)
const BARS: { d: string }[] = [
  { d: 'M0 177.391C0 172.972 3.58172 169.391 8 169.391H12C16.4183 169.391 20 172.972 20 177.391V208.391C20 212.809 16.4183 216.391 12 216.391H8C3.58172 216.391 0 212.809 0 208.391V177.391Z' },
  { d: 'M34.5 198.32C34.5 193.902 38.0817 190.32 42.5 190.32H46.5C50.9183 190.32 54.5 193.902 54.5 198.32V208.39C54.5 212.809 50.9183 216.39 46.5 216.39H42.5C38.0817 216.39 34.5 212.809 34.5 208.39V198.32Z' },
  { d: 'M69 177.391C69 172.972 72.5817 169.391 77 169.391H81C85.4183 169.391 89 172.972 89 177.391V208.391C89 212.809 85.4183 216.391 81 216.391H77C72.5817 216.391 69 212.809 69 208.391V177.391Z' },
  { d: 'M103.5 176.594C103.5 172.175 107.082 168.594 111.5 168.594H115.5C119.918 168.594 123.5 172.175 123.5 176.594V208.394C123.5 212.812 119.918 216.394 115.5 216.394H111.5C107.082 216.394 103.5 212.812 103.5 208.394V176.594Z' },
  { d: 'M138 156.602C138 152.183 141.582 148.602 146 148.602H150C154.418 148.602 158 152.183 158 156.602V208.392C158 212.81 154.418 216.392 150 216.392H146C141.582 216.392 138 212.81 138 208.392V156.602Z' },
  { d: 'M172.5 176.594C172.5 172.175 176.082 168.594 180.5 168.594H184.5C188.918 168.594 192.5 172.175 192.5 176.594V208.394C192.5 212.812 188.918 216.394 184.5 216.394H180.5C176.082 216.394 172.5 212.812 172.5 208.394V176.594Z' },
  { d: 'M207 198.32C207 193.902 210.582 190.32 215 190.32H219C223.418 190.32 227 193.902 227 198.32V208.39C227 212.809 223.418 216.39 219 216.39H215C210.582 216.39 207 212.809 207 208.39V198.32Z' },
  { d: 'M241.5 107.242C241.5 102.824 245.082 99.2422 249.5 99.2422H253.5C257.918 99.2422 261.5 102.824 261.5 107.242V208.392C261.5 212.81 257.918 216.392 253.5 216.392H249.5C245.082 216.392 241.5 212.81 241.5 208.392V107.242Z' },
  { d: 'M276 156.602C276 152.183 279.582 148.602 284 148.602H288C292.418 148.602 296 152.183 296 156.602V208.392C296 212.81 292.418 216.392 288 216.392H284C279.582 216.392 276 212.81 276 208.392V156.602Z' },
  { d: 'M310.5 201.793C310.5 197.375 314.082 193.793 318.5 193.793H322.5C326.918 193.793 330.5 197.375 330.5 201.793V208.393C330.5 212.811 326.918 216.393 322.5 216.393H318.5C314.082 216.393 310.5 212.811 310.5 208.393V201.793Z' },
  { d: 'M345 197.453C345 193.035 348.582 189.453 353 189.453H357C361.418 189.453 365 193.035 365 197.453V208.393C365 212.811 361.418 216.393 357 216.393H353C348.582 216.393 345 212.811 345 208.393V197.453Z' },
  { d: 'M379.5 188.762C379.5 184.343 383.082 180.762 387.5 180.762H391.5C395.918 180.762 399.5 184.343 399.5 188.762V208.392C399.5 212.81 395.918 216.392 391.5 216.392H387.5C383.082 216.392 379.5 212.81 379.5 208.392V188.762Z' },
  { d: 'M414 176.594C414 172.175 417.582 168.594 422 168.594H426C430.418 168.594 434 172.175 434 176.594V208.394C434 212.812 430.418 216.394 426 216.394H422C417.582 216.394 414 212.812 414 208.394V176.594Z' },
  { d: 'M448.5 201.793C448.5 197.375 452.082 193.793 456.5 193.793H460.5C464.918 193.793 468.5 197.375 468.5 201.793V208.393C468.5 212.811 464.918 216.393 460.5 216.393H456.5C452.082 216.393 448.5 212.811 448.5 208.393V201.793Z' },
];

const BAR_CENTERS = [10, 44.5, 79, 113.5, 148, 182.5, 217, 251.5, 286, 320.5, 355, 389.5, 424, 458.5];

interface BarData { date: string; spend: string; revenue: string }
const BAR_DATA: BarData[] = [
  { date: 'Apr 20', spend: '$0.8K', revenue: '$0.7K'  },
  { date: 'Apr 21', spend: '$0.5K', revenue: '$1.0K'  },
  { date: 'Apr 22', spend: '$0.8K', revenue: '$1.2K'  },
  { date: 'Apr 23', spend: '$0.8K', revenue: '$1.3K'  },
  { date: 'Apr 24', spend: '$1.0K', revenue: '$1.7K'  },
  { date: 'Apr 25', spend: '$0.8K', revenue: '$1.5K'  },
  { date: 'Apr 26', spend: '$0.5K', revenue: '$1.4K'  },
  { date: 'May 4',  spend: '$2.3K', revenue: '$3.2K'  }, // Today — index 7
  { date: 'May 5',  spend: '$1.0K', revenue: '$2.2K'  },
  { date: 'May 6',  spend: '$0.5K', revenue: '$2.0K'  },
  { date: 'May 7',  spend: '$0.6K', revenue: '$2.3K'  },
  { date: 'May 8',  spend: '$0.6K', revenue: '$2.4K'  },
  { date: 'May 9',  spend: '$0.8K', revenue: '$2.5K'  },
  { date: 'May 10', spend: '$0.5K', revenue: '$2.9K'  },
];

const REV_PATH = `M0 186.842C17.6427 186.842 23.9181 142.471 41.7767 142.471C59.6353 142.471 65.4535 164.656 83.3121 164.656C101.171 164.656 106.989 129.501 124.848 129.501C142.706 129.501 148.524 101.057 166.383 101.057C184.242 101.057 190.06 128.021 207.918 128.021C225.777 128.021 231.595 77.5051 249.454 77.5051C267.312 77.5051 273.131 119.829 290.989 119.829C308.848 119.829 314.666 88.4269 332.525 88.4269C350.383 88.4269 356.201 61.9193 374.06 61.9193C391.919 61.9193 397.737 78.1892 415.595 78.1892C433.454 78.1892 440.408 53.2734 457.131 53.2734`;

const AREA_PATH = `M458 223.611H0.869019V187.306C18.5117 187.306 24.7871 142.78 42.6457 142.78C60.5043 142.78 66.3225 165.043 84.1811 165.043C102.04 165.043 107.858 129.765 125.717 129.765C143.575 129.765 149.393 101.223 167.252 101.223C185.111 101.223 190.929 128.28 208.787 128.28C226.646 128.28 232.464 77.5892 250.323 77.5892C268.181 77.5892 274 120.06 291.858 120.06C309.717 120.06 315.535 88.549 333.394 88.549C351.252 88.549 357.071 61.9493 374.929 61.9493C392.788 61.9493 398.606 78.2757 416.465 78.2757C434.323 78.2757 441.277 53.2734 458 53.2734V223.609Z`;

const ORG_PATH = `M0 133.569C17.6427 133.569 25.6414 111.383 43.5 111.383C61.3586 111.383 70.6414 122.5 88.5 122.5C106.359 122.5 108.641 88 126.5 88C144.359 88 149.641 63.5 167.5 63.5C185.359 63.5 190.641 85 208.5 85C226.359 85 231.641 63.5 249.5 63.5C267.359 63.5 274.641 77.5703 292.5 77.5703C310.359 77.5703 314.641 46.0703 332.5 46.0703C350.359 46.0703 357.641 24.9157 375.5 24.9157C393.359 24.9157 399.641 33.5703 417.5 33.5703C435.359 33.5703 440.408 0 457.131 0`;

const Y_LABELS = ['4k', '$3k', '$2k', '$1k', '$0'];
const X_LABELS = ['Apr 20', 'Apr 27', 'May 4', 'May 11', 'May 18'];

// ─── Revenue bezier math ──────────────────────────────────────────────────────
// Evaluates a cubic bezier at parameter t along one axis
function cbez(t: number, p0: number, p1: number, p2: number, p3: number): number {
  const u = 1 - t;
  return u*u*u*p0 + 3*u*u*t*p1 + 3*u*t*t*p2 + t*t*t*p3;
}

// Cubic bezier segments parsed from REV_PATH
const REV_SEGS = [
  { x0:0,       cx1:17.6427, cx2:23.9181, x1:41.7767, y0:186.842, cy1:186.842, cy2:142.471, y1:142.471 },
  { x0:41.7767, cx1:59.6353, cx2:65.4535, x1:83.3121, y0:142.471, cy1:142.471, cy2:164.656, y1:164.656 },
  { x0:83.3121, cx1:101.171, cx2:106.989, x1:124.848, y0:164.656, cy1:164.656, cy2:129.501, y1:129.501 },
  { x0:124.848, cx1:142.706, cx2:148.524, x1:166.383, y0:129.501, cy1:129.501, cy2:101.057, y1:101.057 },
  { x0:166.383, cx1:184.242, cx2:190.06,  x1:207.918, y0:101.057, cy1:101.057, cy2:128.021, y1:128.021 },
  { x0:207.918, cx1:225.777, cx2:231.595, x1:249.454, y0:128.021, cy1:128.021, cy2:77.5051, y1:77.5051 },
  { x0:249.454, cx1:267.312, cx2:273.131, x1:290.989, y0:77.5051, cy1:77.5051, cy2:119.829, y1:119.829 },
  { x0:290.989, cx1:308.848, cx2:314.666, x1:332.525, y0:119.829, cy1:119.829, cy2:88.4269, y1:88.4269 },
  { x0:332.525, cx1:350.383, cx2:356.201, x1:374.06,  y0:88.4269, cy1:88.4269, cy2:61.9193, y1:61.9193 },
  { x0:374.06,  cx1:391.919, cx2:397.737, x1:415.595, y0:61.9193, cy1:61.9193, cy2:78.1892, y1:78.1892 },
  { x0:415.595, cx1:433.454, cx2:440.408, x1:457.131, y0:78.1892, cy1:78.1892, cy2:53.2734, y1:53.2734 },
];

// Returns the exact Y on the revenue line at a given SVG X coordinate
function getRevYAtX(x: number): number {
  const cx = Math.max(0, Math.min(457.131, x));
  const seg = REV_SEGS.find(s => cx <= s.x1) ?? REV_SEGS[REV_SEGS.length - 1];
  // Binary search for t where bezierX(t) ≈ cx
  let lo = 0, hi = 1;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (cbez(mid, seg.x0, seg.cx1, seg.cx2, seg.x1) < cx) lo = mid; else hi = mid;
  }
  return cbez((lo + hi) / 2, seg.y0, seg.cy1, seg.cy2, seg.y1);
}

// ─── Chart ────────────────────────────────────────────────────────────────────
function SpendRevenueChart() {
  // Track continuous mouse X in chart SVG coordinates (null = default Today)
  const [hoveredX, setHoveredX] = React.useState<number | null>(null);
  const [showRevenue, setShowRevenue] = React.useState(true);
  const [showOrganic, setShowOrganic] = React.useState(true);

  // Default to Today bar center when not hovering
  const TODAY_X = BAR_CENTERS[7]; // 251.5
  const activeX = hoveredX !== null ? hoveredX : TODAY_X;

  // Compute exact Y on revenue bezier at the mouse X
  const activeRevY = getRevYAtX(activeX);

  // Nearest bar for highlight and tooltip data
  let nearestBarIdx = 7;
  let minDist = Infinity;
  BAR_CENTERS.forEach((bcx, i) => {
    const d = Math.abs(activeX - bcx);
    if (d < minDist) { minDist = d; nearestBarIdx = i; }
  });
  const data = BAR_DATA[nearestBarIdx];
  const isToday = hoveredX === null;

  // Tooltip X: clamped so box stays within SVG horizontally
  const tooltipX = Math.max(42.5, Math.min(CHART_W - 42.5, activeX));

  const LEGEND = [
    { label: 'Spend',           color: '#528BFF', type: 'square' as const, key: null },
    { label: 'Budget depleted', color: '#D1E0FF', type: 'square' as const, key: null },
    { label: 'Attr. revenue',   color: '#001E60', type: 'line'   as const, key: 'revenue' },
    { label: 'Organic sales',   color: '#002E99', type: 'dashed' as const, key: 'organic' },
  ];

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', gap: 32, alignSelf: 'stretch', height: 358,
    }}>
      {/* Chart plot area — events on outer div cover full area including organic SVG */}
      <div
        style={{ width: 501, height: 248, position: 'relative', flexShrink: 0, cursor: 'crosshair' }}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          // x in chart SVG space (after Y-axis offset); 1:1 scale since container = 32+469 = 501px
          const svgX = Math.max(0, Math.min(CHART_W - 1, e.clientX - rect.left - YAXIS_W));
          setHoveredX(svgX);
        }}
        onMouseLeave={() => setHoveredX(null)}
      >
        <div style={{
          display: 'inline-flex', alignItems: 'flex-end',
          position: 'absolute', left: 0, top: 0, width: 501, height: 224,
        }}>
          {/* Y-axis labels */}
          <div style={{
            display: 'flex', width: YAXIS_W, height: 224,
            flexDirection: 'column', justifyContent: 'space-between',
            alignItems: 'flex-start', flexShrink: 0,
          }}>
            {Y_LABELS.map(label => (
              <span key={label} style={{ fontSize: 12, color: '#6A7282', fontFamily: 'Inter, sans-serif', lineHeight: '16px' }}>
                {label}
              </span>
            ))}
          </div>

          {/* Main chart SVG */}
          <svg width={CHART_W} height={CHART_H} viewBox={`0 0 ${CHART_W} ${CHART_H}`} fill="none">
            <defs>
              <linearGradient id="svrAreaGrad" x1="163" y1="34.609" x2="224.5" y2="224.109" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0A62FF" stopOpacity={0.39} />
                <stop offset="0.721" stopColor="white" stopOpacity={0} />
              </linearGradient>
            </defs>

            {/* Gridlines */}
            {[0, 56, 112, 168, 224].map(y => (
              <line key={y} x1={0} y1={y} x2={CHART_W} y2={y} stroke="#E5E7EB" strokeWidth={0.5} />
            ))}

            {/* Bars — nearest bar to cursor gets highlight */}
            {BARS.map(({ d }, i) => {
              const isThisToday = i === 7;
              const isNearest = hoveredX !== null && i === nearestBarIdx;
              const fill = isThisToday
                ? (isNearest ? '#3A70E0' : '#528BFF')
                : (isNearest ? '#A8BFFF' : '#D1E0FF');
              return <path key={i} d={d} fill={fill} />;
            })}

            {/* Area fill */}
            <g opacity={0.3} style={{ mixBlendMode: 'darken' }}>
              <path d={AREA_PATH} fill="url(#svrAreaGrad)" />
            </g>

            {/* Revenue line */}
            {showRevenue && (
              <path d={REV_PATH} fill="none" stroke="#528BFF" strokeWidth={3} strokeLinejoin="round" />
            )}

            {/* Tooltip group — tracks exact point on revenue line, no transition for fluid feel */}
            <g style={{ transform: `translate(${tooltipX}px, ${activeRevY}px)` }}>
              {/* Tooltip box: bottom at y=-20, top at y=-76 */}
              <rect x={-42.5} y={-76} width={85} height={56} rx={8} fill="#001E60" />
              {/* Arrow: base flush with box bottom, tip at circle top */}
              <polygon points="0,-8.26 -8,-20 8,-20" fill="#001E60" />
              {/* Tooltip text */}
              <text fill="white" fontFamily="Everyday Sans UI, sans-serif" fontSize="10" fontWeight="500">
                <tspan x={-35} y={-61}>{isToday ? 'Today' : data.date}</tspan>
              </text>
              <text fill="white" fontFamily="Everyday Sans UI, sans-serif" fontSize="10">
                <tspan x={-35} y={-45}>{data.revenue} Revenue</tspan>
              </text>
              <text fill="white" fontFamily="Everyday Sans UI, sans-serif" fontSize="10">
                <tspan x={-35} y={-29}>{data.spend} Spend</tspan>
              </text>
              {/* Circle sits exactly on the revenue line */}
              <circle cx={0} cy={0} r={8.26} fill="#001E60" />
              <circle cx={0} cy={0} r={4}    fill="white" />
            </g>

            {/* Transparent rect so SVG layer doesn't absorb parent div events */}
            <rect x={0} y={0} width={CHART_W} height={CHART_H} fill="transparent" />
          </svg>
        </div>

        {/* Organic dashed line — pointer-events none so parent div captures events */}
        {showOrganic && (
          <svg
            style={{ position: 'absolute', left: YAXIS_W, top: 68, pointerEvents: 'none' }}
            width={458} height={134} viewBox="0 0 458 134" fill="none"
          >
            <path d={ORG_PATH} stroke="#002E99" strokeOpacity={0.54} strokeWidth={3} strokeLinejoin="round" strokeDasharray="6 6" />
          </svg>
        )}

        {/* X-axis labels */}
        <div style={{
          position: 'absolute', left: 30, top: 232, width: 460, height: 16,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 17px', boxSizing: 'border-box',
        }}>
          {X_LABELS.map(label => (
            <span key={label} style={{ fontSize: 12, color: '#6A7282', fontFamily: 'Inter, sans-serif', lineHeight: '16px', whiteSpace: 'nowrap' }}>
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Legend — revenue and organic toggleable */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        {LEGEND.map(l => {
          const isVisible = l.key === 'revenue' ? showRevenue : l.key === 'organic' ? showOrganic : true;
          return (
            <div
              key={l.label}
              onClick={() => {
                if (l.key === 'revenue') setShowRevenue(v => !v);
                if (l.key === 'organic') setShowOrganic(v => !v);
              }}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                cursor: l.key ? 'pointer' : 'default',
                opacity: isVisible ? 1 : 0.35,
                transition: 'opacity 0.2s ease',
                userSelect: 'none',
              }}
            >
              <span style={{ fontSize: 14, color: '#737373', fontFamily: 'Everyday Sans UI, sans-serif', whiteSpace: 'nowrap' }}>
                {l.label}
              </span>
              {l.type === 'square' && <div style={{ width: 12, height: 12, borderRadius: 3, backgroundColor: l.color }} />}
              {l.type === 'line'   && <div style={{ width: 18, height: 4, borderRadius: 2, backgroundColor: l.color, marginTop: 7 }} />}
              {l.type === 'dashed' && (
                <svg width="18" height="4">
                  <line x1="0" y1="2" x2="18" y2="2" stroke={l.color} strokeWidth="2.5" strokeDasharray="5 4" />
                </svg>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────
export function SpendVsRevenueCard() {
  return (
    <div style={{
      backgroundColor: '#FFF', borderRadius: 16,
      boxShadow: '0 -1px 2px 0 rgba(0,0,0,0.10), 0 1px 2px 1px rgba(0,0,0,0.15)',
      overflow: 'hidden', flex: 1, height: 594,
      display: 'flex', flexDirection: 'column',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px 24px 0' }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#2E2F32', margin: 0 }}>Spend vs revenue</h2>
        <Button variant="tertiary" size="small">View all campaigns</Button>
      </div>

      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: 40, flex: 1, overflow: 'hidden' }}>
        {/* AI insight */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
          <MagicIcon size={24} style={{ marginTop: 1, flexShrink: 0 }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <p style={{ margin: 0, fontSize: 14, color: '#2E2F32', lineHeight: 1.5 }}>
              <strong style={{ color: '#2A8703' }}>Revenue is growing (↑1.4x)</strong>
              {', but budget caps limit growth, strong returns (↑1.4x) indicate room to scale.\u00a0\u00a0'}
              <strong>Improve pacing or increase budget to capture more demand.</strong>
            </p>
            <button style={{ background: 'none', border: 'none', padding: 0, fontSize: 14, color: '#2E2F32', textDecoration: 'underline', cursor: 'pointer', textAlign: 'left', width: 'fit-content' }}>
              Explore budget optimization opportunities
            </button>
          </div>
        </div>

        <SpendRevenueChart />
      </div>
    </div>
  );
}
