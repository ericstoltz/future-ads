import * as React from 'react';
import { IconButton } from '../../components/ld/IconButton';
import { Icon } from '../../components/ld/Icons';
import CampaignCard from './CampaignCard';

const AUDIENCES = [
  {
    id: 'new-pet-owners',
    reach: '11.2M',
    boldSegment: 'New pet owners',
    rest: ' seeking advice on pet nutrition, health, and general care can add ',
    cta: '5K new-to-brand customers',
    ctaRest: '.',
  },
  {
    id: 'wellness',
    reach: '6.2M',
    boldSegment: 'Wellness-focused households',
    rest: ' who prioritize clean ingredients and preventive care for pets can add ',
    cta: '$4K in sales',
    ctaRest: '.',
  },
];

const KEYWORDS = [
  { label: 'Dog allergy supplement', lift: '42%' },
  { label: 'Chews',                  lift: '38%' },
  { label: 'itch relief',            lift: '32%' },
  { label: 'allergy support for dogs', lift: '30%' },
  { label: 'probiotics for cats',    lift: '30%' },
  { label: 'Pet pollen support',     lift: '36%' },
  { label: 'omega',                  lift: '32%' },
];

export default function AudienceCard() {
  return (
    <CampaignCard
      title="Targeting strategy"
      action={
        <IconButton
          a11yLabel="Edit targeting"
          variant="round"
          UNSAFE_style={{ width: 40, height: 40, border: '1px solid #E3E4E5', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <Icon name="Pencil" style={{ fontSize: 16 }} />
        </IconButton>
      }
    >
      {/* Subtitle */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: '12px 0 12px' }}>
        <Icon name="MagicFill" style={{ fontSize: 15, flexShrink: 0, marginTop: 2, background: 'linear-gradient(135deg, #993EF4, #3F7FCF, #00AD9F)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }} />
        <p style={{ fontSize: 14, color: '#2E2F32', lineHeight: 1.43, margin: 0 }}>
          Audiences selected to convert active pet-care demand into familiarity and repeat purchases.
        </p>
      </div>

      {/* Audience pills */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
        {AUDIENCES.map((a) => (
          <div key={a.id} style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 12px',
            borderRadius: 999,
            backgroundColor: '#F5EEFF',
            border: '1px solid #E3E4E5',
          }}>
            {/* LD Users icon */}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
              <path d="M9 4.78613C9 4.23385 8.55229 3.78613 8 3.78613C7.44772 3.78613 7 4.23385 7 4.78613C7 5.33842 7.44772 5.78613 8 5.78613V6.78613C6.89543 6.78613 6 5.8907 6 4.78613C6 3.68156 6.89543 2.78613 8 2.78613C9.10457 2.78613 10 3.68156 10 4.78613C10 5.8907 9.10457 6.78613 8 6.78613V5.78613C8.55229 5.78613 9 5.33842 9 4.78613Z" fill="#63327E"/>
              <path d="M4.75 5.53613C4.75 5.12192 4.41421 4.78613 4 4.78613C3.58579 4.78613 3.25 5.12192 3.25 5.53613C3.25 5.95035 3.58579 6.28613 4 6.28613V7.28613C3.0335 7.28613 2.25 6.50263 2.25 5.53613C2.25 4.56963 3.0335 3.78613 4 3.78613C4.9665 3.78613 5.75 4.56963 5.75 5.53613C5.75 6.50263 4.9665 7.28613 4 7.28613V6.28613C4.41421 6.28613 4.75 5.95035 4.75 5.53613Z" fill="#63327E"/>
              <path d="M12.75 5.53613C12.75 5.12192 12.4142 4.78613 12 4.78613C11.5858 4.78613 11.25 5.12192 11.25 5.53613C11.25 5.95035 11.5858 6.28613 12 6.28613V7.28613C11.0335 7.28613 10.25 6.50263 10.25 5.53613C10.25 4.56963 11.0335 3.78613 12 3.78613C12.9665 3.78613 13.75 4.56963 13.75 5.53613C13.75 6.50263 12.9665 7.28613 12 7.28613V6.28613C12.4142 6.28613 12.75 5.95035 12.75 5.53613Z" fill="#63327E"/>
              <path d="M3.53125 7.82366C3.92954 7.76066 4.33571 7.7782 4.72559 7.87542C4.47891 8.15277 4.26868 8.46032 4.09961 8.79046C3.96227 8.78363 3.82423 8.78934 3.6875 8.81097C3.37574 8.86029 3.0796 8.9829 2.82422 9.16839C2.56905 9.35385 2.361 9.59729 2.21777 9.87835C2.07458 10.1595 2 10.471 2 10.7866V13.213H1.02749L1 10.7866C1 10.3132 1.11228 9.84603 1.32715 9.42425C1.5421 9.00251 1.85434 8.63703 2.2373 8.35882C2.62027 8.08076 3.0638 7.89763 3.53125 7.82366Z" fill="#63327E"/>
              <path d="M11.2744 7.87542C11.6643 7.7782 12.0705 7.76066 12.4688 7.82366C12.9362 7.89763 13.3797 8.08076 13.7627 8.35882C14.1457 8.63703 14.4579 9.00251 14.6729 9.42425C14.8877 9.84603 15 10.3132 15 10.7866V13.213H14V10.7866C14 10.471 13.9254 10.1595 13.7822 9.87835C13.639 9.59729 13.4309 9.35385 13.1758 9.16839C12.9204 8.9829 12.6243 8.86029 12.3125 8.81097C12.1751 8.78924 12.0364 8.78346 11.8984 8.79046C11.7296 8.46053 11.5208 8.15263 11.2744 7.87542Z" fill="#63327E"/>
              <path d="M9.33984 7.41658C8.9152 7.24068 8.45963 7.14997 8 7.14997C7.54037 7.14997 7.0848 7.24068 6.66016 7.41658C6.23569 7.59246 5.85028 7.85047 5.52539 8.17537C5.2005 8.50026 4.94249 8.88567 4.7666 9.31013C4.59071 9.73477 4.5 10.1903 4.5 10.65V13.213H5.5V10.65C5.5 10.3217 5.56479 9.99626 5.69043 9.69294C5.81606 9.38976 6.00036 9.11446 6.23242 8.8824C6.46449 8.65033 6.73978 8.46604 7.04297 8.3404C7.34628 8.21477 7.6717 8.14997 8 8.14997C8.3283 8.14997 8.65372 8.21477 8.95703 8.3404C9.26022 8.46604 9.53551 8.65033 9.76758 8.8824C9.99964 9.11446 10.1839 9.38976 10.3096 9.69294C10.4352 9.99626 10.5 10.3217 10.5 10.65V13.213H11.5V10.65C11.5 10.1903 11.4093 9.73477 11.2334 9.31013C11.0575 8.88567 10.7995 8.50026 10.4746 8.17537C10.1497 7.85048 9.76431 7.59246 9.33984 7.41658Z" fill="#63327E"/>
            </svg>
            <p style={{ fontSize: 13, color: '#63327E', lineHeight: 1.43, margin: 0 }}>
              <strong>{a.reach}</strong>{' '}
              <strong>{a.boldSegment}</strong>
              {a.rest}
              <strong>{a.cta}</strong>
              {a.ctaRest}
            </p>
          </div>
        ))}
      </div>

      {/* Keywords section */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
          <Icon name="MagicFill" style={{ fontSize: 15, flexShrink: 0, marginTop: 2, background: 'linear-gradient(135deg, #993EF4, #3F7FCF, #00AD9F)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }} />
          <span style={{ fontSize: 14, color: '#2E2F32', lineHeight: 1.43 }}>
            High-performing keywords based on seasonal demand, shopper intent, and category growth.
          </span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {KEYWORDS.map((kw) => (
            <div key={kw.label} style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '5px 14px',
              border: '1px solid #C9B8FF',
              borderRadius: 999,
              backgroundColor: 'transparent',
            }}>
              <span style={{ fontSize: 13, color: '#63327E' }}>{kw.label}</span>
              <span style={{
                fontSize: 12,
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                color: '#63327E',
              }}>
                <Icon name="ArrowUp" style={{ fontSize: 10, color: '#63327E' }} />
                {kw.lift}
              </span>
            </div>
          ))}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '5px 14px',
            border: '1px solid #E3E4E5',
            borderRadius: 999,
            backgroundColor: '#FFFFFF',
          }}>
            <Icon name="Lock" style={{ fontSize: 13, color: '#74767C' }} />
            <span style={{ fontSize: 13, color: '#2E2F32' }}>+ 2600 dynamic keywords</span>
          </div>
        </div>
      </div>
    </CampaignCard>
  );
}
