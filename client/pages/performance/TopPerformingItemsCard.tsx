import * as React from 'react';
import { MagicIcon } from './MagicIcon';
import { Button } from '../../components/ld/Button';

const PRODUCTS = [
  {
    img: 'https://api.builder.io/api/v1/image/assets/TEMP/7e303a1fbeae2358c2e01c65ed17452bfebdcade?width=142',
    name: 'Hemp element plus calming bites, 32 oz',
    campaign: 'Smart pets campaign',
    roas: '1.9', roasDelta: '↑24% YoY',
    sales: '$12.1K', salesDelta: '↑15% YoY',
  },
  {
    img: 'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F28ea664fd4bd448a87a759e50523d0a9?format=webp&width=200',
    name: 'Mobility broth booster, hi...',
    campaign: 'Smart pets campaign',
    roas: '1.9', roasDelta: '↑24% YoY',
    sales: '$8.1K', salesDelta: '↑15% YoY',
  },
  {
    img: 'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F88921cf28f144e3f97d6a53fabfb575a?format=webp&width=200',
    name: 'Vet strength calming bite...',
    campaign: 'Smart pets campaign',
    roas: '1.9', roasDelta: '↑24% YoY',
    sales: '$6.2K', salesDelta: '↑15% YoY',
  },
];

export function TopPerformingItemsCard() {
  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column',
      backgroundColor: '#FFF', borderRadius: 16,
      boxShadow: '0 -1px 2px 0 rgba(0,0,0,0.10), 0 1px 2px 1px rgba(0,0,0,0.15)',
      overflow: 'hidden', height: 594,
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px 24px 0' }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#2E2F32', margin: 0 }}>Top performing items</h2>
        <Button variant="tertiary" size="small">View all items</Button>
      </div>

      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: 16, flex: 1, justifyContent: 'center' }}>

        {/* AI insight banner */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 13 }}>
          <MagicIcon size={24} style={{ marginTop: 1 }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <p style={{ margin: 0, fontSize: 14, color: '#2E2F32', lineHeight: 1.55 }}>
              Your top items are outperforming the rest of your catalog, converting at{' '}
              <strong style={{ color: '#2A8703' }}>2.8%</strong>
              {' '}and generating over{' '}
              <strong style={{ color: '#2A8703' }}>$40K</strong>
              {' '}in attributed sales.{' '}
              <strong>More frequent use of these products in campaigns can boost traffic and sales.</strong>
            </p>
            <button style={{ background: 'none', border: 'none', padding: 0, fontSize: 14, color: '#2E2F32', textDecoration: 'underline', cursor: 'pointer', textAlign: 'left', width: 'fit-content' }}>
              View all recommendations
            </button>
          </div>
        </div>

        {/* Product rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {PRODUCTS.map((p) => (
            <div key={p.name} style={{
              display: 'flex', alignItems: 'center', gap: 16,
              padding: '8px 16px', borderRadius: 16,
              border: '1px solid #E3E4E5', backgroundColor: '#FFF',
            }}>
              {/* Product image */}
              <div style={{
                width: 95, height: 95, flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: 8, backgroundColor: '#FFF', padding: 12,
              }}>
                <img src={p.img} alt={p.name} style={{ width: 71, height: 71, objectFit: 'contain' }} />
              </div>

              {/* Name + campaign */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#000', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 173, display: 'block' }}>
                  {p.name}
                </span>
                <button style={{ background: 'none', border: 'none', padding: 0, fontSize: 14, color: '#000', textDecoration: 'underline', cursor: 'pointer', textAlign: 'left' }}>
                  {p.campaign}
                </button>
              </div>

              {/* Metrics */}
              <div style={{ display: 'flex', gap: 24, flexShrink: 0 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span style={{ fontSize: 12, color: '#000' }}>RoAS</span>
                  <span style={{ fontSize: 16, fontWeight: 700, color: '#2E2F32' }}>{p.roas}</span>
                  <span style={{ fontSize: 12, color: '#2A8703' }}>{p.roasDelta}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span style={{ fontSize: 12, color: '#000' }}>Attr.sales</span>
                  <span style={{ fontSize: 16, fontWeight: 700, color: '#2E2F32' }}>{p.sales}</span>
                  <span style={{ fontSize: 12, color: '#2A8703' }}>{p.salesDelta}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
