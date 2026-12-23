import * as React from 'react';
import { Button } from '../../components/ld/Button';
import { Icon } from '../../components/ld/Icons';
import { IconButton } from '../../components/ld/IconButton';

const EASE = 'cubic-bezier(0.165, 0.84, 0.44, 1)';

export interface BudgetChannel { name: string; color: string; pct: number; defaultVal: number; }

const DEFAULT_CHANNELS: BudgetChannel[] = [
  { name: 'Sponsored Search', color: '#993EF4', pct: 54, defaultVal: 1485 },
  { name: 'Onsite Display',   color: '#0053E2', pct: 28, defaultVal:  770 },
  { name: 'Offsite Display',  color: '#4DBDF5', pct: 18, defaultVal:  495 },
];

const NTB_WEIGHTS: Record<string, number> = {
  'Sponsored Search': 5,
  'Sponsored': 5,
  'Onsite Display': 15,
  'Offsite Display': 35,
};

const CHANNEL_ROAS: Record<string, number> = {
  'Sponsored Search': 3.5,
  'Sponsored': 3.2,
  'Onsite Display': 2.0,
  'Offsite Display': 1.2,
};

const DURATION_OPTIONS = [
  { value: '30', label: '30 days' },
  { value: '60', label: '60 days' },
  { value: '90', label: '90 days' },
];

const DRIVER_OPTIONS = [
  { value: 'total_sales',       label: 'Total sales' },
  { value: 'incremental_sales', label: 'Incremental sales' },
  { value: 'roas',              label: 'RoAS' },
  { value: 'channel_mix',       label: 'Channel mix' },
];

const SLIDER_MAX = 50000;

function fmtDollar(v: number): string {
  if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(1)}M`;
  if (v >= 1_000)     return `$${(v / 1_000).toFixed(2).replace(/\.?0+$/, '')}K`;
  return `$${v.toLocaleString()}`;
}

function sliderBg(pct: number, color: string) {
  return `linear-gradient(to right, ${color} ${pct}%, #E3E4E5 ${pct}%)`;
}

interface Props { isOpen: boolean; onClose: () => void; channels?: BudgetChannel[]; }

export default function BudgetCalculatorPanel(props: Props) {
  const isOpen = props.isOpen;
  const onClose = props.onClose;
  const providedChannels = props.channels;
  const hasCustomChannels = Boolean(providedChannels) && providedChannels!.length > 0;
  const baseChannels = hasCustomChannels ? providedChannels! : DEFAULT_CHANNELS;

  const [duration,     setDuration]     = React.useState('60');
  const [driver,       setDriver]       = React.useState('total_sales');
  const [sliderVal,    setSliderVal]    = React.useState(5500);
  const [channelVals,  setChannelVals]  = React.useState<Record<string, number>>(
    () => Object.fromEntries(baseChannels.map(c => [c.name, c.defaultVal]))
  );
  const [mounted,  setMounted]  = React.useState(false);
  const [visible,  setVisible]  = React.useState(false);
  const [hovered,  setHovered]  = React.useState<number | null>(null);

  React.useEffect(() => {
    if (isOpen) {
      setMounted(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
    } else {
      setVisible(false);
      const t = setTimeout(() => setMounted(false), 300);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  function handleReset() {
    setSliderVal(driver === 'roas' ? 3.5 : 5500);
    setChannelVals(Object.fromEntries(baseChannels.map(c => [c.name, c.defaultVal])));
  }

  function handleDriverChange(val: string) {
    setDriver(val);
    if (val === 'roas') setSliderVal(3.5);
    else if (val !== 'channel_mix') setSliderVal(5500);
  }

  function setChannelVal(name: string, val: number) {
    setChannelVals(prev => ({ ...prev, [name]: val }));
  }

  const isChannelMix = driver === 'channel_mix';

  // ── Derived metrics ─────────────────────────────────────────────────────────
  let monthlyBudget: number;
  let incrementalSales: number;

  // Default blended RoAS at the default channel mix
  const roasFor = (name: string) => CHANNEL_ROAS[name] ?? 2;
  const DEFAULT_ROAS = baseChannels.reduce((acc, ch) => acc + (ch.pct / 100) * roasFor(ch.name), 0);

  let blendedRoaS: string;

  if (isChannelMix) {
    monthlyBudget = Object.values(channelVals).reduce((a, b) => a + b, 0);
    // Weighted RoAS from actual channel allocations
    const weightedRoas = monthlyBudget > 0
      ? Object.entries(channelVals).reduce((acc, [name, val]) => acc + val * roasFor(name), 0) / monthlyBudget
      : DEFAULT_ROAS;
    incrementalSales = Math.round(monthlyBudget * weightedRoas);
    blendedRoaS = monthlyBudget > 0 ? weightedRoas.toFixed(1) : '—';
  } else if (driver === 'roas') {
    // At default 3.5×, budget = $2,750; scales inversely with RoAS
    monthlyBudget    = Math.max(25, Math.round(9625 / sliderVal));
    incrementalSales = Math.round(monthlyBudget * sliderVal);
    blendedRoaS      = `${sliderVal.toFixed(1)}`;
  } else {
    // total_sales / incremental_sales: budget efficiency diminishes at higher spend
    // At default $5,500 total sales → $2,750 budget → 2.0× gross, but blended = DEFAULT_ROAS
    monthlyBudget    = Math.max(200, Math.round(sliderVal * 0.5));
    incrementalSales = sliderVal;
    // RoAS scales with budget: higher spend = diminishing returns
    const efficiencyFactor = Math.pow(2750 / Math.max(200, monthlyBudget), 0.28);
    const liveRoas = DEFAULT_ROAS * efficiencyFactor;
    blendedRoaS = liveRoas.toFixed(1);
  }

  // Effective channel mix percentages (live in channel_mix mode, defaults otherwise)
  const totalChBudget = isChannelMix ? monthlyBudget : 1;
  const effPcts = baseChannels.map(ch => isChannelMix && totalChBudget > 0
    ? (channelVals[ch.name] ?? 0) / totalChBudget * 100
    : ch.pct);

  // NTB scales with each channel's share and its typical new-to-brand rate,
  // relative to the default $2,750 budget baseline.
  const channelNtbRate = baseChannels.reduce((acc, ch, i) => acc + (effPcts[i] / 100) * (NTB_WEIGHTS[ch.name] ?? 20), 0);
  const ntbPct = Math.min(45, Math.max(5, Math.round(channelNtbRate * (monthlyBudget / 2750))));

  // Channel rows: for channel_mix use live vals; otherwise derive from budget
  const channels = baseChannels.map((ch) => ({
    ...ch,
    amount: isChannelMix
      ? fmtDollar(channelVals[ch.name] ?? 0)
      : fmtDollar(Math.round(ch.pct / 100 * monthlyBudget)),
    livePct: isChannelMix && monthlyBudget > 0
      ? Math.round((channelVals[ch.name] ?? 0) / monthlyBudget * 100)
      : ch.pct,
  }));

  const kpis = [
    { label: 'Incremental sales',      value: fmtDollar(incrementalSales), info: true  },
    { label: 'Blended RoAS',           value: `${blendedRoaS}×`,          info: true  },
    { label: 'New-to-brand customers', value: `${ntbPct}%`,               info: false },
    { label: 'Monthly budget',         value: fmtDollar(monthlyBudget),   info: false, editable: true },
  ];

  // Chart
  const durationDays = Number(duration);
  const numPts    = durationDays <= 30 ? 4 : durationDays <= 60 ? 5 : 7;
  const allMonths = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'];
  const chartMonths = allMonths.slice(0, numPts);
  const orgBase   = 1800;
  const incrEnd   = Math.max(0, incrementalSales) * 0.8;
  const organic   = Array.from({ length: numPts }, (_, i) => orgBase + i * 200);
  const incr      = Array.from({ length: numPts }, (_, i) => (i / (numPts - 1)) * incrEnd);
  const total     = organic.map((v, i) => v + incr[i]);
  const chartMax  = Math.max(...total) * 1.15;

  const selectStyle: React.CSSProperties = {
    width: '100%', padding: '10px 16px',
    border: '1px solid #E3E4E5', borderRadius: 999,
    fontSize: 14, color: '#2E2F32', backgroundColor: '#FFFFFF',
    appearance: 'none',
    backgroundImage: `url("data:image/svg+xml,%3Csvg width='16' height='16' viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M4 6L8 10L12 6' stroke='%2374767C' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
    backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center',
    cursor: 'pointer', fontFamily: 'inherit', outline: 'none',
  };

  // Single-slider formatting
  const sliderMin  = 0;
  const sliderMaxV = driver === 'roas' ? 8 : SLIDER_MAX;
  const sliderPct  = sliderMaxV > 0 ? ((sliderVal - sliderMin) / (sliderMaxV - sliderMin)) * 100 : 0;
  const minFmt = driver === 'roas' ? '1×' : '$0';
  const maxFmt = driver === 'roas' ? '8×' : fmtDollar(sliderMaxV);
  const midFmt = driver === 'roas' ? `${((sliderMin + sliderMaxV) / 2).toFixed(1)}×` : fmtDollar(sliderMaxV / 2);
  const sliderLabel = driver === 'roas' ? 'Target RoAS' : driver === 'incremental_sales' ? 'Incremental sales goal' : 'Total sales';

  if (!mounted) return null;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes bcp-thumb-pulse {
          0%   { box-shadow: 0 1px 4px rgba(0,0,0,0.2), 0 0 0 0px var(--bcp-thumb-color,#0053E2); }
          50%  { box-shadow: 0 1px 4px rgba(0,0,0,0.2), 0 0 0 7px rgba(0,83,226,0); }
          100% { box-shadow: 0 1px 4px rgba(0,0,0,0.2), 0 0 0 0px rgba(0,83,226,0); }
        }
        .bcp-slider { -webkit-appearance:none; appearance:none; width:100%; height:6px; border-radius:3px; cursor:pointer; outline:none; }
        .bcp-slider::-webkit-slider-thumb { -webkit-appearance:none; width:22px; height:22px; border-radius:50%; background:var(--bcp-thumb-color,#0053E2); border:2px solid #fff; box-shadow:0 1px 4px rgba(0,0,0,0.2); cursor:pointer; transition: transform 0.1s; }
        .bcp-slider::-moz-range-thumb { width:22px; height:22px; border-radius:50%; background:var(--bcp-thumb-color,#0053E2); border:2px solid #fff; box-shadow:0 1px 4px rgba(0,0,0,0.2); cursor:pointer; transition: transform 0.1s; }
        .bcp-slider:active::-webkit-slider-thumb { animation: bcp-thumb-pulse 0.5s ease-out; transform: scale(1.15); }
        .bcp-slider:active::-moz-range-thumb { animation: bcp-thumb-pulse 0.5s ease-out; transform: scale(1.15); }
      ` }} />

      {/* Backdrop */}
      <div onClick={onClose} style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        backgroundColor: 'rgba(0,0,0,0.35)',
        opacity: visible ? 1 : 0,
        transition: `opacity ${visible ? '0.4s' : '0.3s'} ${EASE}`,
      }} />

      {/* Side drawer */}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0, zIndex: 1001,
        width: 'min(1024px, 95vw)',
        backgroundColor: '#FFFFFF',
        display: 'flex', flexDirection: 'column',
        boxShadow: '-4px 0 24px rgba(0,0,0,0.12)',
        transform: visible ? 'translateX(0)' : 'translateX(100%)',
        transition: `transform ${visible ? '0.4s' : '0.3s'} ${EASE}`,
      }}>

        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 24px', height: 56, flexShrink: 0,
          borderBottom: '1px solid #E3E4E5',
        }}>
          <span style={{ fontSize: 18, fontWeight: 700, color: '#2E2F32' }}>Sales forecast and channel mix</span>
          <IconButton a11yLabel="Close" variant="round" onClick={onClose}>
            <Icon name="Close" style={{ fontSize: 20 }} />
          </IconButton>
        </div>

        {/* Body */}
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden', minHeight: 0 }}>

          {/* Left controls */}
          <div style={{
            width: 380, flexShrink: 0,
            backgroundColor: '#F8F9FA',
            borderRight: '1px solid #E3E4E5',
            padding: 24, overflowY: 'auto',
            display: 'flex', flexDirection: 'column', gap: 24,
          }}>
            {/* Forecast duration */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <label style={{ fontSize: 14, fontWeight: 700, color: '#2E2F32' }}>Forecast duration</label>
              <select value={duration} onChange={e => setDuration(e.target.value)} style={selectStyle}>
                {DURATION_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>

            {/* Metric driver */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <label style={{ fontSize: 14, fontWeight: 700, color: '#2E2F32' }}>Metric driver</label>
              <select value={driver} onChange={e => handleDriverChange(e.target.value)} style={selectStyle}>
                {DRIVER_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>

            {/* Sliders */}
            {isChannelMix ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {baseChannels.map(ch => {
                  const val = channelVals[ch.name] ?? ch.defaultVal;
                  const pct = (val / SLIDER_MAX) * 100;
                  return (
                    <div key={ch.name} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <label style={{ fontSize: 14, fontWeight: 700, color: '#2E2F32' }}>{ch.name}</label>
                        <span style={{ fontSize: 14, fontWeight: 700, color: '#2E2F32' }}>{fmtDollar(val)}</span>
                      </div>
                      <input
                        type="range"
                        className="bcp-slider"
                        min={0} max={SLIDER_MAX} step={100}
                        value={val}
                        onChange={e => setChannelVal(ch.name, Number(e.target.value))}
                        style={{
                          background: sliderBg(pct, ch.color),
                          ['--bcp-thumb-color' as string]: ch.color,
                        }}
                      />
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: 12, color: '#74767C' }}>$0</span>
                        <span style={{ fontSize: 12, color: '#74767C' }}>$2,500</span>
                        <span style={{ fontSize: 12, color: '#74767C' }}>$5,000</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* Single slider for other drivers */
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <label style={{ fontSize: 14, fontWeight: 700, color: '#2E2F32' }}>{sliderLabel}</label>
                <input
                  type="range"
                  className="bcp-slider"
                  min={sliderMin} max={sliderMaxV} step={driver === 'roas' ? 0.1 : 100}
                  value={sliderVal}
                  onChange={e => setSliderVal(Number(e.target.value))}
                  style={{ background: sliderBg(sliderPct, '#0053E2') }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 13, color: '#74767C' }}>{minFmt}</span>
                  <span style={{ fontSize: 13, color: '#74767C' }}>{midFmt}</span>
                  <span style={{ fontSize: 13, color: '#74767C' }}>{maxFmt}</span>
                </div>
                <p style={{ fontSize: 13, color: '#74767C', lineHeight: 1.5, margin: 0 }}>
                  Increasing or lowering your sales goal may negatively impact your RoAS and click-through rate.
                </p>
              </div>
            )}

            {/* Reset button */}
            <Button variant="secondary" size="small" onClick={handleReset}>
              Reset to recommended
            </Button>
          </div>

          {/* Right results */}
          <div style={{
            flex: 1, minWidth: 0, overflowY: 'auto',
            padding: 24, display: 'flex', flexDirection: 'column', gap: 16,
            backgroundColor: '#FFFFFF',
          }}>

            {/* 2×2 KPI grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {kpis.map(kpi => (
                <div key={kpi.label} style={{
                  border: '1px solid #E3E4E5', borderRadius: 16,
                  padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 6,
                  backgroundColor: '#FFFFFF',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: 13, color: '#74767C' }}>{kpi.label}</span>
                    {kpi.info && <Icon name="InfoCircle" style={{ fontSize: 13, color: '#C0C1C5' }} />}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 26, fontWeight: 700, color: '#2E2F32', lineHeight: 1, transition: 'all 0.2s' }}>{kpi.value}</span>
                    {kpi.editable && <Icon name="Pencil" style={{ fontSize: 14, color: '#74767C', cursor: 'pointer' }} />}
                  </div>
                </div>
              ))}
            </div>

            {/* Channel mix */}
            <div style={{
              border: '1px solid #E3E4E5', borderRadius: 16, padding: '20px 24px',
            }}>
              <span style={{ fontSize: 20, fontWeight: 700, color: '#2E2F32', display: 'block', marginBottom: 16 }}>Channel mix</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                <DonutChart key={String(isOpen)} channels={channels} hovered={hovered} onHover={setHovered} />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {channels.map((ch, i) => (
                    <div
                      key={ch.name}
                      style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'default', opacity: hovered !== null && hovered !== i ? 0.4 : 1, transition: 'opacity 0.15s' }}
                      onMouseEnter={() => setHovered(i)}
                      onMouseLeave={() => setHovered(null)}
                    >
                      <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: ch.color, flexShrink: 0 }} />
                      <span style={{ fontSize: 14, fontWeight: 700, color: '#2E2F32', minWidth: 32 }}>{ch.livePct}%</span>
                      <span style={{ fontSize: 14, color: '#74767C', minWidth: 40 }}>{ch.amount}</span>
                      <span style={{ fontSize: 14, color: '#2E2F32' }}>{ch.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sales forecast chart — padL=52 in SalesForecastChart; title & legend offset to align */}
            <div style={{
              border: '1px solid #E3E4E5', borderRadius: 16, padding: '20px 24px',
            }}>
              <span style={{ fontSize: 20, fontWeight: 700, color: '#2E2F32', display: 'block', marginBottom: 16 }}>Sales forecast</span>
              <SalesForecastChart organic={organic} incr={incr} total={total} months={chartMonths} maxVal={chartMax} />
              <div style={{ display: 'flex', gap: 16, marginTop: 12, flexWrap: 'wrap' }}>
                {([
                  { label: 'Organic sales',     color: '#C0C1C5', gradient: false },
                  { label: 'Incremental sales', color: '#4DBDF5', gradient: false },
                  { label: 'Total sales',       color: '',        gradient: true  },
                ] as { label: string; color: string; gradient: boolean }[]).map(l => (
                  <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <svg width="16" height="10" viewBox="0 0 16 10" style={{ flexShrink: 0 }}>
                      {l.gradient ? (
                        <>
                          <defs>
                            <linearGradient id="leg-total" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%"   stopColor="#993EF4" />
                              <stop offset="50%"  stopColor="#3F7FCF" />
                              <stop offset="100%" stopColor="#00AD9F" />
                            </linearGradient>
                          </defs>
                          <circle cx="8" cy="5" r="4.5" fill="url(#leg-total)" />
                        </>
                      ) : (
                        <circle cx="8" cy="5" r="4.5" fill={l.color} />
                      )}
                    </svg>
                    <span style={{ fontSize: 13, color: '#74767C', whiteSpace: 'nowrap' }}>{l.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          display: 'flex', justifyContent: 'flex-end', gap: 12,
          padding: '16px 24px', flexShrink: 0,
          borderTop: '1px solid #E3E4E5', backgroundColor: '#FFFFFF',
        }}>
          <Button variant="secondary" size="medium" UNSAFE_style={{ borderRadius: 999 }} onClick={onClose}>Cancel</Button>
          <Button variant="primary"   size="medium" UNSAFE_style={{ borderRadius: 999 }} onClick={onClose}>Save changes</Button>
        </div>
      </div>
    </>
  );
}

// ── DonutChart ──────────────────────────────────────────────────────────────
function DonutChart({ channels, hovered, onHover }: {
  channels: { name: string; color: string; livePct: number }[];
  hovered: number | null;
  onHover: (i: number | null) => void;
}) {
  const size = 140, cx = 70, cy = 70, r = 50, sw = 22;
  const circ = 2 * Math.PI * r;
  const C = circ.toFixed(2);

  // Drive reveal animation via React state so CSS transition handles
  // both the initial mount reveal AND live slider updates without SMIL conflicts.
  const [revealed, setRevealed] = React.useState(false);
  const [settled, setSettled] = React.useState(false);
  React.useEffect(() => {
    const t1 = setTimeout(() => setRevealed(true), 30);
    // After the 1.1s reveal, switch to instant updates for live slider interaction
    const t2 = setTimeout(() => setSettled(true), 1200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []); // only on mount

  // Normalise so slices always sum to 100%
  const total = channels.reduce((s, c) => s + c.livePct, 0) || 100;
  let cum = 0;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ flexShrink: 0 }}>
      {channels.map((ch, i) => {
        const pct  = ch.livePct / total;
        const dash = circ * pct;
        const off  = circ * (1 - cum);
        cum += pct;
        const finalDash = `${Math.max(0, dash - 2).toFixed(2)} ${(circ - dash + 2).toFixed(2)}`;
        const activeDash = revealed ? finalDash : `0 ${C}`;
        return (
          <circle key={ch.name} cx={cx} cy={cy} r={r} fill="none"
            stroke={ch.color}
            strokeWidth={hovered === i ? sw + 4 : sw}
            strokeDasharray={activeDash}
            strokeDashoffset={off}
            style={{
              transform: 'rotate(-90deg)',
              transformOrigin: `${cx}px ${cy}px`,
              transition: settled
                ? 'stroke-dasharray 0.05s linear, stroke-width 0.15s'
                : revealed
                  ? 'stroke-dasharray 1.1s cubic-bezier(0.4,0,0.2,1), stroke-width 0.15s'
                  : 'stroke-width 0.15s',
              cursor: 'pointer',
            }}
            onMouseEnter={() => onHover(i)}
            onMouseLeave={() => onHover(null)}
          />
        );
      })}
      <circle cx={cx} cy={cy} r={r - sw / 2 - 2} fill="white" />
    </svg>
  );
}

// ── SalesForecastChart ───────────────────────────────────────────────────────
function SalesForecastChart({ organic, incr, total, months, maxVal }: {
  organic: number[]; incr: number[]; total: number[]; months: string[]; maxVal: number;
}) {
  const [hoverSvgX, setHoverSvgX] = React.useState<number | null>(null);
  // Reveal once on mount; never re-triggers on prop updates so sliders stay smooth
  const [revealW, setRevealW] = React.useState(0);

  const W = 520, H = 160, padL = 52, padB = 28, padT = 8;
  const iW = W - padL - 16, iH = H - padB - padT;
  const n = organic.length;
  const toX = (i: number) => padL + (i / (n - 1)) * iW;
  const toY = (v: number) => padT + iH - (Math.max(0, v) / Math.max(1, maxVal)) * iH;

  React.useEffect(() => {
    const t = setTimeout(() => setRevealW(iW + 16), 30);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // only on mount

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const svgX = ((e.clientX - rect.left) / rect.width) * W;
    setHoverSvgX(Math.max(padL, Math.min(padL + iW, svgX)));
  };

  const interpByX = (vals: number[], svgX: number): number => {
    const frac = ((svgX - padL) / iW) * (n - 1);
    const i0 = Math.max(0, Math.floor(frac));
    const i1 = Math.min(n - 1, i0 + 1);
    const t = frac - i0;
    return vals[i0] + t * (vals[i1] - vals[i0]);
  };

  const fmtK = (v: number) =>
    v >= 1000 ? `$${(v / 1000).toFixed(1)}K` : `$${Math.round(v)}`;

  // Tiny deterministic noise — very subtle, irregular micro-jitter
  const jitter = (seed: number, i: number) => {
    const noise = [0, 0.004, -0.003, 0.005, -0.002, 0.003, -0.004, 0.002, -0.003, 0.002];
    return noise[(seed + i) % noise.length] * maxVal;
  };

  // Add micro-noise to values (skip first and last so chart doesn't clip)
  const wavy = (vals: number[], seed: number) =>
    vals.map((v, i) => (i === 0 || i === vals.length - 1) ? v : v + jitter(seed, i));

  // Catmull-Rom smooth curve through points
  const catmull = (pts: [number, number][], t = 0.3): string => {
    if (pts.length < 2) return '';
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];
      const cp1x = p1[0] + (p2[0] - p0[0]) * t;
      const cp1y = p1[1] + (p2[1] - p0[1]) * t;
      const cp2x = p2[0] - (p3[0] - p1[0]) * t;
      const cp2y = p2[1] - (p3[1] - p1[1]) * t;
      d += ` C${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2[0]},${p2[1]}`;
    }
    return d;
  };

  const toPts = (vals: number[]): [number, number][] =>
    vals.map((v, i) => [toX(i), toY(v)]);

  const wavyOrg   = wavy(organic, 0);
  const wavyTotal = wavy(total, 3);

  const orgPts   = toPts(wavyOrg);
  const totalPts = toPts(wavyTotal);

  const orgLine   = catmull(orgPts);
  const totalLine = catmull(totalPts);

  const orgArea = `${orgLine} L${toX(n - 1)},${padT + iH} L${padL},${padT + iH} Z`;
  const incrArea = `${totalLine} ${[...orgPts].reverse().map(([x, y]) => `L${x},${y}`).join(' ')} Z`;

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map(t => maxVal * t);

  const hoverTotVal  = hoverSvgX !== null ? interpByX(total,   hoverSvgX) : null;
  const hoverOrgVal  = hoverSvgX !== null ? interpByX(organic, hoverSvgX) : null;
  const hoverIncVal  = hoverTotVal !== null && hoverOrgVal !== null ? hoverTotVal - hoverOrgVal : null;
  const hoverTotY    = hoverTotVal !== null ? toY(hoverTotVal) : null;
  const hoverOrgY    = hoverOrgVal !== null ? toY(hoverOrgVal) : null;
  const TIP_W = 100, TIP_H = 60;
  const hoverPct     = hoverSvgX !== null ? (hoverSvgX - padL) / iW : 0;
  const tipRectX     = hoverSvgX !== null
    ? (hoverPct > 0.65 ? hoverSvgX - TIP_W - 10 : hoverSvgX + 10)
    : 0;

  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`}
      style={{ overflow: 'visible', transition: 'all 0.3s', cursor: 'crosshair' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoverSvgX(null)}>
      <defs>
        <linearGradient id="bcp-total" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#993EF4" />
          <stop offset="50%"  stopColor="#3F7FCF" />
          <stop offset="100%" stopColor="#00AD9F" />
        </linearGradient>
        <clipPath id="bcp-reveal">
          <rect x={padL} y={0} height={H}
            style={{ width: revealW, transition: 'width 1.4s cubic-bezier(0.4,0,0.2,1)' }} />
        </clipPath>
        <filter id="bcp-tip-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#00000018" />
        </filter>
      </defs>
      {yTicks.map((v, i) => {
        const y = toY(v);
        const label = v === 0 ? '0' : `$${Math.round(v / 1000)}K`;
        return (
          <g key={i}>
            <line x1={padL} y1={y} x2={padL + iW} y2={y} stroke="#E3E4E5" strokeWidth={1} />
            <text x={padL - 6} y={y + 4} textAnchor="end" fontSize={11} fill="#74767C">{label}</text>
          </g>
        );
      })}
      {/* Chart paths — revealed left-to-right via clipPath animation */}
      <g clipPath="url(#bcp-reveal)">
        <path d={orgArea}   fill="#C0C1C5" opacity={0.3} />
        <path d={incrArea}  fill="#4DBDF5" opacity={0.4} />
        <path d={orgLine}   fill="none" stroke="#C0C1C5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        <path d={totalLine} fill="none" stroke="url(#bcp-total)" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {months.map((m, i) => (
        <text key={m} x={toX(i)} y={H - 4}
          textAnchor={i === 0 ? 'start' : i === months.length - 1 ? 'end' : 'middle'}
          fontSize={11} fill="#74767C">{m}</text>
      ))}

      {/* Hover crosshair + tooltip */}
      {hoverSvgX !== null && hoverTotVal !== null && hoverOrgVal !== null && hoverIncVal !== null && (
        <g>
          {/* Vertical crosshair */}
          <line x1={hoverSvgX} y1={padT} x2={hoverSvgX} y2={padT + iH}
            stroke="#74767C" strokeWidth={1} strokeDasharray="4 3" strokeOpacity={0.6} />
          {/* Dot on organic */}
          <circle cx={hoverSvgX} cy={hoverOrgY!} r={4} fill="#C0C1C5" stroke="white" strokeWidth={2} />
          {/* Dot on total */}
          <circle cx={hoverSvgX} cy={hoverTotY!} r={4.5} fill="url(#bcp-total)" stroke="white" strokeWidth={2} />
          {/* Tooltip box */}
          <rect x={tipRectX} y={padT + 4} width={TIP_W} height={TIP_H} rx={7}
            fill="white" stroke="#E3E4E5" strokeWidth={1} filter="url(#bcp-tip-shadow)" />
          {/* Total sales */}
          <text x={tipRectX + 10} y={padT + 20} fontSize={10} fill="#74767C"
            fontFamily="Everyday Sans UI, sans-serif">Total sales</text>
          <text x={tipRectX + 10} y={padT + 34} fontSize={13} fontWeight="700" fill="#2E2F32"
            fontFamily="Everyday Sans UI, sans-serif">{fmtK(hoverTotVal)}</text>
          {/* Divider */}
          <line x1={tipRectX + 10} y1={padT + 41} x2={tipRectX + TIP_W - 10} y2={padT + 41}
            stroke="#E3E4E5" strokeWidth={0.8} />
          {/* Incremental */}
          <text x={tipRectX + 10} y={padT + 52} fontSize={10} fill="#74767C"
            fontFamily="Everyday Sans UI, sans-serif">Incremental</text>
          <text x={tipRectX + TIP_W - 10} y={padT + 52} fontSize={11} fontWeight="700" fill="#4DBDF5"
            textAnchor="end" fontFamily="Everyday Sans UI, sans-serif">{fmtK(hoverIncVal)}</text>
          {/* Transparent hit area */}
          <rect x={padL} y={padT} width={iW} height={iH} fill="transparent" />
        </g>
      )}
    </svg>
  );
}
