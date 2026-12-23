import * as React from 'react';
import { IconButton } from '../../components/ld/IconButton';
import { Icon } from '../../components/ld/Icons/Icons';
import CampaignCard from './CampaignCard';

const PRODUCT_IMAGES: Record<number, string> = {
  0: 'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2Fb984c510ec1d42d2b994ee2bbf1a5810?format=webp&width=200&height=200',
  1: 'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F28ea664fd4bd448a87a759e50523d0a9?format=webp&width=200&height=200',
  2: 'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F88921cf28f144e3f97d6a53fabfb575a?format=webp&width=200&height=200',
  3: 'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2Fa167b8225e3742899dfcdebe06fe3717?format=webp&width=200&height=200',
  4: 'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F9d4d4bd86b0d470ca10fe59857e01173?format=webp&width=200&height=200',
  5: 'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2Fbcb711930dab4cdc96bf319ee60347e8?format=webp&width=200&height=200',
};

type ItemsCardProps = {
  summaryText?: string;
  images?: string[];
  qualityLabel?: string;
};

export default function ItemsCard({ summaryText, images, qualityLabel }: ItemsCardProps) {
  const summary = summaryText || '8 top selling items selected to grow brand awareness';
  const tiles = images && images.length > 0 ? images : Object.values(PRODUCT_IMAGES);
  return (
    <CampaignCard
      title="Advertised items"
      action={
        <IconButton
          a11yLabel="Edit items"
          variant="round"
          UNSAFE_style={{ width: 40, height: 40, border: '1px solid #E3E4E5', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <Icon name="Pencil" style={{ fontSize: 16 }} />
        </IconButton>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: '12px 0 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon name="MagicFill" style={{ fontSize: 15, flexShrink: 0, background: 'linear-gradient(135deg, #993EF4, #3F7FCF, #00AD9F)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }} />
          <span style={{ fontSize: 14, color: '#2E2F32' }}>{summary}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon name="Medal" style={{ fontSize: 15, flexShrink: 0, color: '#2E2F32' }} />
          <span style={{ fontSize: 14, color: '#2E2F32' }}>{qualityLabel || '100/100 Overall Listing Quality.'}</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 10 }}>
        {tiles.slice(0, 6).map((src, i) => (
          <div key={i} style={{
            border: '1px solid #E3E4E5',
            borderRadius: 12,
            aspectRatio: '1/1',
            padding: 6,
            backgroundColor: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <img src={src} alt="Product" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
        ))}
        <div style={{
          border: '1px solid #E3E4E5',
          borderRadius: 12,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          aspectRatio: '1/1',
          cursor: 'pointer',
          backgroundColor: '#FFFFFF',
        }}>
          <span style={{ fontSize: 13, color: '#2E2F32', textDecoration: 'underline', textAlign: 'center' }}>Show all</span>
        </div>
      </div>
    </CampaignCard>
  );
}
