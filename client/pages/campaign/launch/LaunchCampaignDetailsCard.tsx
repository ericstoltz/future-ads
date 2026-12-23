import * as React from 'react';
import { IconButton } from '../../../components/ld/IconButton';
import { Icon } from '../../../components/ld/Icons/Icons';

const DETAILS = [
  { label: 'Business goal',  value: 'Increase awareness' },
  { label: 'Timeframe',      value: 'April 1 – No end date' },
  { label: 'Delivery speed', value: 'Even' },
];

const HERO_IMAGE = 'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F37cc41dabefc48c7911df60b24cf7896?format=webp&width=800&height=1200';

export default function LaunchCampaignDetailsCard() {
  return (
    <div style={{
      backgroundColor: '#FFFFFF',
      borderRadius: '16px 0 0 16px',
      boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
      display: 'flex',
      flexDirection: 'row',
      overflow: 'hidden',
      border: '1px solid #F0F0F0',
    }}>
      {/* Hero image */}
      <div style={{ width: 200, flexShrink: 0, position: 'relative', overflow: 'hidden', borderRadius: '16px 0 0 16px' }}>
        <img
          src={HERO_IMAGE}
          alt="Campaign visual"
          style={{ width: 'calc(100% + 8px)', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>

      {/* Right content */}
      <div style={{
        flex: 1,
        padding: '20px 20px 20px 24px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 16,
      }}>
        {/* Title row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 18, fontWeight: 700, color: '#2E2F32' }}>Campaign details</span>
          <IconButton
            a11yLabel="Edit campaign details"
            variant="round"
            UNSAFE_style={{ width: 36, height: 36, border: '1px solid #E3E4E5', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <Icon name="Pencil" style={{ fontSize: 15 }} />
          </IconButton>
        </div>

        {/* Detail columns */}
        <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap' }}>
          {DETAILS.map((d) => (
            <div key={d.label} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 13, color: '#74767C' }}>{d.label}</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: '#2E2F32' }}>{d.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
