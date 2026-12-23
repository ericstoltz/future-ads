import * as React from 'react';
import { Icon } from '../components/ld/Icons';
import { useAnimatedNavigate as useNavigate } from '../utils/PageTransition';
import { Button } from '../components/ld/Button';
import AppHeader from './shared/AppHeader';
import LaunchCampaignDetailsCard from './campaign/launch/LaunchCampaignDetailsCard';
import LaunchSalesForecastCard from './campaign/launch/LaunchSalesForecastCard';
import RegionsCard from './campaign/RegionsCard';
import LaunchAudienceCard from './campaign/launch/LaunchAudienceCard';
import ItemsCard from './campaign/ItemsCard';
import CreativeAssetsCard from './campaign/CreativeAssetsCard';
import ConfidencePanel from './campaign/ConfidencePanel';
import AskMartyPanel from './campaign/AskMartyPanel';
import CampaignLaunchedModal from './CampaignLaunchedModal';

const ITEM_IMAGES = [
  'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F1e77aa2130064bd394a944c97b135537',
  'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F7e7f2509b1034125bc32edcdf731976a',
  'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F1101f109f58e48f3a75635fc69de7eee',
  'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2Fa167b8225e3742899dfcdebe06fe3717?format=webp&width=200&height=200',
  'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F9d4d4bd86b0d470ca10fe59857e01173?format=webp&width=200&height=200',
  'https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2Fbcb711930dab4cdc96bf319ee60347e8?format=webp&width=200&height=200',
];

export default function LaunchCampaignPage() {
  const navigate = useNavigate();
  const [showLaunched, setShowLaunched] = React.useState(false);

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: 'var(--ld-semantic-color-surface-subtle, #f8f8f8)',
      fontFamily: 'var(--ld-semantic-font-family-sans, sans-serif)',
      overflow: 'hidden',
    }}>
      <AppHeader title="Your awareness campaign" onBack={() => navigate('/1-newsfeed', 'slide-down')} />

      <main style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{
          maxWidth: 1160,
          margin: '0 auto',
          padding: '48px 24px 48px',
        }}>
          <div style={{
            display: 'flex',
            flexDirection: 'row',
            gap: 32,
            alignItems: 'flex-start',
            justifyContent: 'center',
          }}>
            {/* Left column */}
            <div style={{
              flex: '0 0 800px',
              maxWidth: 800,
              minWidth: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}>
              {/* Page heading */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <h1 style={{
                    fontSize: 28,
                    fontWeight: 700,
                    lineHeight: 1.25,
                    margin: 0,
                    color: '#2E2F32',
                  }}>
                    Top Sellers Spring 2029
                  </h1>
                  <button style={{
                    background: 'none', border: 'none', padding: 4,
                    cursor: 'pointer', display: 'flex', alignItems: 'center',
                    color: '#74767C', flexShrink: 0,
                  }}>
                    <Icon name="Pencil" style={{ fontSize: 18 }} />
                  </button>
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.5, margin: 0, color: '#74767C' }}>
                  Review and approve each campaign now or save for later. Once approved, it'll go live on your selected channels.
                </p>
              </div>

              {/* AI banner */}
              <div style={{
                display: 'flex', alignItems: 'flex-start', gap: 10,
                padding: '14px 16px',
                backgroundColor: 'rgba(237, 233, 255, 0.45)',
                borderRadius: 12,
                border: '3px solid #ffffff',
                boxShadow: 'var(--ld-semantic-elevation-100, 0 1px 4px rgba(0,0,0,0.12))',
              }}>
                <Icon name="MagicFill" style={{ fontSize: 16, flexShrink: 0, marginTop: 3, background: 'linear-gradient(135deg, #993EF4, #3F7FCF, #00AD9F)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }} />
                <p style={{ fontSize: 16, color: '#001E60', lineHeight: 1.5, margin: 0 }}>
                  We created this cross-channel campaign to launch 15 new items and unlock a{' '}
                  <strong style={{ color: '#2A8703' }}>↑6% revenue</strong>
                  {' '}lift. Your ads reach in-market shoppers and high-intent viewers at every stage of their journey across multiple media channels.
                </p>
              </div>

              <LaunchCampaignDetailsCard />
              <LaunchSalesForecastCard />
              <ItemsCard
                summaryText="15 new items selected to unlock a ↑6% revenue lift"
                images={ITEM_IMAGES}
              />
              <RegionsCard />
              <LaunchAudienceCard />
              <CreativeAssetsCard />
            </div>

            {/* Right sidebar */}
            <div style={{
              width: 400,
              flexShrink: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              position: 'sticky',
              top: 24,
            }}>
              <ConfidencePanel
                bullets={[
                  { bold: 'Builds awareness fast', rest: ' by putting 15 new items in front of in-market shoppers and high-intent viewers.' },
                  { bold: 'Maximizes budget efficiency', rest: ' by dynamically shifting spend to the highest-performing channels.' },
                  { bold: 'Protects ROI', rest: ' by only promoting in-stock items with excellent listing quality.' },
                ]}
              />
              <AskMartyPanel />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer style={{
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 24px',
        backgroundColor: '#FFFFFF',
        borderTop: '1px solid #E3E4E5',
        zIndex: 10,
      }}>
        <Button variant="secondary" size="medium" onClick={() => navigate('/1-newsfeed', 'slide-down')}>
          Back
        </Button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Button variant="secondary" size="medium" onClick={() => navigate('/1-newsfeed', 'slide-down')}>Save draft</Button>
          <Button variant="primary" size="medium" onClick={() => setShowLaunched(true)}>Launch campaign</Button>
        </div>
      </footer>

      {showLaunched && <CampaignLaunchedModal onClose={() => setShowLaunched(false)} />}
    </div>
  );
}
