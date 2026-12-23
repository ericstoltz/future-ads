import * as React from 'react';
import LeftNav from './newsfeed/LeftNav';
import Masthead from './newsfeed/Masthead';
import { Icon } from '../components/ld/Icons';
import { KeyCampaignInsightsCard } from './performance/KeyCampaignInsightsCard';
import { TopPerformingItemsCard } from './performance/TopPerformingItemsCard';
import { AudienceBenchmarkCard } from './performance/AudienceBenchmarkCard';
import { SpendVsRevenueCard } from './performance/SpendVsRevenueCard';
import { PathToConversionCard } from './performance/PathToConversionCard';
import { CategoryBenchmarkCard } from './performance/CategoryBenchmarkCard';

// ─── Sales chart ─────────────────────────────────────────────────────────────
const CHART_POINTS = [
  { label: 'April 1',  salesX: 0,    value: '$1.9K'  },
  { label: 'April 4',  salesX: 133,  value: '$3.4K'  },
  { label: 'April 8',  salesX: 269,  value: '$2.2K'  },
  { label: 'April 12', salesX: 405,  value: '$2.4K'  },
  { label: 'April 16', salesX: 544,  value: '$4,509' },
  { label: 'April 20', salesX: 684,  value: '$3.3K'  },
  { label: 'April 24', salesX: 826,  value: '$3.9K'  },
  { label: 'April 27', salesX: 968,  value: '$2.2K'  },
  { label: 'April 30', salesX: 1109, value: '$2.7K'  },
];

// Original hand-drawn paths from Figma
// Exact paths from Figma SVG export
const SALES_LINE_PATH = "M1.78314 195.333C1.78314 195.333 61.626 82.897 148.017 66.398C249.434 47.0294 281.681 178.249 383.675 160.59C485.293 142.997 432.867 -0.20212 537.274 0.000214209C617.03 0.154777 616.391 95.3287 696.133 94.1925C751.251 93.4071 766.839 52.4801 821.326 46.3243C933.07 33.6996 965.469 199.399 1065.4 160.59C1127.2 136.591 1153.77 46.3243 1153.77 46.3243";
// Area fill: exact Figma path — traces curve boundary forward and backward, closes at bottom
const SALES_AREA_PATH = "M148.017 66.4342C61.626 82.9421 1.78314 195.44 1.78314 195.44V284.763H1153.77V46.3495C1153.77 46.3495 1127.2 136.665 1065.4 160.678C965.469 199.507 933.07 33.7179 821.326 46.3495C766.839 52.5087 751.251 93.4579 696.133 94.2437C616.391 95.3806 617.03 0.154861 537.274 0.000214325C432.867 -0.20223 485.293 143.075 383.675 160.678C281.681 178.346 249.434 47.055 148.017 66.4342Z";
// Organic dashed path — ends at x=1150.77 per Figma design
const ORGANIC_PATH = "M-0.227966 253.687C-0.227966 253.687 56.7502 194.641 144.073 189.322C251.063 182.805 262.406 244.765 365.272 239.567C416.772 236.965 455.772 204.435 480.772 190.555C505.772 176.676 538.931 172.338 551.772 172.338C616.591 172.338 631.272 213.543 711.772 207.037C758.752 203.24 772.091 159.913 826.319 154.564C937.533 143.594 924.785 239.433 1030.84 229.294C1099.02 222.777 1150.77 167.598 1150.77 167.598";

const SVG_W = 1154, SVG_H = 309;

// Compute y position on a path at a given x using binary search
function yOnPathAtX(path: SVGPathElement, targetX: number): number {
  const len = path.getTotalLength();
  let lo = 0, hi = len;
  for (let i = 0; i < 64; i++) {
    const mid = (lo + hi) / 2;
    if (path.getPointAtLength(mid).x < targetX) lo = mid;
    else hi = mid;
  }
  return path.getPointAtLength((lo + hi) / 2).y;
}

function SalesChart() {
  const [hoverIdx, setHoverIdx] = React.useState<number | null>(null);
  const svgRef = React.useRef<SVGSVGElement>(null);
  const linePathRef = React.useRef<SVGPathElement>(null);
  // dotYs holds the computed y on the actual path at each label's x position
  const [dotYs, setDotYs] = React.useState<number[]>(CHART_POINTS.map(() => 150));

  React.useLayoutEffect(() => {
    const path = linePathRef.current;
    if (!path) return;
    setDotYs(CHART_POINTS.map(pt => yOnPathAtX(path, pt.salesX)));
  }, []);

  const activeIdx = hoverIdx ?? 4; // default to April 16 peak
  const active = CHART_POINTS[activeIdx];
  const activeDotY = dotYs[activeIdx];

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = ((e.clientX - rect.left) / rect.width) * SVG_W;
    let closest = 0, minDist = Infinity;
    CHART_POINTS.forEach((p, i) => {
      const d = Math.abs(p.salesX - relX);
      if (d < minDist) { minDist = d; closest = i; }
    });
    setHoverIdx(closest);
  };

  const tooltipW = 88, tooltipH = 32;
  const tooltipX = Math.min(Math.max(active.salesX - tooltipW / 2, 0), SVG_W - tooltipW);
  const tooltipY = activeDotY - tooltipH - 8;

  return (
    <div>
      <div style={{ position: 'relative', paddingLeft: 40 }}>
        {/* Y-axis labels */}
        <div style={{ position: 'absolute', left: 0, top: 0, width: 40, height: SVG_H, pointerEvents: 'none' }}>
          {[
            { label: '5k', top: 0 },
            { label: '4k', top: 57 },
            { label: '3k', top: 114 },
            { label: '2k', top: 171 },
            { label: '1k', top: 228 },
          ].map(({ label, top }) => (
            <div key={label} style={{ position: 'absolute', top, right: 6, fontSize: 13, color: '#3E4259', lineHeight: '1', letterSpacing: -0.13 }}>{label}</div>
          ))}
        </div>

        {/* SVG chart */}
        <svg
          ref={svgRef}
          width="100%"
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          style={{ display: 'block', overflow: 'visible', cursor: 'crosshair' }}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoverIdx(null)}
        >
          <defs>
            <linearGradient id="salesAreaGrad" x1="577.778" y1="0" x2="577.778" y2="284.763" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4169E1" stopOpacity="0.12" />
              <stop offset="1" stopColor="#4169E1" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* Organic sales (dashed) */}
          <path
            d={ORGANIC_PATH}
            fill="none" stroke="#0053E2" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4"
          />

          {/* Sales area fill — original Figma shape */}
          <path d={SALES_AREA_PATH} fill="url(#salesAreaGrad)" />

          {/* Sales line — original Figma shape; ref used to compute dot y positions */}
          <path
            ref={linePathRef}
            d={SALES_LINE_PATH}
            fill="none" stroke="#0053E2" strokeWidth="4" strokeLinecap="round"
          />

          {/* Dashed vertical line */}
          <line
            x1={active.salesX} y1={0} x2={active.salesX} y2={SVG_H - 12}
            stroke="#9D9EA9" strokeWidth="1" strokeDasharray="4 4"
          />

          {/* Invisible hit areas */}
          {CHART_POINTS.map((p, i) => {
            const prev = CHART_POINTS[i - 1];
            const next = CHART_POINTS[i + 1];
            const x1 = prev ? (prev.salesX + p.salesX) / 2 : 0;
            const x2 = next ? (p.salesX + next.salesX) / 2 : SVG_W;
            return (
              <rect key={i} x={x1} y={0} width={x2 - x1} height={SVG_H}
                fill="transparent" style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoverIdx(i)}
              />
            );
          })}

          {/* X-axis labels */}
          {CHART_POINTS.map((p, i) => (
            <text key={p.label} x={p.salesX} y={SVG_H - 12}
              textAnchor={i === 0 ? 'start' : i === CHART_POINTS.length - 1 ? 'end' : 'middle'}
              fontSize={12} fill="#2E2F32"
              fontFamily="Everyday Sans UI, sans-serif">
              {p.label}
            </text>
          ))}

          {/* Dot — always exactly on the sales line */}
          <circle cx={active.salesX} cy={activeDotY} r={5} fill="#0E132F" stroke="#FFF" strokeWidth={4} />

          {/* Tooltip — rendered last, always above the dot */}
          <rect x={tooltipX} y={tooltipY} width={tooltipW} height={tooltipH} rx={12} fill="#0E132F" />
          <text
            x={tooltipX + tooltipW / 2} y={tooltipY + 21}
            textAnchor="middle" fontSize={14} fontWeight={500} fill="#FFF"
            fontFamily="Everyday Sans UI, sans-serif" letterSpacing={-0.14}
          >
            {active.value}
          </text>
        </svg>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: 24, marginTop: 16, justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#3E4259' }}>
          <svg width="12" height="12" viewBox="0 0 12 12"><circle cx="6" cy="6" r="6" fill="#0053E2" /></svg>
          Total sales
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#3E4259' }}>
          <svg width="12" height="12" viewBox="0 0 12 12"><circle cx="6" cy="6" r="6" fill="#C0CEF9" /></svg>
          Incremental sales
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#3E4259' }}>
          <svg width="12" height="12" viewBox="0 0 12 12"><circle cx="6" cy="6" r="5" fill="none" stroke="#0053E2" strokeWidth="2" strokeDasharray="2 2" /></svg>
          Organic sales
        </div>
      </div>
    </div>
  );
}

// ─── Metric tile ──────────────────────────────────────────────────────────────
function MetricTile({ label, value, deltaUp, deltaLabel, accent }: {
  label: string; value: string;
  deltaUp?: boolean; deltaLabel?: string;
  accent?: boolean;
}) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', gap: 8,
      padding: 16, borderRadius: 15,
      backgroundColor: '#FFFFFF',
      boxShadow: '0 -1px 2px 0 rgba(0,0,0,0.10), 0 1px 2px 1px rgba(0,0,0,0.15)',
      borderBottom: accent ? '5px solid #0053E2' : undefined,
      flex: 1, minWidth: 0,
    }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: '#2E2F32', textDecoration: 'underline dotted #74767C', textUnderlineOffset: 3 }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: '#2E2F32' }}>{value}</div>
        {deltaLabel && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 14 }}>
            <span style={{ color: deltaUp ? '#1D5F02' : '#C83C00' }}>{deltaUp ? '↑' : '↓'}{deltaLabel}</span>
            <span style={{ color: '#74767C' }}>vs Organic sales</span>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function PerformancePage() {
  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'var(--ld-semantic-font-family-sans, "Everyday Sans UI", Inter, "Helvetica Neue", sans-serif)',
      backgroundColor: '#F5F6F8',
    }}>
      <Masthead />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'row', overflow: 'hidden', minHeight: 0, position: 'relative' }}>
        <LeftNav />
        <div style={{ flex: 1, overflowY: 'auto' }}>
          <div style={{ maxWidth: 1234, margin: '0 auto', paddingTop: 34 }}>

            {/* Page header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, paddingBottom: 12 }}>
              <h1 style={{ fontSize: 30, fontWeight: 700, color: '#2E2F32', margin: 0 }}>Performance</h1>
              <div style={{ display: 'flex', gap: 8 }}>
                <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', border: '1px solid #C0C3C7', borderRadius: 999, backgroundColor: '#FFFFFF', fontSize: 13, color: '#2E2F32', cursor: 'pointer' }}>
                  <Icon name="Calendar" style={{ fontSize: 14 }} />
                  Last 30 days
                  <Icon name="ChevronDown" style={{ fontSize: 12 }} />
                </button>
                <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', border: '1px solid #C0C3C7', borderRadius: 999, backgroundColor: '#FFFFFF', fontSize: 13, color: '#2E2F32', cursor: 'pointer' }}>
                  <Icon name="Download" style={{ fontSize: 14 }} />
                  Export
                </button>
              </div>
            </div>

            {/* AI alert banner */}
            <div style={{ marginBottom: 24, paddingBottom: 8 }}>
              <p style={{ margin: 0, fontSize: 18, lineHeight: 1.65, color: '#001E60' }}>
                <Icon name="MagicFill" style={{
                  fontSize: 21, verticalAlign: 'middle', marginRight: 6, marginBottom: 6,
                  background: 'linear-gradient(180deg, #8647E4 0%, #87D0EC 100%)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                }} />
                <strong>New-to-brand purchases have increased to </strong>
                <strong style={{ color: '#2A8703' }}>↑28.4%</strong>
                {', supported by high-performing products and your New Pet Owner audience.  With '}
                <strong style={{ color: '#EA1100' }}>Display impressions down ↓3%</strong>
                {', increasing campaign coverage could accelerate customer acquisition.'}
              </p>
              <p style={{ margin: '4px 0 0', fontSize: 12, color: '#74767C', lineHeight: 1.5 }}>
                The data in this page is measured against{' '}
                <span style={{ textDecoration: 'underline' }}>Zesty Paws Media Plan - Q3 - 2026</span>{' '}
                where relevant.
              </p>
            </div>

            {/* Campaign performance card */}
            <div style={{ backgroundColor: '#FFFFFF', borderRadius: 16, overflow: 'hidden', marginBottom: 24, boxShadow: '0 -1px 2px 0 rgba(0,0,0,0.10), 0 1px 2px 1px rgba(0,0,0,0.15)' }}>
              {/* Card header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px 24px 0' }}>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: '#2E2F32', margin: 0 }}>Campaign performance</h3>
                <div style={{ display: 'flex', gap: 8 }}>
                  {['Campaign: All', 'Add metrics'].map(f => (
                    <button key={f} style={{ display: 'flex', alignItems: 'center', gap: 6, height: 32, padding: '0 12px', border: '1px solid #C0C3C7', borderRadius: 999, backgroundColor: '#FFFFFF', fontSize: 14, color: '#2E2F32', cursor: 'pointer' }}>
                      {f} <Icon name="ChevronDown" style={{ fontSize: 12 }} />
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ padding: '24px 24px 0' }}>
                {/* KPI tiles */}
                <div style={{ display: 'flex', gap: 18, marginBottom: 24 }}>
                  <MetricTile label="Incremental sales" value="$45.4k" deltaUp deltaLabel="3%" accent />
                  <MetricTile label="Total ROAS" value="3.8x" />
                  <MetricTile label="NTB%" value="28.4%" />
                  <MetricTile label="Cost of acquisition" value="$18.42" />
                </div>

                {/* Key insights — magic banner container */}
                <div style={{
                  marginBottom: 24,
                  padding: '20px 24px',
                  borderRadius: 16,
                  border: '1px solid rgba(0,0,0,0.05)',
                  background: 'linear-gradient(180deg, #F9F5FF 0%, #FAFEFF 100%)',
                  display: 'flex', flexDirection: 'column', gap: 12,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Icon name="MagicFill" style={{ fontSize: 16, background: 'linear-gradient(90deg, #993EF4 0%, #3F7FCF 50%, #00AD9F 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }} />
                    <span style={{ fontSize: 16, fontWeight: 800, background: 'linear-gradient(90deg, #993EF4 0%, #3F7FCF 50%, #00AD9F 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Performance insights</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 14, color: '#001E60', lineHeight: 1.6 }}>
                    <p style={{ margin: 0 }}>•{'  '}<strong>Sales peaked</strong> <strong style={{ color: '#2A8703' }}>↑$4.5K</strong> near middle of the month (April 16) after an early dip, indicating a strong rebound in performance.</p>
                    <p style={{ margin: 0 }}>•{'  '}<strong>Impressions dropped</strong> around the same time due to budget constraints, suggesting limited reach and missed potential demand despite strong sales.</p>
                    <p style={{ margin: 0 }}>•{'  '}<strong>Conversion improved</strong> around the same time, with higher sales driven by fewer impressions—indicating stronger performance per impression.</p>
                  </div>
                </div>

                {/* Sales chart */}
                <div style={{ paddingTop: 48, paddingBottom: 24 }}>
                  <SalesChart />
                </div>
              </div>

              {/* Bottom divider */}
              <div style={{ height: 1, backgroundColor: '#E3E4E5', marginTop: 0 }} />
            </div>

            {/* Key Campaign Insights + Top Performing Items */}
            <div style={{ display: 'flex', gap: 24, marginBottom: 24, alignItems: 'flex-start' }}>
              <KeyCampaignInsightsCard />
              <TopPerformingItemsCard />
            </div>

            {/* Audience Benchmark + Spend vs Revenue */}
            <div style={{ display: 'flex', gap: 24, marginBottom: 24, alignItems: 'flex-start' }}>
              <AudienceBenchmarkCard />
              <SpendVsRevenueCard />
            </div>

            {/* Advanced insights section header */}
            <div style={{ padding: '16px 0', marginBottom: 20 }}>
              <h2 style={{ fontSize: 24, fontWeight: 700, color: '#2E2F32', margin: '0 0 4px' }}>Advanced insights</h2>
              <p style={{ margin: 0, fontSize: 16, color: '#2E2F32', lineHeight: 1.33 }}>
                Explore advanced insights into customer behavior, category performance, and business growth.
              </p>
            </div>

            {/* Path to Conversion + Category Benchmark */}
            <div style={{ display: 'flex', gap: 24, marginBottom: 24, alignItems: 'flex-start' }}>
              <PathToConversionCard />
              <CategoryBenchmarkCard />
            </div>

            {/* All caught up */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '48px 0', gap: 4 }}>
              <span style={{ fontSize: 24, lineHeight: 1, marginBottom: 4 }}>🎉</span>
              <p style={{ margin: 0, fontSize: 18, fontWeight: 800, color: '#2E2F32', textAlign: 'center' }}>
                You're all caught up.
              </p>
              <p style={{ margin: 0, fontSize: 16, color: '#74767C', textAlign: 'center' }}>
                Check back in later for updates or{' '}
                <button style={{ background: 'none', border: 'none', padding: 0, fontSize: 16, color: '#2E2F32', textDecoration: 'underline', cursor: 'pointer' }}>
                  ask Marty more about performance
                </button>
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
