import * as React from 'react';
import { Icon } from '../../components/ld/Icons';

// Bar chart icon for header
const BarChartIcon = () => (
  <img
    src="https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2Fa62d39c3110b44dc87647e0f3c452e3a"
    alt="Bar chart"
    width={16}
    height={16}
    style={{ display: 'block', flexShrink: 0 }}
  />
);

// MagicFill SVG with gradient — matches the Figma magic icon treatment
const MagicIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
    <path d="M16.7187 4.1875L18.5 3.5L19.1562 1.75C19.1875 1.59375 19.3437 1.5 19.5 1.5C19.625 1.5 19.7812 1.59375 19.8125 1.75L20.5 3.5L22.25 4.1875C22.4062 4.21875 22.5 4.375 22.5 4.5C22.5 4.65625 22.4062 4.8125 22.25 4.84375L20.5 5.5L19.8125 7.28125C19.7812 7.40625 19.625 7.5 19.5 7.5C19.3437 7.5 19.1875 7.40625 19.1562 7.28125L18.5 5.5L16.7187 4.84375C16.5937 4.8125 16.5 4.65625 16.5 4.5C16.5 4.375 16.5937 4.21875 16.7187 4.1875Z" fill="url(#du_mg1)"/>
    <path d="M1.9252 12.7932L2.72835 12.4634L3.1063 12.2749H3.15354L7.31102 10.3429L9.24803 6.14921L9.43701 5.77225L9.81496 4.9712C9.90945 4.68848 10.1929 4.5 10.4764 4.5C10.7598 4.5 11.0433 4.68848 11.185 4.9712L11.563 5.77225L11.7047 6.14921L11.752 6.19634L13.6417 10.3429L17.8465 12.2749L18.2244 12.4634L19.0276 12.8403C19.311 12.9346 19.5 13.2173 19.5 13.5C19.5 13.7827 19.311 14.0654 19.0276 14.2068L18.2244 14.5367L17.8465 14.7251L13.6417 16.6571L11.7047 20.8037V20.8508L11.5157 21.2277L11.185 22.0288C11.0433 22.3115 10.7598 22.5 10.4764 22.5C10.1929 22.5 9.90945 22.3115 9.81496 22.0288L9.43701 21.2277L9.24803 20.8508V20.8037L7.31102 16.6571L3.15354 14.7251H3.1063L2.72835 14.5367L1.9252 14.2068C1.64173 14.0654 1.5 13.7827 1.5 13.5C1.5 13.2173 1.64173 12.9346 1.9252 12.7932Z" fill="url(#du_mg2)"/>
    <defs>
      <linearGradient id="du_mg1" x1="1.5" y1="12" x2="22.5" y2="12" gradientUnits="userSpaceOnUse">
        <stop stopColor="#993EF4"/><stop offset="0.5" stopColor="#3F7FCF"/><stop offset="1" stopColor="#00AD9F"/>
      </linearGradient>
      <linearGradient id="du_mg2" x1="1.5" y1="12" x2="22.5" y2="12" gradientUnits="userSpaceOnUse">
        <stop stopColor="#993EF4"/><stop offset="0.5" stopColor="#3F7FCF"/><stop offset="1" stopColor="#00AD9F"/>
      </linearGradient>
    </defs>
  </svg>
);

// Sales area chart — interactive hover tooltip
function SalesChart() {
  // SVG dimensions — chart area only (no left padding; Y-axis is a separate HTML column)
  const svgW = 342, svgH = 89;
  const padTop = 8, padRight = 8;
  const chartH = svgH - padTop; // 81px — 0 at bottom of SVG
  const chartW = svgW - padRight;

  const labels = ['Apr 3', 'Apr 4', 'Apr 5', 'Apr 6', 'Apr 7', 'Apr 8', 'Apr 9'];
  const values = [380, 500, 550, 800, 700, 900, 1020];
  const maxVal = 1500;
  const yLabels = ['$1.5k', '$1.0k', '$0.5k', '0'];

  const toX = (i: number) => (i / (values.length - 1)) * chartW;
  const toY = (v: number) => padTop + chartH - (v / maxVal) * chartH;

  const catmull = (pts: number[], t = 0.3) => {
    const p = pts.map((v, i) => ({ x: toX(i), y: toY(v) }));
    let d = `M${p[0].x},${p[0].y}`;
    for (let i = 0; i < p.length - 1; i++) {
      const p0 = p[Math.max(0, i - 1)];
      const p1 = p[i];
      const p2 = p[i + 1];
      const p3 = p[Math.min(p.length - 1, i + 2)];
      const cp1x = p1.x + (p2.x - p0.x) * t;
      const cp1y = p1.y + (p2.y - p0.y) * t;
      const cp2x = p2.x - (p3.x - p1.x) * t;
      const cp2y = p2.y - (p3.y - p1.y) * t;
      d += ` C${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2.x},${p2.y}`;
    }
    return d;
  };

  const linePath = catmull(values);
  const areaPath = `${linePath} L${toX(values.length - 1)},${svgH} L${toX(0)},${svgH} Z`;

  const [hoverIdx, setHoverIdx] = React.useState<number>(3);
  const svgRef = React.useRef<SVGSVGElement>(null);

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const svgX = ((e.clientX - rect.left) / rect.width) * svgW;
    let closest = 0, minDist = Infinity;
    values.forEach((_, i) => {
      const dist = Math.abs(toX(i) - svgX);
      if (dist < minDist) { minDist = dist; closest = i; }
    });
    setHoverIdx(closest);
  };

  const tx = toX(hoverIdx);
  const ty = toY(values[hoverIdx]);
  const tooltipLabel = `${labels[hoverIdx]}: $${values[hoverIdx]}`;
  const tooltipW = Math.max(tooltipLabel.length * 5.4 + 16, 62);
  const tooltipLeft = Math.min(Math.max(tx - tooltipW / 2, 0), svgW - tooltipW);

  // Gridline y positions matching Y label positions
  const gridYs = [toY(1500), toY(1000), toY(500), toY(0)];

  return (
    <div>
      {/* Chart row: Y-axis labels column (HTML) + SVG chart area */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, overflow: 'hidden' }}>
        {/* Y-axis: separate HTML column, space-between to align with gridlines */}
        <div style={{
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          alignItems: 'flex-end', height: svgH, paddingTop: padTop,
          boxSizing: 'border-box', flexShrink: 0,
        }}>
          {yLabels.map(l => (
            <span key={l} style={{ fontSize: 9, color: '#9CA3AF', lineHeight: 1 }}>{l}</span>
          ))}
        </div>

        {/* SVG chart — no left padding, gridlines + data only */}
        <svg
          ref={svgRef}
          width="100%"
          viewBox={`0 0 ${svgW} ${svgH}`}
          style={{ display: 'block', overflow: 'visible', cursor: 'crosshair', flex: 1 }}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoverIdx(3)}
        >
          <defs>
            <linearGradient id="salesGradH" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7C5CE0" stopOpacity="1"/>
              <stop offset="60%" stopColor="#4B7BE5" stopOpacity="0.7"/>
              <stop offset="100%" stopColor="#93B8F5" stopOpacity="0.1"/>
            </linearGradient>
            <linearGradient id="salesFadeV" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="0.35"/>
              <stop offset="100%" stopColor="white" stopOpacity="0"/>
            </linearGradient>
            <mask id="salesFadeMask">
              <rect x="0" y="0" width={svgW} height={svgH} fill="url(#salesFadeV)"/>
            </mask>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7C5CE0"/>
              <stop offset="50%" stopColor="#4B7BE5"/>
              <stop offset="100%" stopColor="#5B9CF6"/>
            </linearGradient>
          </defs>

          {/* Gridlines only — stop at chartW so they don't extend into padRight */}
          {gridYs.map((y, i) => (
            <line key={i} x1={0} y1={y} x2={chartW} y2={y} stroke="#E8EAED" strokeWidth="0.5"/>
          ))}

          {/* Area fill */}
          <path d={areaPath} fill="url(#salesGradH)" mask="url(#salesFadeMask)"/>

          {/* Line */}
          <path d={linePath} fill="none" stroke="url(#lineGrad)" strokeWidth="2.2"
            strokeLinejoin="round" strokeLinecap="round"/>

          {/* Hover vertical line */}
          <line x1={tx} y1={padTop} x2={tx} y2={svgH}
            stroke="#9CA3AF" strokeWidth="1" strokeDasharray="2,2"/>

          {/* Hover dot */}
          <circle cx={tx} cy={ty} r="4.5" fill="#4B7BE5" stroke="#fff" strokeWidth="2"/>

          {/* Tooltip */}
          <rect x={tooltipLeft} y={ty - 30} width={tooltipW} height={20} rx="5" fill="#1E293B"/>
          <polygon
            points={`${tooltipLeft + tooltipW / 2 - 5},${ty - 11} ${tooltipLeft + tooltipW / 2 + 5},${ty - 11} ${tooltipLeft + tooltipW / 2},${ty - 4}`}
            fill="#1E293B"
          />
          <text x={tooltipLeft + tooltipW / 2} y={ty - 20} textAnchor="middle"
            dominantBaseline="central" fontSize="9" fill="#FFFFFF" fontWeight="600">
            {tooltipLabel}
          </text>

          {/* Invisible hit area */}
          <rect x={0} y={padTop} width={chartW} height={chartH} fill="transparent" stroke="none"/>
        </svg>
      </div>

      {/* X-axis: separate HTML row below the chart, space-between to align with data points */}
      <div style={{ display: 'flex', justifyContent: 'space-between', paddingLeft: 36, marginTop: 4 }}>
        {labels.map((label, i) => (
          <span key={label} style={{
            fontSize: 9, color: i === hoverIdx ? '#4B7BE5' : '#9CA3AF',
            fontWeight: i === hoverIdx ? 700 : 400,
          }}>{label}</span>
        ))}
      </div>
    </div>
  );
}

const INSIGHTS: React.ReactNode[] = [
  <>
    <strong style={{ fontWeight: 700 }}>Sales</strong>{' '}
    <strong style={{ color: '#2A8703', fontWeight: 700 }}>↑12%</strong>{' '}
    with steady performance throughout the day and stronger peaks in early morning and evening hours.
  </>,
  <>
    Efficiency is improving with{' '}<strong style={{ fontWeight: 700 }}>ROAS</strong>{' '}
    <strong style={{ color: '#2A8703', fontWeight: 700 }}>↑3%</strong>{' '}and{' '}
    <strong style={{ fontWeight: 700 }}>Conversions</strong>{' '}
    <strong style={{ color: '#2A8703', fontWeight: 700 }}>↑2%</strong>{' '}
    which indicates better returns from your spend.
  </>,
  <>
    <strong style={{ fontWeight: 700 }}>Impressions</strong>{' '}
    <strong style={{ color: '#DC2626', fontWeight: 700 }}>↓2%</strong>{' '}
    because budget capped out earlier in the day, limiting reach.
  </>,
];

type KpiProps = { label: string; value: string; delta: string; pos: boolean };

function KpiCell({ label, value, delta, pos }: KpiProps) {
  return (
    <div style={{
      backgroundColor: '#FFFFFF',
      border: '1px solid #E8EAED',
      borderRadius: 10,
      padding: '12px 14px',
    }}>
      <div style={{ fontSize: 11, color: '#74767C', marginBottom: 4 }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
        <span style={{ fontSize: 20, fontWeight: 700, color: '#2E2F32' }}>{value}</span>
        <span style={{ fontSize: 12, fontWeight: 600, color: pos ? '#2A8703' : '#DC2626' }}>
          {pos ? '↑' : '↓'}{delta}
        </span>
      </div>
    </div>
  );
}

export default function DailyUpdateCard() {
  return (
    <div style={{
      backgroundColor: '#FFFFFF',
      borderRadius: 12,
      border: '1px solid #E8EAED',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 20px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <BarChartIcon />
          <span style={{ fontSize: 17, fontWeight: 700, lineHeight: '23px', color: '#2E2F32' }}>Your daily update</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 11, color: '#74767C' }}>Updated just now</span>
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2Ff506d6cb449d4991b22c38e8fd2e77bb"
            alt="Refresh"
            width={16}
            height={16}
            style={{ display: 'block', flexShrink: 0, cursor: 'pointer', filter: 'brightness(0) saturate(100%) invert(49%) sepia(7%) saturate(276%) hue-rotate(194deg) brightness(91%) contrast(90%)' }}
          />
          <Icon name="CloudDownload" size="small" UNSAFE_style={{ color: '#74767C', cursor: 'pointer' }} />
        </div>
      </div>

      <div style={{ padding: '0 24px 24px' }}>
        {/* Performance Insights panel — soft lavender background matching Figma */}
        <div style={{
          background: 'linear-gradient(90deg, rgba(153, 62, 244, 0.05) 0%, rgba(63, 127, 207, 0.03) 50%, rgba(0, 173, 159, 0.03) 100%)',
          borderRadius: 10,
          padding: '12px 16px',
          marginBottom: 14,
          border: '1px solid rgba(153, 62, 244, 0.1)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
            <MagicIcon />
            <span style={{
              fontSize: 14,
              fontWeight: 700,
              lineHeight: 1,
              background: 'linear-gradient(90deg, #993EF4, #3F7FCF, #00AD9F)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>Performance insights</span>
          </div>
          <ul style={{ margin: 0, padding: '0 0 0 16px', listStyleType: 'disc' }}>
            {INSIGHTS.map((ins, i) => (
              <li key={i} style={{ fontSize: 12, color: '#2E2F32', lineHeight: '20px', marginBottom: i < INSIGHTS.length - 1 ? 2 : 0 }}>{ins}</li>
            ))}
          </ul>
        </div>

        {/* KPI grid: left chart card + right 2×2 grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {/* Left: large Sales chart card */}
          <div style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E8EAED',
            borderRadius: 10,
            padding: '12px 14px',
          }}>
            <div style={{ fontSize: 11, color: '#74767C', marginBottom: 4 }}>Sales vs last week</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 10 }}>
              <span style={{ fontSize: 20, fontWeight: 700, color: '#2E2F32' }}>$3.7K</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#2A8703' }}>↑12%</span>
            </div>
            <SalesChart />
          </div>

          {/* Right: 2×2 smaller KPI cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 10 }}>
            <KpiCell label="Total ROAS vs last week" value="3.8x" delta="3%" pos={true} />
            <KpiCell label="CTR vs last week" value="2.41%" delta="2%" pos={true} />
            <KpiCell label="Conversions vs last week" value="12.8K" delta="1.8%" pos={true} />
            <KpiCell label="Impressions vs last week" value="48.2M" delta="2%" pos={false} />
          </div>
        </div>
      </div>
    </div>
  );
}
