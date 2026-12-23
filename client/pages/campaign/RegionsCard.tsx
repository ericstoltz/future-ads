import * as React from 'react';
import { IconButton } from '../../components/ld/IconButton';
import { Icon } from '../../components/ld/Icons/Icons';
import CampaignCard from './CampaignCard';

function Pill({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '16px 20px',
      border: '1px solid var(--ld-semantic-color-separator, #e3e4e5)',
      borderRadius: 16,
    }}>
      {icon}
      <span style={{ fontSize: 14, color: 'var(--ld-semantic-color-text, #1A1A1A)' }}>{label}</span>
    </div>
  );
}

const flagImg = (src: string, alt: string) => (
  <img src={src} alt={alt} style={{ width: 32, height: 32, borderRadius: 1000, objectFit: 'cover', flexShrink: 0 }} />
);

export default function RegionsCard() {
  return (
    <CampaignCard
      title="Regions and retailers"
      action={
        <IconButton a11yLabel="Edit regions" variant="round" UNSAFE_style={{ width: 40, height: 40, border: '1px solid var(--ld-semantic-color-separator, #e3e4e5)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="Pencil" style={{ fontSize: 16 }} />
        </IconButton>
      }
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, paddingBottom: 20 }}>
        <Icon name="MagicFill" style={{ fontSize: 16, flexShrink: 0, marginTop: 2, background: 'linear-gradient(135deg, #993EF4, #3F7FCF, #00AD9F)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }} />
        <p style={{ fontSize: 14, color: 'var(--ld-semantic-color-text, #1A1A1A)', lineHeight: 1.43, margin: 0 }}>
          Selected regions align to projected demand across Walmart in the United States and Mexico.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
        <div style={{ gridColumn: '1 / 3', fontSize: 14, fontWeight: 700, color: 'var(--ld-semantic-color-text, #1A1A1A)', paddingBottom: 4 }}>Regions</div>
        <div style={{ gridColumn: '3 / 4', fontSize: 14, fontWeight: 700, color: 'var(--ld-semantic-color-text, #1A1A1A)', paddingBottom: 4 }}>Retailers</div>
        <Pill icon={flagImg('https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2Ff1da3babe8e5493d87c7bfaf41c39b3b?format=webp&width=40&height=40', 'USA')} label="United States" />
        <Pill icon={flagImg('https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F006552beb7ac47ee82ad667a3b6afe70?format=webp&width=40&height=40', 'Mexico')} label="Mexico" />
        <Pill icon={flagImg('https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F039f6b205a314edfa00fdbe4b48591ef?format=webp&width=40&height=40', 'Walmart')} label="Walmart" />
      </div>
    </CampaignCard>
  );
}
