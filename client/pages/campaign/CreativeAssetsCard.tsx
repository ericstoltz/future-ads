import * as React from 'react';
import { IconButton } from '../../components/ld/IconButton';
import { Icon } from '../../components/ld/Icons/Icons';
import CampaignCard from './CampaignCard';

const IMG_MOSAIC_1  = 'https://api.builder.io/api/v1/image/assets/TEMP/a9e6a1367797de87a756ed0c68343264d4bf3d74?width=436';
const IMG_MOSAIC_2  = 'https://api.builder.io/api/v1/image/assets/TEMP/a75d7458ea745f4cbf70090a77c63c7944d77719?width=286';
const IMG_MOSAIC_3A = 'https://api.builder.io/api/v1/image/assets/TEMP/95fb9cc2be05c1531fa9cf1a7aa9c59a5cb498e8?width=398';
const IMG_MOSAIC_3B = 'https://api.builder.io/api/v1/image/assets/TEMP/20c53a3c2ba8da8fd239d79b8e3189e4541ac56e?width=398';
const IMG_MOSAIC_4  = 'https://api.builder.io/api/v1/image/assets/TEMP/a1c363aff007f61617e77eeb0c6c07ffbf240ad6?width=310';

export default function CreativeAssetsCard() {
  return (
    <CampaignCard
      title="Ad creatives"
      action={
        <IconButton
          a11yLabel="Edit creative assets"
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
          <span style={{ fontSize: 14, color: '#2E2F32' }}>Automatically optimized for each shopper, channel, and ad format</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon name="ThumbUp" style={{ fontSize: 15, flexShrink: 0, color: '#2E2F32' }} />
          <span style={{ fontSize: 14, color: '#2E2F32' }}>Creatives follow brand guidelines and will be applied consistently across placements.</span>
        </div>
      </div>

      {/* Creative mosaic */}
      <div style={{ display: 'flex', gap: 12, height: 254 }}>
        {/* Col 1: tall single image */}
        <img src={IMG_MOSAIC_1} alt="Creative 1"
          style={{ flexShrink: 0, width: 218, height: '100%', objectFit: 'cover', borderRadius: 12 }} />
        {/* Col 2: tall single image */}
        <img src={IMG_MOSAIC_2} alt="Creative 2"
          style={{ flexShrink: 0, width: 143, height: '100%', objectFit: 'cover', borderRadius: 12 }} />
        {/* Col 3: two stacked images */}
        <div style={{ flexShrink: 0, width: 199, height: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <img src={IMG_MOSAIC_3A} alt="Creative 3a"
            style={{ flexShrink: 0, height: 123, width: '100%', objectFit: 'cover', borderRadius: 12 }} />
          <img src={IMG_MOSAIC_3B} alt="Creative 3b"
            style={{ flexShrink: 0, height: 119, width: '100%', objectFit: 'cover', borderRadius: 12 }} />
        </div>
        {/* Col 4: tall single image */}
        <img src={IMG_MOSAIC_4} alt="Creative 4"
          style={{ flexShrink: 0, width: 155, height: '100%', objectFit: 'cover', borderRadius: 12 }} />
      </div>
    </CampaignCard>
  );
}
