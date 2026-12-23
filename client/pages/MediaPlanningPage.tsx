import * as React from 'react';
import { useAnimatedNavigate as useNavigate } from '../utils/PageTransition';
import { Button } from '../components/ld/Button';
import { Icon } from '../components/ld/Icons';
import { IconButton } from '../components/ld/IconButton';
import Masthead from './newsfeed/Masthead';
import LeftNav from './newsfeed/LeftNav';

// ─── Opportunity Forecast Chart ───────────────────────────────────────────────
function OpportunityChart() {
  const w = 400, h = 160;
  const padL = 4, padR = 4, padT = 36, padB = 24;
  const chartW = w - padL - padR;
  const chartH = h - padT - padB;
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const n = months.length;
  const toX = (i: number) => padL + (i / (n - 1)) * chartW;
  const toY = (v: number) => padT + (1 - v) * chartH;

  // Current NTB: solid dark line, Jan–Oct only (dashed plan takes over at Oct)
  const currentNTB  = [0.38,0.40,0.42,0.44,0.46,0.48,0.50,0.53,0.57,0.62];
  // NTB without plan: same as current NTB Jan–Oct, then continues its natural trend
  const withoutPlan = [0.38,0.40,0.42,0.44,0.46,0.48,0.50,0.53,0.57,0.62,0.64,0.66];

  const linePath = (pts: number[]) =>
    pts.map((v, i) => `${i === 0 ? 'M' : 'L'}${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(' ');

  // Shaded area BELOW "NTB without plan" — from curve down to chart bottom
  const bY = padT + chartH;
  const woPath = withoutPlan.map((v, i) => `${i === 0 ? 'M' : 'L'}${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(' ');
  const areaPath = `${woPath} L${toX(n - 1).toFixed(1)},${bY} L${toX(0).toFixed(1)},${bY} Z`;

  // NTB with plan: dashed, only Oct–Dec, branching up from currentNTB at Oct
  const octX = toX(9).toFixed(1);
  const novX = toX(10).toFixed(1);
  const decX = toX(11).toFixed(1);
  const withPlanPath = `M${octX},${toY(0.62).toFixed(1)} L${novX},${toY(0.80).toFixed(1)} L${decX},${toY(0.90).toFixed(1)}`;

  const octoberX = toX(9);
  const badgeW = 128, badgeH = 22;
  const badgeX = octoberX - badgeW / 2;
  const badgeY = padT - badgeH - 8;

  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`} style={{ display: 'block', overflow: 'visible' }}>
      <defs>
        <linearGradient id="ntbAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.5"/>
          <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.02"/>
        </linearGradient>
      </defs>

      {/* Shaded area below NTB without plan */}
      <path d={areaPath} fill="url(#ntbAreaGrad)"/>

      {/* NTB without plan — light blue solid */}
      <path d={linePath(withoutPlan)} fill="none" stroke="#60B8F5" strokeWidth="2" strokeLinejoin="round"/>

      {/* Current NTB — dark solid */}
      <path d={linePath(currentNTB)} fill="none" stroke="#001E60" strokeWidth="2.5" strokeLinejoin="round"/>

      {/* NTB with plan — Bentonville Blue dashed, Oct onwards only */}
      <path d={withPlanPath} fill="none" stroke="#001E60" strokeWidth="2.5" strokeDasharray="6 3" strokeLinejoin="round"/>

      {/* October vertical marker */}
      <line x1={octoberX} y1={padT} x2={octoberX} y2={bY} stroke="#0053E2" strokeWidth="1" strokeDasharray="3 2"/>

      {/* Badge pill */}
      <rect x={badgeX} y={badgeY} width={badgeW} height={badgeH} rx={badgeH / 2} fill="#0053E2"/>
      <text x={badgeX + badgeW / 2} y={badgeY + 15} textAnchor="middle" fontSize="12" fontWeight="600" fill="#fff">↑ 0.3x Category share</text>
      <line x1={octoberX} y1={badgeY + badgeH} x2={octoberX} y2={padT} stroke="#0053E2" strokeWidth="1"/>

      {/* X-axis labels */}
      {months.map((m, i) => (
        <text key={m} x={toX(i)} y={h - 6} textAnchor="middle" fontSize="12" fill="#9CA3AF">{m}</text>
      ))}
    </svg>
  );
}

// ─── Mini pie chart for Channel column ───────────────────────────────────────
function MiniPie({ segments }: { segments: { color: string; pct: number }[] }) {
  const r = 14, cx = 16, cy = 16;
  let angle = -Math.PI / 2;
  const paths: React.ReactNode[] = [];
  for (const seg of segments) {
    const sweep = (seg.pct / 100) * 2 * Math.PI;
    const x1 = cx + r * Math.cos(angle);
    const y1 = cy + r * Math.sin(angle);
    angle += sweep;
    const x2 = cx + r * Math.cos(angle);
    const y2 = cy + r * Math.sin(angle);
    const large = sweep > Math.PI ? 1 : 0;
    paths.push(
      <path key={seg.color} d={`M${cx},${cy} L${x1.toFixed(2)},${y1.toFixed(2)} A${r},${r} 0 ${large} 1 ${x2.toFixed(2)},${y2.toFixed(2)} Z`} fill={seg.color}/>
    );
  }
  return (
    <svg width="40" height="40" viewBox="0 0 32 32" style={{ display: 'block' }}>
      {paths}
      <circle cx={cx} cy={cy} r={8} fill="#FFFFFF"/>
    </svg>
  );
}

// ─── Funnel icon ─────────────────────────────────────────────────────────────
const FUNNEL_ICONS = [
  'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2Fffc4cf51c1c54d649ef2747af64b5ea2?format=webp&width=800&height=1200',
  'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2Ff61561f4bf18415aaae814c526355ca9?format=webp&width=800&height=1200',
];

function FunnelIcon({ rowIndex }: { rowIndex: number }) {
  return (
    <img src={FUNNEL_ICONS[rowIndex] ?? FUNNEL_ICONS[0]} alt="Funnel" width={16} height={16} style={{ display: 'block', objectFit: 'contain' }} />
  );
}

// ─── Table data ───────────────────────────────────────────────────────────────
const PLANS = [
  {
    name: '2029 Category Growth Plan',
    status: 'Live',
    timeline: 'Jul – Aug, 2029',
    funnel: 'Mix',
    adSpend: '$2,000.00',
    projSales: '$6,000.00',
    channels: [
      { color: '#8B5CF6', pct: 40 },
      { color: '#06B6D4', pct: 30 },
      { color: '#0053E2', pct: 20 },
      { color: '#1E3A5F', pct: 10 },
    ],
    strategy: 'Recommended strategy to capture a projected 22% increase in category demand. Balances prospecting and conversion tactics across Sponsored Search, Onsite Display, and Offsite Display.',
  },
  {
    name: '2029 Conversion Plan',
    status: 'Live',
    timeline: 'May – Jul, 2029',
    funnel: 'Lower',
    adSpend: '$2,000.00',
    projSales: '$4,000.00',
    channels: [
      { color: '#8B5CF6', pct: 60 },
      { color: '#0053E2', pct: 30 },
      { color: '#06B6D4', pct: 10 },
    ],
    strategy: 'Focuses investment on high-intent shoppers and retargeting audiences to maximize sales efficiency and iROAS during peak seasonal demand.',
  },
];

const TABS = ['All (2)', 'Live (2)', 'Scheduled (0)', 'Complete (0)'];

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function MediaPlanningPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = React.useState(1); // "Live" active

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'var(--ld-semantic-font-family-sans, "Everyday Sans UI", sans-serif)',
      backgroundColor: '#F5F6F8',
    }}>
      <Masthead />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'row', overflow: 'hidden', minHeight: 0, position: 'relative' }}>
        <LeftNav />

        <div style={{ flex: 1, overflowY: 'auto' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '34px 0' }}>

            {/* Page header */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24 }}>
              <div>
                <h1 style={{ fontSize: 28, fontWeight: 700, color: '#2E2F32', margin: '0 0 6px' }}>Media planning</h1>
                <p style={{ fontSize: 14, color: '#74767C', margin: 0 }}>
                  Build forecast-driven media strategies designed to maximize reach, efficiency, and incremental sales.
                </p>
              </div>
              <Button variant="secondary" size="medium" UNSAFE_style={{ borderRadius: 999 }}
                onClick={() => navigate('/2-media-plan', 'slide-up')}>
                Create plan
              </Button>
            </div>

            {/* AI Insight card */}
            <div style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 16,
              boxShadow: '0 -1px 2px 0 rgba(0,0,0,0.10), 0 1px 2px 1px rgba(0,0,0,0.15)',
              display: 'flex',
              gap: 40,
              marginBottom: 32,
              padding: 24,
              alignItems: 'flex-start',
            }}>
              {/* Left: Magic banner */}
              <div style={{ flex: '0 0 auto', width: 460, display: 'flex', flexDirection: 'column', gap: 16 }}>
                {/* Title row */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Icon name="MagicFill" size="small" style={{
                    background: 'linear-gradient(90deg, #993EF4 0%, #3F7FCF 50%, #00AD9F 100%)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                    flexShrink: 0,
                  }} />
                  <span style={{
                    fontSize: 18, fontWeight: 700, lineHeight: 1.4,
                    background: 'linear-gradient(90deg, #993EF4 0%, #3F7FCF 50%, #00AD9F 100%)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                  }}>
                    Rising category demand. Capture the opportunity.
                  </span>
                </div>

                {/* Bullet points */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {/* Bullet 1 */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 0' }}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
                      <path d="M14.001 3.54199C14.3058 3.54228 14.4998 3.74556 14.5 4.04199V7.54199H13.4962V5.28613L9.49255 9.25488L9.49451 9.25684L9.13946 9.60779C8.94353 9.80147 8.62761 9.80067 8.43266 9.606L6.74912 7.9248L2.20934 12.458L1.5 11.751L6.39251 6.8631C6.58828 6.66751 6.90592 6.66763 7.10154 6.86336L8.78419 8.54688L12.8123 4.54199H10.4925V3.54199H14.001Z" fill="#2E2F32"/>
                    </svg>
                    <span style={{ fontSize: 14, color: '#001E60' }}>
                      Pet owner purchases are <strong style={{ color: '#2A8703' }}>↑ 18%</strong> year over year.
                    </span>
                  </div>
                  {/* Bullet 2 */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 0' }}>
                    <Icon name="Search" size="small" style={{ flexShrink: 0, color: '#2E2F32' }} />
                    <span style={{ fontSize: 14, color: '#001E60' }}>
                      Category search activity is <strong style={{ color: '#2A8703' }}>↑ 27%</strong> month over month.
                    </span>
                  </div>
                  {/* Bullet 3 */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 0' }}>
                    <Icon name="Flag" size="small" style={{ flexShrink: 0, color: '#2E2F32' }} />
                    <span style={{ fontSize: 14, color: '#001E60' }}>
                      Increase media coverage Oct–Dec for up to <strong style={{ color: '#2A8703' }}>+ $6K</strong> incremental sales.
                    </span>
                  </div>
                </div>

                <Button
                  variant="primary"
                  size="medium"
                  UNSAFE_style={{ alignSelf: 'flex-start' }}
                  onClick={() => navigate('/3-select-plan', 'slide-up')}
                >
                  Review media plan
                </Button>
              </div>

              {/* Right: Opportunity forecast container (grey background) */}
              <div style={{
                flex: 1,
                backgroundColor: '#F5F6F8',
                borderRadius: 12,
                padding: '15px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}>
                <span style={{ fontSize: 18, fontWeight: 700, color: '#022535' }}>Opportunity forecast</span>

                <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
                  {/* KPI column */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16, flexShrink: 0 }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 20, fontWeight: 700, color: '#2E2F32' }}>+$6k</span>
                        <span style={{ fontSize: 14, color: '#2A8703' }}>↑ 18%</span>
                      </div>
                      <div style={{ fontSize: 12, color: '#74767C', lineHeight: 1.33 }}>Incremental sales lift{'\n'}vs current plan</div>
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 20, fontWeight: 700, color: '#2E2F32' }}>+50k</span>
                        <span style={{ fontSize: 14, color: '#2A8703' }}>↑ 27%</span>
                      </div>
                      <div style={{ fontSize: 12, color: '#74767C', lineHeight: 1.33 }}>Category growth{'\n'}vs current plan</div>
                    </div>
                  </div>

                  {/* Vertical divider */}
                  <div style={{ width: 1, backgroundColor: '#E3E4E5', alignSelf: 'stretch', flexShrink: 0 }} />

                  {/* Donut + legend */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16, flex: 1 }}>
                    <div style={{ transform: 'rotate(-90deg)', flexShrink: 0 }}>
                      <svg width="132" height="132" viewBox="0 0 132 132" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M106.943 107.052C108.86 109.114 108.707 112.37 106.451 114.056C105.185 115.002 103.885 115.902 102.551 116.756C100.265 118.219 97.2707 117.351 95.9238 114.994L91.6426 107.502C90.2494 105.063 91.1557 101.977 93.4653 100.38C93.5994 100.287 93.7329 100.194 93.8658 100.099C96.0758 98.5363 99.1476 98.6668 100.991 100.649L106.943 107.052Z" fill="#FFE0F3"/>
                        <path d="M77.3386 121.02C77.9039 123.744 76.1363 126.426 73.373 126.754C62.9736 127.991 52.394 126.785 42.5334 123.203C32.7242 119.641 23.9623 113.851 16.9619 106.346C15.042 104.288 15.4704 101.059 17.7227 99.371L23.7184 94.877C25.8856 93.2526 28.9339 93.6711 30.8278 95.6072C35.8031 100.693 41.9161 104.632 48.7194 107.103C55.5212 109.573 62.7917 110.495 69.9769 109.827C72.7052 109.573 75.318 111.281 75.8747 113.964L77.3386 121.02Z" fill="#D6E5FF"/>
                        <path d="M117.978 93.2739C120.418 94.6666 121.247 97.8089 119.605 100.089C118.472 101.663 117.266 103.186 115.991 104.654C114.217 106.697 111.11 106.711 109.153 104.841L103.32 99.2676C101.284 97.3218 101.28 94.0934 103.05 91.9026C103.335 91.5494 103.615 91.1922 103.89 90.831C105.532 88.6707 108.51 87.8704 110.866 89.2154L117.978 93.2739Z" fill="#FFE2CF"/>
                        <path d="M94.7488 119.506C96.1458 121.942 95.269 125.069 92.704 126.212C91.1399 126.91 89.5482 127.547 87.9324 128.122C85.358 129.038 82.6216 127.494 81.8586 124.87L77.466 109.763C76.7497 107.299 78.207 104.749 80.5854 103.786C82.8995 102.85 85.63 103.604 86.8718 105.77L94.7488 119.506Z" fill="#3175FF" stroke="white" strokeWidth="2"/>
                        <path d="M15.6484 98.3371C13.3239 99.8531 10.1913 99.1937 8.8751 96.7506C3.81917 87.366 1.10444 76.8532 1.00296 66.1243C0.901464 55.395 3.41703 44.8316 8.2949 35.3512C9.56443 32.8838 12.6836 32.165 15.0364 33.6361L21.4025 37.6163C23.7326 39.0732 24.4241 42.1282 23.2326 44.6045C20.0417 51.2361 18.4028 58.5422 18.4729 65.9565C18.543 73.3709 20.3199 80.6441 23.6356 87.2132C24.8738 89.6662 24.2407 92.7336 21.9391 94.2346L15.6484 98.3371Z" fill="#D6E5FF"/>
                        <path d="M15.949 32.0707C13.6641 30.5446 13.0238 27.4471 14.7033 25.2724C19.9628 18.4621 26.5167 12.7527 33.999 8.48798C41.4628 4.23383 49.6734 1.51816 58.1532 0.479014C60.8955 0.142974 63.2361 2.30201 63.3568 5.06211L63.6891 12.6597C63.8097 15.4172 61.6657 17.7237 58.9367 18.137C53.2067 19.0047 47.6681 20.9232 42.6002 23.8117C37.5366 26.6979 33.0544 30.4889 29.3658 34.9856C27.6058 37.1313 24.5033 37.7842 22.1955 36.2428L15.949 32.0707Z" fill="#D6E5FF"/>
                        <path d="M65.1569 5.0049C65.1184 2.24417 67.3283 -0.0454282 70.0838 0.129281C83.157 0.958182 95.6822 5.75104 106.007 13.8762C108.165 15.5747 108.299 18.7337 106.457 20.7706L101.397 26.3655C99.5342 28.4246 96.3644 28.5477 94.1327 26.8962C87.1671 21.7413 78.9345 18.5968 70.3279 17.804C67.5777 17.5506 65.3014 15.3708 65.2629 12.6093L65.1569 5.0049Z" fill="#D6E5FF"/>
                        <path d="M107.717 22.0695C109.64 20.0672 112.842 20.0036 114.674 22.0896C120.605 28.8414 125.088 36.7556 127.843 45.3345C128.685 47.9572 127.021 50.6582 124.344 51.3092L117.078 53.0766C114.388 53.7308 111.703 52.0629 110.782 49.4524C108.887 44.0827 106.056 39.0961 102.422 34.7286C100.665 32.6173 100.591 29.4881 102.493 27.5073L107.717 22.0695Z" fill="#D6E5FF"/>
                        <path d="M124.708 53.086C127.415 52.5135 130.093 54.2483 130.449 56.9927C130.997 61.2035 131.136 65.458 130.866 69.696C130.691 72.456 128.136 74.3626 125.398 73.9721L118 72.9169C115.27 72.5275 113.398 69.9999 113.498 67.2444C113.578 65.0231 113.505 62.7988 113.279 60.5877C112.998 57.8466 114.697 55.2028 117.393 54.6327L124.708 53.086Z" fill="#D6E5FF"/>
                        <path d="M125.274 74.9585C127.997 75.3929 129.873 77.955 129.24 80.6383C128.487 83.8311 127.498 86.9625 126.279 90.0058C125.249 92.5805 122.214 93.591 119.733 92.3513L113.026 89C110.567 87.7709 109.588 84.7932 110.541 82.2142C111.065 80.7963 111.522 79.3542 111.911 77.8928C112.621 75.2196 115.162 73.3449 117.894 73.7807L125.274 74.9585Z" fill="#D6E5FF"/>
                      </svg>
                    </div>

                    {/* Legend */}
                    <div style={{ display: 'grid', gridTemplateColumns: '12px 1fr auto auto', columnGap: 12, rowGap: 2, alignItems: 'center' }}>
                      {[
                        { color: '#FFE0F3', label: '#8 Brand',       pct: '4.2%', delta: null,    bold: false },
                        { color: '#FFE2CF', label: '#9 Brand',       pct: '3.8%', delta: null,    bold: false },
                        { color: '#3175FF', label: '#10 Zesty paws', pct: '3.4%', delta: '↑0.3x', bold: true },
                      ].map((row) => (
                        <React.Fragment key={row.label}>
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ display: 'block' }}>
                            <circle cx="6" cy="6" r="6" fill={row.color}/>
                          </svg>
                          <span style={{ padding: '6px 0', fontSize: 14, fontWeight: row.bold ? 700 : 400, color: '#404040', whiteSpace: 'nowrap' }}>
                            {row.label}
                          </span>
                          <span style={{ padding: '6px 0', fontSize: 14, fontWeight: row.bold ? 700 : 400, color: '#0A0A0A', whiteSpace: 'nowrap', textAlign: 'right' }}>
                            {row.pct}
                          </span>
                          <span style={{ padding: '6px 0', fontSize: 14, fontWeight: 700, color: '#2A8703', whiteSpace: 'nowrap' }}>
                            {row.delta ?? ''}
                          </span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* All media plans */}
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: '#2E2F32', margin: '0 0 20px' }}>All media plans</h2>

              {/* Card */}
              <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E3E4E5', borderRadius: 12, overflow: 'hidden' }}>
                {/* Tabs */}
                <div style={{ display: 'flex', borderBottom: '1px solid #E8EAED', padding: '0 20px' }}>
                  {TABS.map((tab, i) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(i)}
                      style={{
                        background: 'none', border: 'none', borderBottom: activeTab === i ? '2px solid #0053E2' : '2px solid transparent',
                        padding: '14px 16px', fontSize: 14, fontWeight: activeTab === i ? 600 : 400,
                        color: activeTab === i ? '#0053E2' : '#74767C',
                        cursor: 'pointer', fontFamily: 'inherit', marginBottom: -1,
                      }}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* Search + filters */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '14px 20px', borderBottom: '1px solid #E8EAED' }}>
                  {/* Search */}
                  <div style={{
                    flex: 1, display: 'flex', alignItems: 'center', gap: 8,
                    border: '1px solid #C0C3C7', borderRadius: 999, padding: '7px 14px',
                  }}>
                    <Icon name="Search" style={{ fontSize: 14, color: '#74767C' }} />
                    <span style={{ fontSize: 14, color: '#C0C3C7' }}>Search</span>
                  </div>
                  {/* Filter pills */}
                  {['All statuses', 'All funnel types', 'All channels', 'All filters'].map(f => (
                    <button key={f} style={{
                      background: 'none', border: '1px solid #C0C3C7', borderRadius: 999,
                      padding: '6px 12px', fontSize: 14, color: '#2E2F32',
                      cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 4,
                    }}>
                      {f} <Icon name="CaretDown" style={{ fontSize: 10, color: '#74767C' }} />
                    </button>
                  ))}
                  <button style={{ background: 'none', border: '1px solid #C0C3C7', borderRadius: 8, width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                    <Icon name="CloudDownload" size="small" style={{ color: '#74767C' }} />
                  </button>
                  <button style={{ background: 'none', border: '1px solid #C0C3C7', borderRadius: 8, width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                    <Icon name="Grid" size="small" style={{ color: '#74767C' }} />
                  </button>
                </div>

                {/* Table */}
                <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14, minWidth: 1400 }}>
                  <thead>
                    <tr style={{ backgroundColor: '#FAFAFA' }}>
                      {['Name', 'Status', 'Target timeline', 'Funnel', 'Ad spend', 'Project sales', 'Channels', 'Strategy overview', 'Action'].map((h, i) => (
                        <th key={h} style={{
                          padding: i === 0 ? '10px 16px 10px 20px' : '10px 16px',
                          textAlign: 'left', fontSize: 14, fontWeight: 700,
                          color: '#2E2F32', borderBottom: '1px solid #E8EAED', whiteSpace: 'nowrap',
                          ...(i === 8 ? {
                            position: 'sticky' as const, right: 0,
                            backgroundColor: '#FAFAFA',
                            boxShadow: 'inset 1px 0 0 #E3E4E5, -3px 0 8px rgba(0,0,0,0.10)',
                          } : {}),
                        }}>
                          {h === 'Channels' ? (
                            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                              Channels <Icon name="InfoCircle" style={{ fontSize: 12, color: '#74767C' }} />
                            </span>
                          ) : h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {PLANS.map((plan, i) => (
                      <tr key={plan.name} style={{ borderBottom: i < PLANS.length - 1 ? '1px solid #E8EAED' : 'none' }}>
                        <td style={{ padding: '14px 16px 14px 20px', color: '#2E2F32', whiteSpace: 'nowrap', minWidth: 200 }}>{plan.name}</td>
                        <td style={{ padding: '14px 16px' }}>
                          <span style={{
                            fontSize: 10, fontWeight: 400, color: '#2A8703',
                            backgroundColor: '#EAF3E6', borderRadius: 4, padding: '6px 8px', whiteSpace: 'nowrap',
                          }}>{plan.status}</span>
                        </td>
                        <td style={{ padding: '14px 16px', color: '#4A4B4F', whiteSpace: 'nowrap' }}>{plan.timeline}</td>
                        <td style={{ padding: '14px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                            <FunnelIcon rowIndex={i} />
                            <span style={{ color: '#4A4B4F' }}>{plan.funnel}</span>
                          </div>
                        </td>
                        <td style={{ padding: '14px 16px', color: '#4A4B4F' }}>{plan.adSpend}</td>
                        <td style={{ padding: '14px 16px', color: '#4A4B4F' }}>{plan.projSales}</td>
                        <td style={{ padding: '14px 16px' }}>
                          <MiniPie segments={plan.channels} />
                        </td>
                        <td style={{ padding: '14px 16px', color: '#74767C', fontSize: 13, minWidth: 380 }}>
                          {plan.strategy}
                        </td>
                        <td style={{ padding: '14px 16px', position: 'sticky', right: 0, backgroundColor: '#FFFFFF', boxShadow: 'inset 1px 0 0 #E3E4E5, -3px 0 8px rgba(0,0,0,0.10)' }}>
                          <IconButton a11yLabel="More actions" variant="round" UNSAFE_style={{ color: '#74767C' }}>
                            <Icon name="MoreAlt" size="small" />
                          </IconButton>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
