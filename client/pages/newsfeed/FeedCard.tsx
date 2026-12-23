import * as React from 'react';

interface FeedCardProps {
  icon?: React.ReactNode;
  eyebrow?: React.ReactNode;
  headline: string;
  body?: React.ReactNode;
  visual?: React.ReactNode;
  primaryCta?: string;
  onPrimary?: () => void;
  children?: React.ReactNode;
  badge?: React.ReactNode;
}

export function TellMeMore({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} style={{
      background: 'none', border: 'none', cursor: 'pointer',
      fontSize: 13, color: '#515357', fontWeight: 500, padding: 0,
      display: 'flex', alignItems: 'center', gap: 5,
    }}>
      {/* AI magic sparkle icon – gradient purple→blue→teal */}
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
        <defs>
          <linearGradient id="sparkle-grad" x1="1.5" y1="12" x2="22.5" y2="12" gradientUnits="userSpaceOnUse">
            <stop stopColor="#993EF4"/>
            <stop offset="0.5" stopColor="#3F7FCF"/>
            <stop offset="1" stopColor="#00AD9F"/>
          </linearGradient>
        </defs>
        <path d="M16.72 4.19L18.5 3.5l.66-1.75c.06-.16.22-.25.34-.25s.28.09.31.25L20.5 3.5l1.75.69c.16.03.25.19.25.31s-.09.28-.25.31L20.5 5.5l-.66 1.78c-.03.13-.19.22-.34.22s-.31-.09-.34-.22L18.5 5.5l-1.78-.66c-.13-.03-.22-.19-.22-.31s.09-.28.22-.31z" fill="url(#sparkle-grad)"/>
        <path d="M1.93 12.79l.8-.33.38-.19h.05l4.16-1.93 1.94-4.19.19-.38.38-.8c.09-.28.38-.47.66-.47s.56.19.69.47l.38.8.14.38.05.05 1.89 4.19 4.2 1.93.38.18.8.38c.28.09.47.38.47.66s-.19.56-.47.69l-.8.33-.38.19-4.2 1.93-1.89 4.15v.05l-.19.38-.33.8c-.13.28-.41.47-.69.47s-.56-.19-.66-.47l-.38-.8-.19-.38v-.05l-1.94-4.15-4.16-1.93H3.1l-.38-.19-.8-.33C1.64 14.07 1.5 13.78 1.5 13.5s.14-.56.43-.71z" fill="url(#sparkle-grad)"/>
      </svg>
      Tell me more
    </button>
  );
}

export function CtaButton({ label, onClick }: { label: string; onClick?: () => void }) {
  return (
    <button onClick={onClick} style={{
      padding: '6px 16px', borderRadius: 999,
      border: '1px solid #0071DC', backgroundColor: 'transparent',
      color: '#0071DC', fontSize: 13, fontWeight: 600, cursor: 'pointer',
      fontFamily: 'inherit',
    }}>
      {label}
    </button>
  );
}

export default function FeedCard({
  icon, eyebrow, headline, body, visual, primaryCta, onPrimary, children, badge,
}: FeedCardProps) {
  return (
    <div style={{
      backgroundColor: '#FFFFFF',
      borderRadius: 12,
      border: '1px solid #E8EAED',
      overflow: 'hidden',
    }}>
      <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {/* Eyebrow */}
        {(eyebrow || badge) && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {icon && (
                <div style={{ width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {icon}
                </div>
              )}
              {eyebrow && <span style={{ fontSize: 12, color: '#74767C', lineHeight: 1.4 }}>{eyebrow}</span>}
            </div>
            {badge}
          </div>
        )}

        {/* Headline */}
        <div style={{ fontSize: 15, fontWeight: 700, color: '#2E2F32', lineHeight: 1.35 }}>{headline}</div>

        {/* Body + visual */}
        {(body || visual) && (
          <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
            {body && <div style={{ flex: 1, minWidth: 0 }}>{body}</div>}
            {visual && <div style={{ flexShrink: 0 }}>{visual}</div>}
          </div>
        )}

        {children}

        {/* Footer */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, paddingTop: 4, borderTop: '1px solid #F2F3F4', marginTop: 4 }}>
          <TellMeMore />
          {primaryCta && <CtaButton label={primaryCta} onClick={onPrimary} />}
        </div>
      </div>
    </div>
  );
}
