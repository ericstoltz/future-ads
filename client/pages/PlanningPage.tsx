import * as React from 'react';
import { useAnimatedNavigate as useNavigate } from '../utils/PageTransition';
import { Button } from '../components/ld/Button';
import { Icon } from '../components/ld/Icons';
import MediaPlanActivatedModal from './MediaPlanActivatedModal';

// ─── Data ─────────────────────────────────────────────────────────────────────
const CAMPAIGNS = [
  {
    id: 'allergy',
    goal: 'Goal: Grow brand awareness',
    name: 'Zesty Paws Allergy Relief 2029',
    timeframe: 'April 1 – June 30, 2029',
    productsLabel: '8 top selling items',
    image: 'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F3b00377f1b044d4fbc4d148c6bc338b5?format=webp&width=800&height=1200',
    itemImages: [
      'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F683506655e684d0f8a9ce9168c2f545e?format=webp&width=160&height=160',
      'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F92ad44c077a044419b2bfa05ebeeab06?format=webp&width=160&height=160',
      'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F523458d19167404288e6ccf59a3945f6?format=webp&width=160&height=160',
      'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F85d05f991b3c49489dfbe232a07b6ddf?format=webp&width=160&height=160',
      'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F55d51450120f4ba190cf5d851e5777ca?format=webp&width=160&height=160',
      'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F683506655e684d0f8a9ce9168c2f545e?format=webp&width=160&height=160',
    ],
    itemsExtra: 2,
    audiences: [
      { count: '11.2M', label: 'New pet owners' },
      { count: '6.2M', label: 'Lifestyle wellness shoppers' },
    ],
    channels: [
      { color: '#993EF4', pct: '54%', label: 'Sponsored Search' },
      { color: '#0053E2', pct: '28%', label: 'Onsite Display' },
      { color: '#4DBDF5', pct: '18%', label: 'Offsite Display' },
    ],
    navigable: true,
  },
  {
    id: 'spring',
    goal: 'Goal: Increase sales',
    name: 'Zesty Paws Spring 2029',
    timeframe: 'April 1 – No end date',
    productsLabel: '12 high margin items',
    image: 'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F627c0ae235434b3bbf6bb515d410a3e6?format=webp&width=800&height=1200',
    itemImages: [
      'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F55d51450120f4ba190cf5d851e5777ca?format=webp&width=160&height=160',
      'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F85d05f991b3c49489dfbe232a07b6ddf?format=webp&width=160&height=160',
      'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F523458d19167404288e6ccf59a3945f6?format=webp&width=160&height=160',
      'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F92ad44c077a044419b2bfa05ebeeab06?format=webp&width=160&height=160',
      'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F683506655e684d0f8a9ce9168c2f545e?format=webp&width=160&height=160',
      'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F55d51450120f4ba190cf5d851e5777ca?format=webp&width=160&height=160',
    ],
    itemsExtra: 6,
    audiences: [
      { count: '8.6M', label: 'High-intent supplement buyers' },
      { count: '7.9M', label: 'Cart abandoners' },
    ],
    channels: [
      { color: '#8B5CF6', pct: '70%', label: 'Sponsored' },
      { color: '#2563EB', pct: '30%', label: 'Onsite Display' },
    ],
    navigable: true,
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────
function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontSize: 14, color: '#74767C', marginBottom: 2 }}>{children}</div>
  );
}

function AudiencePill({ count, label }: { count: string; label: string }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      backgroundColor: '#EFEBF2', borderRadius: 999,
      padding: '3px 10px', fontSize: 14, color: '#63327E',
    }}>
      <Icon name="Users" size="small" style={{ color: '#63327E', fontSize: 11 }} />
      <span><strong>{count}</strong> {label}</span>
    </div>
  );
}

function ChannelPill({ color, pct, label }: { color: string; pct: string; label: string }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      backgroundColor: '#FFFFFF', border: '1px solid #E3E4E5',
      borderRadius: 999, padding: '3px 9px', fontSize: 14, color: '#2E2F32',
    }}>
      <div style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: color, flexShrink: 0 }} />
      <strong>{pct}</strong>&nbsp;{label}
    </div>
  );
}

function CampaignCard({ campaign: c, onViewDetails }: {
  campaign: typeof CAMPAIGNS[number];
  onViewDetails?: () => void;
}) {
  return (
    <div style={{
      backgroundColor: '#FFFFFF',
      borderRadius: 12,
      border: '1px solid #E3E4E5',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      width: 388,
      flexShrink: 0,
    }}>
      {/* Hero image */}
      <div
        onClick={c.navigable ? onViewDetails : undefined}
        style={{
          height: 200,
          overflow: 'hidden',
          cursor: c.navigable ? 'pointer' : 'default',
          flexShrink: 0,
        }}
      >
        <img
          src={c.image}
          alt={c.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 20%', display: 'block' }}
        />
      </div>

      {/* Card body */}
      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>

        {/* Goal */}
        <div style={{ fontSize: 20, fontWeight: 700, color: '#2E2F32' }}>{c.goal}</div>

        {/* Campaign name */}
        <div>
          <FieldLabel>Campaign name</FieldLabel>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#2E2F32' }}>{c.name}</div>
        </div>

        {/* Timeframe */}
        <div>
          <FieldLabel>Timeframe</FieldLabel>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#2E2F32' }}>{c.timeframe}</div>
        </div>

        {/* Products */}
        <div>
          <FieldLabel>Products</FieldLabel>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#2E2F32', marginBottom: 6 }}>{c.productsLabel}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {c.itemImages.map((src, i) => (
              <div key={i} style={{
                width: 36, height: 36, borderRadius: 6,
                overflow: 'hidden', border: '1px solid #E8EAED', flexShrink: 0,
              }}>
                <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
            ))}
            {c.itemsExtra > 0 && (
              <div style={{
                width: 36, height: 36, borderRadius: 6,
                border: '1px solid #E8EAED', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                fontSize: 14, fontWeight: 600, color: '#74767C', flexShrink: 0,
              }}>+{c.itemsExtra}</div>
            )}
          </div>
        </div>

        {/* Audiences */}
        <div>
          <FieldLabel>Audiences</FieldLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-start' }}>
            {c.audiences.map(a => (
              <AudiencePill key={a.label} count={a.count} label={a.label} />
            ))}
          </div>
        </div>

        {/* Media channels */}
        <div>
          <FieldLabel>Media channels</FieldLabel>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {c.channels.map(ch => (
              <ChannelPill key={ch.label} color={ch.color} pct={ch.pct} label={ch.label} />
            ))}
          </div>
        </div>

        {/* View details button */}
        <div style={{ marginTop: 'auto', paddingTop: 8 }}>
          <Button
            variant="secondary"
            size="medium"
            onClick={c.navigable ? onViewDetails : undefined}
            disabled={!c.navigable}
            UNSAFE_style={{ width: '100%', borderRadius: 999, fontSize: 16 }}
          >
            View details
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function PlanningPage() {
  const navigate = useNavigate();
  const [showActivated, setShowActivated] = React.useState(false);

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
        <span style={{ fontSize: 16, fontWeight: 700, color: '#2E2F32' }}>Zesty Paws Q2 2029 media plan</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <svg width="32" height="32" viewBox="0 0 40 40" fill="none" style={{ borderRadius: '50%' }}>
            <path d="M31.9987 18.8991V18.9093C31.9987 20.0644 31.5017 21.2285 30.4583 22.0353C27.9349 23.9863 25.973 26.5701 24.7719 29.5253C24.0652 31.2645 22.3637 32.1317 20.7232 31.9816C19.6922 31.887 18.6838 31.3906 17.9619 30.4576C16.0123 27.9342 13.4272 25.9716 10.4726 24.7712C7.64004 23.6203 7.12178 19.8314 9.54099 17.9613C12.0637 16.0116 14.0257 13.4265 15.2267 10.4719C15.9767 8.62788 17.8447 7.76412 19.5722 8.05547C20.5155 8.21931 21.3902 8.70466 22.036 9.53963C23.987 12.063 26.5714 14.025 29.526 15.226C31.1322 15.8786 31.9946 17.3799 31.9987 18.8984V18.8991Z" fill="#B198FF"/>
            <path d="M31.9986 18.8993V18.9096C31.9911 20.0558 31.4934 21.2075 30.4583 22.0082C27.9349 23.9585 25.9729 26.5429 24.7719 29.4982C24.0651 31.2367 22.3636 32.1039 20.7232 31.9537C24.9446 29.0883 23.309 27.4999 27.3021 23.408C29.1373 21.529 30.2828 20.3095 30.0627 18.547C29.7878 16.3492 27.4865 15.4491 25.9832 14.6656C23.6503 13.4488 21.7199 10.6066 19.601 8.06055C20.5168 8.21959 21.3915 8.70494 22.0373 9.5399C23.9883 12.0633 26.5727 14.0253 29.5273 15.2263C31.1335 15.8789 31.9959 17.3802 32 18.8987Z" fill="#9B7BFF"/>
          </svg>
          <button
            onClick={() => navigate('/3-select-plan', 'fade')}
            style={{ background: 'none', border: 'none', padding: 4, cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          >
            <Icon name="Close" size="small" style={{ color: '#2E2F32' }} />
          </button>
        </div>
      </header>

      {/* Scrollable content */}
      <main style={{ flex: 1, overflowY: 'auto', padding: '32px 24px' }}>
        <div style={{ width: 'fit-content', margin: '0 auto' }}>

          {/* Page heading */}
          <div style={{ width: '100%', marginBottom: 28 }}>
            <h1 style={{ fontSize: 26, fontWeight: 700, color: '#2E2F32', margin: '0 0 8px' }}>
              Review your campaigns
            </h1>
            <p style={{ margin: 0, fontSize: 16, color: '#2E2F32', lineHeight: 1.6, maxWidth: 680 }}>
              Based on your media plan, we've drafted 2 campaigns tailored to your goals that will reach shoppers at every stage of their journey across multiple media channels.
            </p>
          </div>

          {/* Campaign cards — side by side */}
          <div style={{ display: 'flex', gap: 16, alignItems: 'stretch', justifyContent: 'flex-start', width: '100%' }}>
            {CAMPAIGNS.map(c => (
              <CampaignCard
                key={c.id}
                campaign={c}
                onViewDetails={() => navigate(c.id === 'spring' ? '/4-review-spring' : '/4-review')}
              />
            ))}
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
        <Button variant="tertiary" size="medium" onClick={() => navigate('/3-select-plan', 'fade')}>Back</Button>
        <div style={{ display: 'flex', gap: 12 }}>
          <Button variant="tertiary" size="medium" onClick={() => navigate('/1-newsfeed', 'fade')}>Save for later</Button>
          <Button variant="primary" size="medium" onClick={() => setShowActivated(true)}>Activate media plan</Button>
        </div>
      </footer>

      {showActivated && <MediaPlanActivatedModal onClose={() => setShowActivated(false)} />}
    </div>
  );
}
