import * as React from 'react';
import { Button } from '../components/ld/Button';
import { useAnimatedNavigate as useNavigate } from '../utils/PageTransition';

export default function MediaPlanActivatedModal({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate();

  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position: 'fixed', inset: 0, zIndex: 2000,
        backgroundColor: 'rgba(0,0,0,0.35)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 24,
      }}
    >
      <div style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: '40px 40px 32px',
        width: '100%',
        maxWidth: 480,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: 16,
        fontFamily: 'var(--ld-semantic-font-family-sans, "Everyday Sans UI", sans-serif)',
        boxShadow: '0 8px 40px rgba(0,0,0,0.16)',
      }}>
        {/* Gradient checkmark circle */}
        <div style={{
          width: 80, height: 80, borderRadius: '50%',
          background: 'linear-gradient(135deg, #8B5CF6 0%, #3B82F6 50%, #06B6D4 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
            <path d="M5 12.5L9.5 17L19 8" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        {/* Heading */}
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: '#2E2F32', lineHeight: 1.3 }}>
          Media Plan Activated
        </h2>

        {/* Body */}
        <p style={{ margin: 0, fontSize: 14, color: '#4A4B4F', lineHeight: 1.6 }}>
          <strong>Zesty Paws Q3'2026</strong> Media Plan has been activated.{' '}
          <strong>Zesty Paws Allergy Relief 2029</strong> Campaign and{' '}
          <strong>Zesty Paws Spring 2029</strong>{' '}
          Campaign have been scheduled to launch April 1, 2029
        </p>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
          <Button
            variant="tertiary"
            size="medium"
            UNSAFE_style={{ borderRadius: 999, border: '1px solid #C0C3C7' }}
            onClick={() => navigate('/4-review')}
          >
            View all campaigns
          </Button>
          <Button
            variant="primary"
            size="medium"
            UNSAFE_style={{ borderRadius: 999 }}
            onClick={() => navigate('/1-newsfeed')}
          >
            Return to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
