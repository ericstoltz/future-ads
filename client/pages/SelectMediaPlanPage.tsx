import * as React from 'react';
import { useAnimatedNavigate as useNavigate } from '../utils/PageTransition';
import { Button } from '../components/ld/Button';
import { IconButton } from '../components/ld/IconButton';
import { Icon } from '../components/ld/Icons';
import { Tag } from '../components/ld/Tag';
import StrategyDetailsModal from './StrategyDetailsModal';

// ─── Small inline icon (not part of the standard icon font) ─────────────────
function DonutChartIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <path d="M8 1.00098C11.866 1.00098 15 4.13498 15 8.00098C15 11.867 11.866 15.001 8 15.001C4.13401 15.001 1 11.867 1 8.00098C1 4.13498 4.13401 1.00098 8 1.00098ZM10.4522 11.1614C9.775 11.6876 8.92409 12.001 8 12.001C7.62186 12.001 7.25597 11.9485 6.90923 11.8504L6.12338 13.7017C6.71375 13.8959 7.34461 14.001 8 14.001C9.47705 14.001 10.8294 13.4673 11.8748 12.5822L10.4522 11.1614ZM13.4296 5.44426L11.6879 6.44928C11.8889 6.92642 12 7.45072 12 8.00098C12 8.92507 11.6866 9.77597 11.1604 10.4532L12.5812 11.8758C13.4663 10.8304 14 9.47802 14 8.00098C14 7.08654 13.7954 6.21987 13.4296 5.44426ZM8 5.00098C6.34315 5.00098 5 6.34412 5 8.00098C5 9.65783 6.34315 11.001 8 11.001C9.65685 11.001 11 9.65783 11 8.00098C11 6.34412 9.65685 5.00098 8 5.00098ZM11.4234 3.0728L10.4178 4.81412C10.7075 5.03426 10.9663 5.29301 11.1865 5.58269L12.9289 4.57861C12.5206 3.99171 12.0102 3.4812 11.4234 3.0728ZM8.5009 2.02159L8.50076 4.03202C8.86919 4.07803 9.22205 4.17415 9.55232 4.31335L10.5565 2.57132C9.92404 2.273 9.23101 2.08193 8.5009 2.02159Z" fill="#2E2F32"/>
    </svg>
  );
}

// ─── Audience chip ───────────────────────────────────────────────────────────
function AudienceChip({ count, label }: { count: string; label: string }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      backgroundColor: '#EFEBF2', borderRadius: 999,
      padding: '4px 10px', fontSize: 12, color: '#63327E',
    }}>
      <Icon name="Users" size="small" style={{ color: '#63327E', fontSize: 12 }} />
      <span><strong>{count}</strong> {label}</span>
    </div>
  );
}

// ─── Channel dot ─────────────────────────────────────────────────────────────
function ChannelDot({ color, pct, label }: { color: string; pct: string; label: string }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      fontSize: 12, color: '#2E2F32',
      backgroundColor: '#FFFFFF',
      border: '1px solid #E3E4E5',
      borderRadius: 999,
      padding: '3px 9px',
    }}>
      <div style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: color, flexShrink: 0 }} />
      <strong>{pct}</strong>&nbsp;{label}
    </div>
  );
}

// ─── Funnel chart (Figma "Funnel small" graphic) ─────────────────────────────
function FunnelChart({ upper, mid, lower }: { upper: number; mid: number; lower: number }) {
  const uid = React.useId().replace(/:/g, '');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2, width: '100%' }}>
      <div style={{ display: 'flex', width: '100%' }}>
        <div style={{ flex: 1, textAlign: 'left', fontSize: 9, color: '#74767C', letterSpacing: 0.3 }}>UPPER FUNNEL</div>
        <div style={{ flex: 1, textAlign: 'center', fontSize: 9, color: '#74767C', letterSpacing: 0.3 }}>MID FUNNEL</div>
        <div style={{ flex: 1, textAlign: 'right', fontSize: 9, color: '#74767C', letterSpacing: 0.3 }}>LOWER FUNNEL</div>
      </div>
      <div style={{ position: 'relative', width: '100%', aspectRatio: '206 / 112' }}>
        <svg width="100%" height="100%" viewBox="0 0 206 112" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, display: 'block' }}>
          <defs>
            <linearGradient id={`funnelGrad1-${uid}`} x1="4.18274" y1="55.8056" x2="206" y2="55.8056" gradientUnits="userSpaceOnUse">
              <stop stopColor="#993EF4" />
              <stop offset="1" stopColor="#4DBDF5" />
            </linearGradient>
            <linearGradient id={`funnelGrad2-${uid}`} x1="4.18274" y1="49.1991" x2="206" y2="49.1991" gradientUnits="userSpaceOnUse">
              <stop stopColor="#993EF4" />
              <stop offset="1" stopColor="#4DBDF5" />
            </linearGradient>
            <linearGradient id={`funnelGrad3-${uid}`} x1="4.18274" y1="40.0845" x2="206" y2="40.0844" gradientUnits="userSpaceOnUse">
              <stop stopColor="#993EF4" />
              <stop offset="1" stopColor="#4DBDF5" />
            </linearGradient>
          </defs>
          <path d="M0 2.94539C0.034581 2.92866 24.2495 -8.77405 58.21 14.5909C92.1948 37.9727 101.78 9.78138 119.208 27.5948C136.612 45.3832 205.805 43.7148 206 43.71V68.1798C205.806 68.1751 136.612 66.5064 119.208 84.295C101.78 102.108 92.1946 73.9164 58.21 97.2979C24.2741 120.646 0.0696293 108.978 0 108.944V2.94539Z" fill={`url(#funnelGrad1-${uid})`} fillOpacity={0.1} />
          <path d="M0 2.5964C0.030884 2.58323 24.2468 -7.73665 58.21 12.864C92.1946 33.4776 101.78 8.62323 119.208 24.3278C136.612 40.0106 205.807 38.539 206 38.5349V60.1081C205.806 60.104 136.612 58.6335 119.208 74.3161C101.78 90.02 92.1945 65.1664 58.21 85.78C24.2252 106.394 0 96.0466 0 96.0466V2.5964Z" fill={`url(#funnelGrad2-${uid})`} fillOpacity={0.2} transform="translate(0 6)" />
          <path d="M0 2.11551C0.0302855 2.10498 24.2464 -6.30371 58.21 10.4807C92.1945 27.2756 101.78 7.02581 119.208 19.8206C136.612 32.5981 205.808 31.3991 206 31.3958V48.9729C205.808 48.9696 136.612 47.7706 119.208 60.5481C101.78 73.343 92.1945 53.0932 58.21 69.888C24.2251 86.6829 0 78.2532 0 78.2532V2.11551Z" fill={`url(#funnelGrad3-${uid})`} transform="translate(0 15)" />
        </svg>
        <div style={{ position: 'absolute', left: '33.33%', top: 0, bottom: 0, width: 1, backgroundColor: 'var(--ld-semantic-color-border-disabled, #C7C9CC)' }} />
        <div style={{ position: 'absolute', left: '66.67%', top: 0, bottom: 0, width: 1, backgroundColor: 'var(--ld-semantic-color-border-disabled, #C7C9CC)' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center' }}>
          <div style={{ flex: 1, textAlign: 'center', fontSize: 16, fontWeight: 700, color: '#FFFFFF' }}>{upper}%</div>
          <div style={{ flex: 1, textAlign: 'center', fontSize: 16, fontWeight: 700, color: '#FFFFFF' }}>{mid}%</div>
          <div style={{ flex: 1, textAlign: 'center', fontSize: 16, fontWeight: 700, color: '#FFFFFF' }}>{lower}%</div>
        </div>
      </div>
    </div>
  );
}

// ─── Projection metric ────────────────────────────────────────────────────────
function ProjectionMetric({ label, value, delta }: { label: string; value: string; delta: string }) {
  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 12, color: '#74767C', marginBottom: 2 }}>
        {label}
        <Icon name="InfoCircle" size="small" style={{ fontSize: 12, color: '#74767C', flexShrink: 0 }} />
      </div>
      <div style={{ fontSize: 24, fontWeight: 700, color: '#2E2F32', lineHeight: 1.2 }}>{value}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 2, marginTop: 2 }}>
        <Icon name="ArrowUp" size="small" style={{ color: '#2A8703', fontSize: 12 }} />
        <span style={{ fontSize: 12, fontWeight: 400, color: '#2A8703' }}>{delta}</span>
      </div>
    </div>
  );
}

// ─── Plan card data ───────────────────────────────────────────────────────────
const PLANS = [
  {
    id: 'maintain',
    title: 'Maintain consistent sales',
    recommended: false,
    tag: 'Low risk, low growth' as string | undefined,
    price: '$5K',
    aiText: <>Best to <strong>capture high-intent seasonal shoppers</strong> with conversion-focused channels to maximize ROAS during peak Q3 demand. This plan can capture up to $5K in incremental sales over 30 days.</>,
    funnel: { upper: 0, mid: 10, lower: 90 },
    projections: [
      { label: 'Daily sales', value: '$11.2K', delta: '30%' },
      { label: 'iROAS', value: '2.3×', delta: '30%' },
    ],
    penetration: [
      { icon: 'BarGraph' as const, value: '+8%', label: 'New customers' },
      { icon: 'Users' as const, value: '5.3M', label: 'Total shoppers' },
      { icon: 'Home' as const, value: '+7.9%', label: 'Households' },
    ],
    audiences: [
      { count: '4.2M', label: 'High-intent shoppers' },
      { count: '6.2M', label: 'Cart abandoners' },
    ],
    channels: [
      { color: '#993EF4', pct: '90%', label: 'Sponsored Search' },
      { color: '#0053E2', pct: '10%', label: 'Onsite Display' },
    ],
    campaigns: ['High-intent search campaign', 'Cart recovery campaign'],
  },
  {
    id: 'balance',
    title: 'Balance sales and growth',
    recommended: true,
    tag: undefined as string | undefined,
    price: '$5.5K',
    aiText: <>Recommended to <strong>balance new customer acquisition and conversion</strong> to maintain visibility and efficiently convert shoppers during Q3 competition spikes. This plan offers both long- and short-term growth.</>,
    funnel: { upper: 25, mid: 25, lower: 50 },
    projections: [
      { label: 'Daily sales', value: '$15.2K', delta: '30%' },
      { label: 'New to brand', value: '12%', delta: '30%' },
    ],
    penetration: [
      { icon: 'BarGraph' as const, value: '+22%', label: 'New customers' },
      { icon: 'Users' as const, value: '8.7M', label: 'Total shoppers' },
      { icon: 'Home' as const, value: '+15.2%', label: 'Households' },
    ],
    audiences: [
      { count: '11.2M', label: 'New pet owners' },
      { count: '6.2M', label: 'Pet wellness shoppers' },
    ],
    channels: [
      { color: '#993EF4', pct: '54%', label: 'Sponsored Search' },
      { color: '#0053E2', pct: '28%', label: 'Onsite Display' },
      { color: '#4DBDF5', pct: '18%', label: 'Offsite Display' },
    ],
    campaigns: ['Zesty Paws Allergy Relief', 'Zesty Paws Spring 2029'],
  },
  {
    id: 'acquire',
    title: 'Acquire new customers',
    recommended: false,
    tag: 'Moderate risk, moderate growth' as string | undefined,
    price: '$6K',
    aiText: <>Best to <strong>expand category reach</strong> by engaging new shoppers earlier in the journey ahead of peak seasonal demand. This plan builds your customer base for future repeat purchases.</>,
    funnel: { upper: 15, mid: 70, lower: 15 },
    projections: [
      { label: 'Daily sales', value: '$14.6K', delta: '30%' },
      { label: 'New to brand', value: '25%', delta: '30%' },
    ],
    penetration: [
      { icon: 'BarGraph' as const, value: '+38%', label: 'New customers' },
      { icon: 'Users' as const, value: '17.4M', label: 'Total shoppers' },
      { icon: 'Home' as const, value: '+16.4%', label: 'Households' },
    ],
    audiences: [
      { count: '11.2M', label: 'New pet owners' },
      { count: '6.2M', label: 'Pet wellness shoppers' },
    ],
    channels: [
      { color: '#993EF4', pct: '60%', label: 'Sponsored Search' },
      { color: '#0053E2', pct: '24%', label: 'Onsite Display' },
      { color: '#4DBDF5', pct: '16%', label: 'Offsite Display' },
    ],
    campaigns: ['Category expansion campaign', 'New household acquisition campaign'],
  },
] as const;

const MAX_CHANNELS = Math.max(...PLANS.map(p => p.channels.length));

// ─── Plan card ────────────────────────────────────────────────────────────────
function PlanCard({ plan, selected, expanded, onSelect, onToggleExpand, onViewDetails }: {
  plan: typeof PLANS[number];
  selected: boolean;
  expanded: boolean;
  onSelect: () => void;
  onToggleExpand: () => void;
  onViewDetails?: () => void;
}) {
  return (
    <div
      onClick={onSelect}
      style={{
        border: selected ? '2px solid #0053E2' : '1px solid #E3E4E5',
        borderRadius: 12,
        padding: '16px',
        backgroundColor: '#FFFFFF',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        flex: '1 1 0',
        minWidth: 0,
      }}
    >
      {/* Tag */}
      <div>
        {plan.recommended && (
          <Tag variant="tertiary" color="green">Recommended</Tag>
        )}
        {plan.tag && (
          <Tag variant="tertiary" color="blue">{plan.tag}</Tag>
        )}
      </div>

      {/* Price + subtitle */}
      <div>
        <div style={{ fontSize: 32, fontWeight: 700, color: '#2E2F32', lineHeight: 1.25 }}>{plan.price}</div>
        <div style={{ fontSize: 12, color: '#74767C' }}>Monthly budget/3 months</div>
      </div>

      {/* Title */}
      <div style={{ fontSize: 20, fontWeight: 700, color: '#2E2F32', lineHeight: 1.4, marginTop: -8, minHeight: '2.8em' }}>{plan.title}</div>

      {/* Campaigns pill */}
      <div style={{
        display: 'inline-flex', alignSelf: 'flex-start', alignItems: 'center', padding: '4px 8px',
        borderRadius: 12, border: '1px solid #8F8F8F', fontSize: 12, color: '#000',
      }}>
        {plan.campaigns.length} campaigns
      </div>

      {/* Funnel chart */}
      <FunnelChart upper={plan.funnel.upper} mid={plan.funnel.mid} lower={plan.funnel.lower} />

      {/* Description */}
      <p style={{
        margin: 0, fontSize: 14, color: '#000', lineHeight: 1.55,
        height: 174,
        display: '-webkit-box',
        WebkitLineClamp: 8,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
      }}>{plan.aiText}</p>

      {/* Projections */}
      <div style={{ borderTop: '1px solid #E3E4E5', paddingTop: 14 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: '#2E2F32', marginBottom: 6 }}>Projections</div>
        <div style={{ display: 'flex' }}>
        {plan.projections.map((p, i) => (
          <React.Fragment key={p.label}>
            {i > 0 && <div style={{ width: 1, backgroundColor: '#E3E4E5', margin: '0 16px' }} />}
            <ProjectionMetric label={p.label} value={p.value} delta={p.delta} />
          </React.Fragment>
        ))}
        </div>
      </div>

      {/* Strategy details (expandable) */}
      <div style={{ borderTop: '1px solid #E3E4E5', paddingTop: 14 }}>
        <button
          onClick={e => { e.stopPropagation(); onToggleExpand(); }}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            width: '100%', background: 'none', border: 'none', padding: 0, cursor: 'pointer',
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 400, color: '#000', letterSpacing: 0.4 }}>STRATEGY DETAILS</span>
          <Icon name="ChevronDown" size="small" style={{ color: '#2E2F32', transition: 'transform 0.2s', transform: expanded ? 'rotate(180deg)' : 'none' }} />
        </button>

        <div style={{
          display: 'grid',
          gridTemplateRows: expanded ? '1fr' : '0fr',
          opacity: expanded ? 1 : 0,
          transition: 'grid-template-rows 0.25s ease, opacity 0.2s ease',
        }}>
          <div style={{ overflow: 'hidden' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingTop: 14 }}>
            {/* Category penetration impact */}
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#2E2F32', marginBottom: 6 }}>Category penetration</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5, minHeight: 70 }}>
                {plan.penetration.map((p, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                    {p.icon === 'BarGraph' ? (
                      <img
                        src="https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F95814703710f4ecb80a23f6601515bac"
                        alt="BarGraph" width={16} height={16}
                        style={{ display: 'block', objectFit: 'contain', flexShrink: 0, filter: 'brightness(0) saturate(100%) invert(22%) sepia(30%) saturate(900%) hue-rotate(260deg) brightness(85%) contrast(90%)' }}
                      />
                    ) : (
                      <Icon name={p.icon} size="small" style={{ color: '#63327E', flexShrink: 0 }} />
                    )}
                    <span style={{ fontSize: 14, color: '#2E2F32' }}><strong style={{ color: '#63327E' }}>{p.value}</strong> {p.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ height: 1, backgroundColor: '#E3E4E5' }} />

            {/* Primary audiences */}
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#2E2F32', marginBottom: 6 }}>Primary audiences</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5, alignItems: 'flex-start', minHeight: 60 }}>
                {plan.audiences.map((a, i) => (
                  <AudienceChip key={i} count={a.count} label={a.label} />
                ))}
              </div>
            </div>

            <div style={{ height: 1, backgroundColor: '#E3E4E5' }} />

            {/* Channel focus */}
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#2E2F32', marginBottom: 6 }}>Channel focus</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignContent: 'flex-start', gap: '5px', marginBottom: 12 }}>
                {plan.channels.map((c, i) => (
                  <ChannelDot key={i} color={c.color} pct={c.pct} label={c.label} />
                ))}
                {Array.from({ length: MAX_CHANNELS - plan.channels.length }).map((_, i) => (
                  <div key={`ph-${i}`} style={{ visibility: 'hidden' }}>
                    <ChannelDot color="#000000" pct="0%" label="placeholder" />
                  </div>
                ))}
              </div>
              <button
                onClick={e => { e.stopPropagation(); onViewDetails?.(); }}
                style={{
                  background: 'none', border: 'none', padding: 0,
                  fontSize: 14, fontWeight: 400, color: '#2E2F32',
                  textDecoration: 'underline', cursor: 'pointer', textAlign: 'left',
                }}
              >
                Channel strategy
              </button>
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function SelectMediaPlanPage() {
  const navigate = useNavigate();
  const [selected, setSelected] = React.useState<string>('balance');
  const [expandedIds, setExpandedIds] = React.useState<Set<string>>(new Set());
  const [showModal, setShowModal] = React.useState(false);

  function toggleExpand(id: string) {
    setExpandedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#F8F9FA',
      fontFamily: 'var(--ld-semantic-font-family-sans, "Everyday Sans UI", sans-serif)',
    }}>
      {/* Header */}
      <header style={{
        height: 48,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 16px',
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid #E3E4E5',
        flexShrink: 0,
        zIndex: 10,
      }}>
        <div style={{ width: 40 }}>
          <Icon name="InfoCircle" size="small" style={{ color: '#74767C' }} />
        </div>
        <span style={{ fontSize: 16, fontWeight: 700, color: '#2E2F32' }}>Select a media plan</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <svg width="32" height="32" viewBox="0 0 40 40" fill="none" style={{ borderRadius: '50%' }}>
            <path d="M31.9987 18.8991V18.9093C31.9987 20.0644 31.5017 21.2285 30.4583 22.0353C27.9349 23.9863 25.973 26.5701 24.7719 29.5253C24.0652 31.2645 22.3637 32.1317 20.7232 31.9816C19.6922 31.887 18.6838 31.3906 17.9619 30.4576C16.0123 27.9342 13.4272 25.9716 10.4726 24.7712C7.64004 23.6203 7.12178 19.8314 9.54099 17.9613C12.0637 16.0116 14.0257 13.4265 15.2267 10.4719C15.9767 8.62788 17.8447 7.76412 19.5722 8.05547C20.5155 8.21931 21.3902 8.70466 22.036 9.53963C23.987 12.063 26.5714 14.025 29.526 15.226C31.1322 15.8786 31.9946 17.3799 31.9987 18.8984V18.8991Z" fill="#B198FF"/>
            <path d="M31.9986 18.8993V18.9096C31.9911 20.0558 31.4934 21.2075 30.4583 22.0082C27.9349 23.9585 25.9729 26.5429 24.7719 29.4982C24.0651 31.2367 22.3636 32.1039 20.7232 31.9537C24.9446 29.0883 23.309 27.4999 27.3021 23.408C29.1373 21.529 30.2828 20.3095 30.0627 18.547C29.7878 16.3492 27.4865 15.4491 25.9832 14.6656C23.6503 13.4488 21.7199 10.6066 19.601 8.06055C20.5168 8.21959 21.3915 8.70494 22.0373 9.5399C23.9883 12.0633 26.5727 14.0253 29.5273 15.2263C31.1335 15.8789 31.9959 17.3802 32 18.8987Z" fill="#9B7BFF"/>
          </svg>
          <button
            onClick={() => navigate('/media-planning', 'slide-down')}
            style={{ background: 'none', border: 'none', padding: 4, cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          >
            <Icon name="Close" size="small" style={{ color: '#2E2F32' }} />
          </button>
        </div>
      </header>

      {/* Scrollable content */}
      <main style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>

          {/* Page title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <h1 style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.25, color: '#2E2F32', margin: 0 }}>
              Zesty Paws Media Plan Q3 2026
            </h1>
            <button style={{
              background: 'none', border: 'none', padding: 4,
              cursor: 'pointer', display: 'flex', alignItems: 'center',
              color: '#74767C', flexShrink: 0,
            }}>
              <Icon name="Pencil" style={{ fontSize: 18 }} />
            </button>
          </div>

          {/* AI insight banner */}
          <div style={{
            background: 'linear-gradient(180deg, #F3EBFF 0%, #F4FCFF 100%)',
            borderRadius: 12,
            padding: '20px 24px',
            marginBottom: 20,
            display: 'flex',
            gap: 10,
            alignItems: 'flex-start',
            border: '3px solid #ffffff',
            boxShadow: '0 -1px 2px 0 rgba(0,0,0,0.10), 0 1px 2px 1px rgba(0,0,0,0.15)',
          }}>
            <Icon name="MagicFill" style={{ fontSize: 14, flexShrink: 0, marginTop: 3, background: 'linear-gradient(135deg, #993EF4, #3F7FCF, #00AD9F)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }} />
            <p style={{ margin: 0, fontSize: 16, color: '#001E60', lineHeight: 1.5 }}>
              Based on Walmart data, the pet wellness category is entering a high-demand seasonal period with
              increased shopper activity and rising competition across high-intent placements.
              Cross-channel investment helps maintain visibility, reach, and conversion efficiency during Q3.
            </p>
          </div>

          {/* Your business goals and objectives card */}
          <div style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            boxShadow: '0 -1px 2px 0 rgba(0,0,0,0.10), 0 1px 2px 1px rgba(0,0,0,0.15)',
            padding: '24px',
            marginBottom: 24,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Icon name="CheckCircleFill" style={{ fontSize: 15, color: '#2A8703' }} />
                <span style={{ fontSize: 24, fontWeight: 700, color: '#2E2F32' }}>Your business goals and objectives</span>
              </div>
              <IconButton
                a11yLabel="Edit business goals"
                variant="round"
                UNSAFE_style={{ width: 40, height: 40, border: '1px solid #E3E4E5', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
              >
                <Icon name="Pencil" style={{ fontSize: 16 }} />
              </IconButton>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1px 1fr 1fr', alignItems: 'flex-start', gap: 18 }}>
              {/* Business goal */}
              <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: '#000' }}>Business goal</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <DonutChartIcon />
                  <span style={{ fontSize: 14, fontWeight: 700, color: '#2E2F32' }}>Grow category penetration</span>
                </div>
                <div style={{ paddingLeft: 24, fontSize: 14, color: '#2E2F32' }}>Increase market share against competitors.</div>
              </div>

              <div style={{ width: 1, alignSelf: 'stretch', backgroundColor: '#E3E4E5' }} />

              {/* Plan objectives */}
              <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: '#000' }}>Plan objectives</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Icon name="DollarCircle" size="small" style={{ color: '#2E2F32', fontSize: 14 }} />
                    <span style={{ fontSize: 14, fontWeight: 700, color: '#2E2F32' }}>Increase sales</span>
                  </div>
                  <div style={{ paddingLeft: 24, fontSize: 14, color: '#2E2F32' }}>Drive customers interested in your category to your items.</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Icon name="UserPlus" size="small" style={{ color: '#2E2F32', fontSize: 14 }} />
                    <span style={{ fontSize: 14, fontWeight: 700, color: '#2E2F32' }}>Acquire new customers</span>
                  </div>
                  <div style={{ paddingLeft: 24, fontSize: 14, color: '#2E2F32' }}>Build your customer base for future sales.</div>
                </div>
              </div>

              {/* Metric cells */}
              <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { label: 'Total sales', value: '$15K', delta: '↑ 30%' },
                  { label: 'New-to-brand customers', value: '+15%', delta: '↑ 15%' },
                ].map(m => (
                  <div key={m.label} style={{
                    border: '1px solid #E3E4E5', borderRadius: 8, padding: '12px 16px',
                    display: 'flex', flexDirection: 'column', gap: 4, backgroundColor: '#FAFAFA',
                  }}>
                    <span style={{ fontSize: 14, color: '#74767C' }}>{m.label}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 24, fontWeight: 700, color: '#2E2F32' }}>{m.value}</span>
                      <span style={{ fontSize: 18, color: '#2A8703' }}>{m.delta}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Media plans tailored to your goals */}
          <div style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            boxShadow: '0 -1px 2px 0 rgba(0,0,0,0.10), 0 1px 2px 1px rgba(0,0,0,0.15)',
            padding: '24px',
          }}>
            <div style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Icon name="MagicFill" style={{ fontSize: 16, background: 'linear-gradient(135deg, #993EF4, #3F7FCF, #00AD9F)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }} />
                  <h2 style={{ fontSize: 24, fontWeight: 700, color: '#2E2F32', margin: 0 }}>Media plans tailored to your goals</h2>
                </div>
                <IconButton
                  a11yLabel="Edit media plans"
                  variant="round"
                  UNSAFE_style={{ width: 40, height: 40, border: '1px solid #E3E4E5', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
                >
                  <Icon name="Pencil" style={{ fontSize: 16 }} />
                </IconButton>
              </div>
              <p style={{ margin: 0, fontSize: 14, color: '#000', lineHeight: 1.5 }}>
                Each of these plans offers a different approach to your goals. Choose one plan to fit into your
                current budget and goals. Review and edit the plan in the next step.
              </p>
            </div>

            {/* Three plan cards */}
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              {PLANS.map(plan => (
                <PlanCard
                  key={plan.id}
                  plan={plan}
                  selected={selected === plan.id}
                  expanded={expandedIds.has(plan.id)}
                  onSelect={() => setSelected(plan.id)}
                  onToggleExpand={() => toggleExpand(plan.id)}
                  onViewDetails={plan.id === 'balance' ? () => setShowModal(true) : undefined}
                />
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer style={{
        flexShrink: 0,
        height: 72,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        backgroundColor: '#FFFFFF',
        borderTop: '1px solid #E3E4E5',
        zIndex: 10,
      }}>
        <Button variant="tertiary" size="medium" onClick={() => navigate('/2-media-plan')}>Back</Button>
        <div style={{ display: 'flex', gap: 12 }}>
          <Button variant="tertiary" size="medium">Save for later</Button>
          <Button variant="primary" size="medium" onClick={() => navigate('/3-generation')}>Review campaigns</Button>
        </div>
      </footer>

      {showModal && <StrategyDetailsModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
