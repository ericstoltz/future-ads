import * as React from 'react';
import { useAnimatedNavigate as useNavigate } from '../utils/PageTransition';
import { Button } from '../components/ld/Button';
import LeftNav from './newsfeed/LeftNav';
import Masthead from './newsfeed/Masthead';
import PerformanceBanner from './newsfeed/PerformanceBanner';
import DailyUpdateCard from './newsfeed/DailyUpdateCard';
import AccessRequestsCard from './newsfeed/AccessRequestsCard';
import AudienceExpansionCard from './newsfeed/AudienceExpansionCard';
import LaunchCatalogCard from './newsfeed/LaunchCatalogCard';
import MediaPlanScaleCard from './newsfeed/MediaPlanScaleCard';
import CreativeRefreshCard from './newsfeed/CreativeRefreshCard';
import ConnectedTVCard from './newsfeed/ConnectedTVCard';
import AcademyCarousel from './newsfeed/AcademyCarousel';
import UpToDateFooter from './newsfeed/UpToDateFooter';

export default function NewsfeedPage() {
  const navigate = useNavigate();

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'var(--ld-semantic-font-family-sans, "Everyday Sans UI", Inter, "Helvetica Neue", sans-serif)',
      backgroundColor: '#F5F6F8',
    }}>
      {/* Full-width top nav */}
      <Masthead />

      {/* Left nav + scrollable content below the top nav */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'row', overflow: 'hidden', minHeight: 0, position: 'relative' }}>
        <LeftNav />

        <div style={{ flex: 1, overflowY: 'auto', borderRadius: 16 }}>
          <div style={{ maxWidth: 760, margin: '0 auto', padding: '40px 20px 0' }}>

            {/* Greeting */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
              <h1 style={{ fontSize: 24, fontWeight: 700, lineHeight: '36px', color: '#2E2F32', margin: 0 }}>Hi Lena!</h1>
              <Button variant="primary" size="small" onClick={() => navigate('/7-goal', 'slide-up')}>
                Create campaign
              </Button>
            </div>

            {/* Feed — order matches the Figma screenshot */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <PerformanceBanner />
              <DailyUpdateCard />
              <AccessRequestsCard />
              <AudienceExpansionCard />
              <LaunchCatalogCard />
              <MediaPlanScaleCard />
              <CreativeRefreshCard />
              <ConnectedTVCard />
              <AcademyCarousel />
              <UpToDateFooter />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
