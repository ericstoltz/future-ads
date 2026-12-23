import * as React from 'react';
import { IconButton } from '../../components/ld/IconButton';
import { Icon } from '../../components/ld/Icons/Icons';
import CampaignCard from './CampaignCard';
import BudgetCalculatorPanel from './BudgetCalculatorPanel';

const KPIS = [
  { label: 'Total sales',    value: '$7.6K' },
  { label: 'Blended RoAS',  value: '2.8×' },
  { label: 'New-to-brand',  value: '12%' },
  { label: 'Monthly budget', value: '$2.75K' },
];

const CHANNEL_MIX = [
  { name: 'Sponsored Search', pct: 54, color: '#993EF4' },
  { name: 'Onsite Display',   pct: 28, color: '#0053E2' },
  { name: 'Offsite Display',  pct: 18, color: '#4DBDF5' },
];

export default function SalesForecastCard() {
  const [panelOpen, setPanelOpen] = React.useState(false);
  const [hovered, setHovered] = React.useState<number | null>(null);

  return (
    <>
      <BudgetCalculatorPanel isOpen={panelOpen} onClose={() => setPanelOpen(false)} />
      <CampaignCard
        title="Sales forecast and channel mix"
        action={
          <IconButton
            a11yLabel="Edit sales forecast"
            variant="round"
            onClick={() => setPanelOpen(true)}
            UNSAFE_style={{ width: 40, height: 40, border: '1px solid #E3E4E5', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <Icon name="Pencil" style={{ fontSize: 16 }} />
          </IconButton>
        }
      >
        {/* AI callout */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: '12px 0' }}>
          <Icon name="MagicFill" style={{ fontSize: 16, flexShrink: 0, marginTop: 2, background: 'linear-gradient(135deg, #993EF4, #3F7FCF, #00AD9F)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }} />
          <p style={{ fontSize: 14, color: '#2E2F32', lineHeight: 1.43, margin: 0 }}>
            Budget optimized to capture <strong>12–18% expected sales lift</strong> from rising seasonal pet allergy and wellness demand.
          </p>
        </div>

        {/* KPI tiles */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {KPIS.map((kpi) => (
            <div key={kpi.label} style={{
              border: '1px solid #E3E4E5',
              borderRadius: 16,
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ fontSize: 13, color: '#74767C' }}>{kpi.label}</span>
                <Icon name="InfoCircle" style={{ fontSize: 13, color: '#C0C1C5' }} />
              </div>
              <span style={{ fontSize: 22, fontWeight: 700, color: '#2E2F32', lineHeight: 1 }}>{kpi.value}</span>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
          {/* Sales forecast chart */}
          <div style={{ flex: 3, minWidth: 0, border: '1px solid #E3E4E5', borderRadius: 16, padding: 20 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: '#2E2F32', margin: '0 0 12px' }}>Sales forecast</h3>
            <div style={{ width: '100%' }}>
              <SalesForecastChart />
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 10 }}>
              {[
                { label: 'Organic sales',      color: '#C0C1C5' },
                { label: 'Incremental sales',  color: '#4DBDF5' },
                { label: 'Total sales',        gradient: true },
              ].map((l) => (
                <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{
                    width: 10, height: 10, borderRadius: 1000, flexShrink: 0,
                    background: l.gradient ? 'linear-gradient(135deg, #993EF4, #3F7FCF, #00AD9F)' : l.color,
                  }} />
                  <span style={{ fontSize: 12, color: '#74767C' }}>{l.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Channel mix */}
          <div style={{ flex: 2, minWidth: 0, border: '1px solid #E3E4E5', borderRadius: 16, padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: '#2E2F32', margin: '0 0 12px' }}>Channel mix</h3>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, flex: 1, justifyContent: 'center' }}>
              <DonutChart channels={CHANNEL_MIX} hovered={hovered} onHover={setHovered} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
                {CHANNEL_MIX.map((ch, i) => (
                  <div key={ch.name}
                    style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'default', opacity: hovered !== null && hovered !== i ? 0.35 : 1, transition: 'opacity 0.15s' }}
                    onMouseEnter={() => setHovered(i)}
                    onMouseLeave={() => setHovered(null)}>
                    <div style={{ width: 10, height: 10, borderRadius: 1000, backgroundColor: ch.color, flexShrink: 0 }} />
                    <span style={{ fontSize: 13, color: '#2E2F32', flex: 1 }}>{ch.name}</span>
                    <span style={{ fontSize: 13, color: '#74767C', minWidth: 30, textAlign: 'right' }}>{ch.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </CampaignCard>
    </>
  );
}

function SalesForecastChart() {
  const [hoverX, setHoverX] = React.useState<number | null>(null);

  const w = 340, h = 158;
  const padL = 20, padR = 8, padT = 6, padB = 20;
  const cW = w - padL - padR;
  const cH = h - padT - padB;
  const maxVal = 16000;

  const toX = (pct: number) => padL + (pct / 100) * cW;
  const toY = (val: number) => h - padB - (val / maxVal) * cH;

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const svgX = ((e.clientX - rect.left) / rect.width) * w;
    const xPct = Math.max(0, Math.min(100, ((svgX - padL) / cW) * 100));
    setHoverX(xPct);
  };

  const interpolate = (data: [number, number][], xPct: number): number => {
    if (xPct <= data[0][0]) return data[0][1];
    if (xPct >= data[data.length - 1][0]) return data[data.length - 1][1];
    for (let i = 0; i < data.length - 1; i++) {
      if (xPct >= data[i][0] && xPct <= data[i + 1][0]) {
        const t = (xPct - data[i][0]) / (data[i + 1][0] - data[i][0]);
        return data[i][1] + t * (data[i + 1][1] - data[i][1]);
      }
    }
    return 0;
  };

  const fmtK = (v: number) =>
    v >= 1000 ? `$${(v / 1000).toFixed(1)}K` : `$${Math.round(v)}`;

  // Irregular natural waves — varied amplitude and timing, organic larger than total
  const totData: [number, number][] = [
    [0, 900], [7, 2400], [14, 2200], [23, 5100], [31, 4820],
    [38, 7200], [49, 7550], [57, 9800], [64, 9550], [73, 13100],
    [82, 13400], [89, 14600], [100, 15200],
  ];
  const orgData: [number, number][] = [
    [0, 700], [7, 1850], [14, 1400], [23, 3200], [31, 2700],
    [38, 4100], [49, 4600], [57, 5300], [64, 4850], [73, 6500],
    [82, 6900], [89, 7100], [100, 7500],
  ];

  const smooth = (pts: [number, number][], t = 0.28) => {
    const p = pts.map(([x, v]) => ({ x: toX(x), y: toY(v) }));
    let d = `M ${p[0].x},${p[0].y}`;
    for (let i = 0; i < p.length - 1; i++) {
      const p0 = p[Math.max(0, i - 1)];
      const p1 = p[i];
      const p2 = p[i + 1];
      const p3 = p[Math.min(p.length - 1, i + 2)];
      const cp1x = p1.x + (p2.x - p0.x) * t;
      const cp1y = p1.y + (p2.y - p0.y) * t;
      const cp2x = p2.x - (p3.x - p1.x) * t;
      const cp2y = p2.y - (p3.y - p1.y) * t;
      d += ` C ${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2.x},${p2.y}`;
    }
    return d;
  };

  const totPath = smooth(totData);
  const orgPath = smooth(orgData);
  const bottom = h - padB;

  const orgArea = `${orgPath} L ${toX(100)},${bottom} L ${toX(0)},${bottom} Z`;
  const orgRevPts = [...orgData].reverse().map(([x, v]) => `L ${toX(x)},${toY(v)}`).join(' ');
  const incArea = `${totPath} ${orgRevPts} Z`;

  const yLabels = [
    { val: 0,     label: '$0' },
    { val: 5000,  label: '$5k' },
    { val: 10000, label: '$10k' },
    { val: 15000, label: '$15k' },
  ];

  const xLabels = [
    { pct: 0,   label: 'Apr' },
    { pct: 33,  label: 'May' },
    { pct: 67,  label: 'Jun' },
    { pct: 100, label: 'Jul' },
  ];

  const hoverTot = hoverX !== null ? interpolate(totData, hoverX) : null;
  const hoverOrg = hoverX !== null ? interpolate(orgData, hoverX) : null;
  const hoverInc = hoverTot !== null && hoverOrg !== null ? hoverTot - hoverOrg : null;
  const hlX = hoverX !== null ? toX(hoverX) : null;
  const TIP_W = 90, TIP_H = 54;
  const tipRectX = hoverX !== null && hoverX > 65 ? (hlX! - TIP_W - 10) : (hlX! + 10);

  return (
    <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoverX(null)}
      style={{ cursor: 'crosshair' }}>
      <defs>
        <linearGradient id="sfTotalGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#993EF4" />
          <stop offset="50%" stopColor="#3F7FCF" />
          <stop offset="100%" stopColor="#00AD9F" />
        </linearGradient>
        <clipPath id="sf-reveal">
          <rect x={padL} y={0} width={0} height={h}>
            <animate attributeName="width" from="0" to={cW + padR}
              dur="1.4s" calcMode="spline"
              keyTimes="0;1" keySplines="0.4 0 0.2 1" fill="freeze" />
          </rect>
        </clipPath>
        <filter id="tipShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#00000018" />
        </filter>
      </defs>

      {/* Y-axis gridlines + labels */}
      {yLabels.map(({ val, label }) => (
        <g key={val}>
          <line x1={padL} y1={toY(val)} x2={w - padR} y2={toY(val)}
            stroke="#E8EAED" strokeWidth="0.8" />
          <text x={padL - 3} y={toY(val) + 4}
            textAnchor="end" fontSize="9" fill="#74767C"
            fontFamily="Everyday Sans UI, sans-serif">
            {label}
          </text>
        </g>
      ))}

      {/* Chart paths — revealed left-to-right via clipPath animation */}
      <g clipPath="url(#sf-reveal)">
        <path d={orgArea} fill="#C0C1C5" fillOpacity={0.2} />
        <path d={incArea} fill="#4DBDF5" fillOpacity={0.3} />
        <path d={orgPath} fill="none" stroke="#C0C1C5" strokeWidth="1.5" strokeLinecap="round" />
        <path d={totPath} fill="none" stroke="url(#sfTotalGrad2)" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* X-axis labels */}
      {xLabels.map(({ pct, label }) => (
        <text key={label} x={toX(pct)} y={h - 4}
          textAnchor="middle" fontSize="9" fill="#74767C"
          fontFamily="Everyday Sans UI, sans-serif">
          {label}
        </text>
      ))}

      {/* Hover crosshair + tooltip */}
      {hlX !== null && hoverTot !== null && hoverOrg !== null && hoverInc !== null && (
        <g>
          {/* Vertical line */}
          <line x1={hlX} y1={padT} x2={hlX} y2={h - padB}
            stroke="#74767C" strokeWidth="1" strokeDasharray="3 2" strokeOpacity={0.6} />
          {/* Dot on organic line */}
          <circle cx={hlX} cy={toY(hoverOrg)} r={3} fill="#C0C1C5" stroke="white" strokeWidth="1.5" />
          {/* Dot on total sales line */}
          <circle cx={hlX} cy={toY(hoverTot)} r={3.5} fill="url(#sfTotalGrad2)" stroke="white" strokeWidth="1.5" />
          {/* Tooltip box */}
          <rect x={tipRectX} y={padT + 2} width={TIP_W} height={TIP_H} rx={6}
            fill="white" stroke="#E3E4E5" strokeWidth="1" filter="url(#tipShadow)" />
          {/* Total sales row */}
          <text x={tipRectX + 8} y={padT + 16} fontSize="9" fill="#74767C"
            fontFamily="Everyday Sans UI, sans-serif">Total sales</text>
          <text x={tipRectX + 8} y={padT + 29} fontSize="12" fontWeight="700" fill="#2E2F32"
            fontFamily="Everyday Sans UI, sans-serif">{fmtK(hoverTot)}</text>
          {/* Divider */}
          <line x1={tipRectX + 8} y1={padT + 35} x2={tipRectX + TIP_W - 8} y2={padT + 35}
            stroke="#E3E4E5" strokeWidth="0.8" />
          {/* Incremental sales row */}
          <text x={tipRectX + 8} y={padT + 44} fontSize="9" fill="#74767C"
            fontFamily="Everyday Sans UI, sans-serif">Incremental</text>
          <text x={tipRectX + TIP_W - 8} y={padT + 44} fontSize="10" fontWeight="700" fill="#4DBDF5"
            textAnchor="end" fontFamily="Everyday Sans UI, sans-serif">{fmtK(hoverInc)}</text>
        </g>
      )}

      {/* Transparent overlay to capture mouse events across the full chart area */}
      <rect x={padL} y={padT} width={cW} height={cH} fill="transparent" />
    </svg>
  );
}

interface ChannelItem { name: string; pct: number; color: string; }

function DonutChart({ channels, hovered, onHover }: {
  channels: ChannelItem[];
  hovered: number | null;
  onHover: (i: number | null) => void;
}) {
  const size = 124; // extra room so expanded (hovered) stroke isn't clipped
  const sw = 16;
  const r = 47;     // fixed radius; center at 62,62 gives 5px margin for sw+4=20 hover
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * r;
  const C = circumference.toFixed(2);
  let offset = 0;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ flexShrink: 0 }}>
      {channels.map((ch, i) => {
        const dashLen = (ch.pct / 100) * circumference;
        const finalDash = `${Math.max(0, dashLen - 2).toFixed(2)} ${(circumference - dashLen + 2).toFixed(2)}`;
        const slice = (
          <circle
            key={ch.name}
            cx={cx} cy={cy} r={r}
            fill="none"
            stroke={ch.color}
            strokeWidth={hovered === i ? sw + 4 : sw}
            strokeDasharray={finalDash}
            strokeDashoffset={-(offset / 100) * circumference + circumference / 4}
            style={{ transform: `rotate(-90deg)`, transformOrigin: `${cx}px ${cy}px`, transition: 'stroke-width 0.15s', cursor: 'pointer' }}
            onMouseEnter={() => onHover(i)}
            onMouseLeave={() => onHover(null)}>
            <animate attributeName="stroke-dasharray"
              from={`0 ${C}`} to={finalDash}
              dur="1.1s" calcMode="spline"
              keyTimes="0;1" keySplines="0.4 0 0.2 1"
              fill="freeze" />
          </circle>
        );
        offset += ch.pct;
        return slice;
      })}
      <circle cx={cx} cy={cy} r={r - sw / 2 - 2} fill="white" />
    </svg>
  );
}
