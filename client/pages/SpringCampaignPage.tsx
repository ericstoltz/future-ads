import * as React from 'react';
import { Icon } from '../components/ld/Icons';
import { useAnimatedNavigate as useNavigate } from '../utils/PageTransition';
import { Button } from '../components/ld/Button';
import AppHeader from './shared/AppHeader';
import SpringCampaignDetailsCard from './campaign/spring/SpringCampaignDetailsCard';
import SpringSalesForecastCard from './campaign/spring/SpringSalesForecastCard';
import RegionsCard from './campaign/RegionsCard';
import SpringAudienceCard from './campaign/spring/SpringAudienceCard';
import ItemsCard from './campaign/ItemsCard';
import CreativeAssetsCard from './campaign/CreativeAssetsCard';
import ConfidencePanel from './campaign/ConfidencePanel';
import AskMartyPanel from './campaign/AskMartyPanel';

export default function SpringCampaignPage() {
  const navigate = useNavigate();

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: 'var(--ld-semantic-color-surface-subtle, #f8f8f8)',
      fontFamily: 'var(--ld-semantic-font-family-sans, sans-serif)',
      overflow: 'hidden',
    }}>
      <AppHeader title="Your sales campaign" onBack={() => navigate('/6-plan')} />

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
                    Zesty Paws Spring 2029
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
                  We created this cross-channel campaign to drive a{' '}
                  <strong style={{ color: '#2A8703' }}>↑18–25% Sales Lift</strong>
                  {' '}for 12 high margin products. Your ads reach shoppers at every stage of their journey across multiple media channels.
                </p>
              </div>

              <SpringCampaignDetailsCard />
              <SpringSalesForecastCard />
              <ItemsCard summaryText="12 top-selling items selected to maintain sales volume" />
              <RegionsCard />
              <SpringAudienceCard />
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
                  { bold: 'Provides a sales increase', rest: ' with highly profitable and popular items over the campaign period.' },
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
        <Button variant="secondary" size="medium" onClick={() => navigate('/6-plan')}>
          Back
        </Button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Button variant="secondary" size="medium" onClick={() => navigate('/6-plan')}>Save draft</Button>
          <Button variant="primary" size="medium" onClick={() => navigate('/6-plan')}>Save changes</Button>
        </div>
      </footer>
    </div>
  );
}
