import * as React from 'react';
import { Button } from '../../components/ld/Button/Button';

const NotebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
    <path fillRule="evenodd" clipRule="evenodd" d="M19.5004 1.5C20.2692 1.5 20.9036 2.07943 20.9903 2.82515L21.0004 3V21C21.0004 21.7689 20.4209 22.4032 19.6752 22.4899L19.5004 22.5H4.50037C3.73151 22.5 3.09716 21.9206 3.01046 21.1749L3.00037 21V3C3.00037 2.23114 3.57979 1.5968 4.32551 1.5101L4.50037 1.5H19.5004ZM19.5004 3H7.50037V21H19.5004V3ZM6.00037 3H4.50037V21H6.00037V3ZM17.2504 9C17.6644 9 18.0004 9.336 18.0004 9.75C18.0004 10.118 17.7349 10.4244 17.3851 10.4879L17.2504 10.5H9.75037C9.33637 10.5 9.00037 10.164 9.00037 9.75C9.00037 9.382 9.26585 9.07563 9.61561 9.01209L9.75037 9H17.2504ZM17.2504 6C17.6644 6 18.0004 6.336 18.0004 6.75C18.0004 7.118 17.7349 7.42437 17.3851 7.48791L17.2504 7.5H9.75037C9.33637 7.5 9.00037 7.164 9.00037 6.75C9.00037 6.382 9.26585 6.07563 9.61561 6.01209L9.75037 6H17.2504Z" fill="#2E2F32"/>
  </svg>
);

const LESSONS = [
  {
    thumb: 'https://api.builder.io/api/v1/image/assets/TEMP/fb4eaa75bb5e8a14be45103f676f65768d2bf787?width=550',
    label: 'How to maximize Sponsored RoAS',
    duration: '4:32',
  },
  {
    thumb: 'https://api.builder.io/api/v1/image/assets/TEMP/b09ef22487eeb591fce0be91db77a71ae0db7e62?width=550',
    label: 'Audience targeting best practices',
    duration: '6:15',
  },
  {
    thumb: 'https://api.builder.io/api/v1/image/assets/TEMP/31601c227e38d09b56e6ac3fd63c2689aa6c36cb?width=550',
    label: 'Building a full-funnel media strategy',
    duration: '8:47',
  },
];

export default function AcademyCarousel() {
  return (
    <div style={{ backgroundColor: '#FFFFFF', borderRadius: 12, border: '1px solid #E8EAED', overflow: 'hidden' }}>

      {/* Header — matches other card header pattern */}
      <div style={{ padding: '16px 24px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <NotebookIcon />
          <div>
            <div style={{ fontSize: 12, color: '#74767C', lineHeight: '16px', marginBottom: 2 }}>
              Learn from Walmart Connect experts
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#2E2F32', lineHeight: '23px' }}>
              Short form guides to help you get more campaigns
            </div>
          </div>
        </div>
      </div>

      {/* Video cards */}
      <div style={{ padding: '0 24px', display: 'flex', gap: 8 }}>
        {LESSONS.map((l, i) => (
          <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8, cursor: 'pointer' }}>
            {/* Thumbnail */}
            <div style={{ position: 'relative', borderRadius: 9, overflow: 'hidden' }}>
              <img
                src={l.thumb}
                alt={l.label}
                style={{ width: '100%', aspectRatio: '133/74', objectFit: 'cover', display: 'block' }}
              />
              {/* Dark overlay */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'rgba(0,0,0,0.25)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {/* Play button — filled white circle */}
                <div style={{
                  width: 44, height: 44, borderRadius: '50%',
                  backgroundColor: 'rgba(255,255,255,0.95)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <svg width="13" height="15" viewBox="0 0 13 15" fill="#0053E2">
                    <path d="M1 1l11 6.5L1 14V1z"/>
                  </svg>
                </div>
              </div>
              {/* Duration badge */}
              <div style={{
                position: 'absolute', bottom: 6, right: 8,
                backgroundColor: 'rgba(0,0,0,0.7)',
                borderRadius: 4, padding: '2px 6px',
                fontSize: 11, fontWeight: 600, color: '#FFF',
              }}>
                {l.duration}
              </div>
            </div>
            {/* Title */}
            <div style={{ fontSize: 12, fontWeight: 700, color: '#515357', lineHeight: '20px' }}>
              {l.label}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{ marginTop: 20 }}>
        <div style={{ height: 1, backgroundColor: '#E8EAED', margin: '0 0' }} />
        <div style={{
          display: 'flex', justifyContent: 'flex-end',
          padding: '12px 24px',
        }}>
          <Button variant="tertiary" size="small">Learn more</Button>
        </div>
      </div>

    </div>
  );
}
