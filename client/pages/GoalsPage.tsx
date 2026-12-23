import * as React from 'react';
import { useAnimatedNavigate as useNavigate } from '../utils/PageTransition';
import { Button } from '../components/ld/Button';
import GoalCard from './goals/GoalCard';
import { GOAL_CARDS, MORE_WAYS_CARDS } from './goals/goalsData';
import AppHeader from './shared/AppHeader';

export default function GoalsPage() {
  const navigate = useNavigate();
  const [selectedGoal, setSelectedGoal] = React.useState<string | null>(null);

  function handleSelect(id: string) {
    if (id === 'increase-sales') {
      navigate('/3-generation?dest=/4-review-spring');
      return;
    }
    setSelectedGoal(selectedGoal === id ? null : id);
  }

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#F8F9FA',
      fontFamily: 'var(--ld-semantic-font-family-sans, sans-serif)',
      overflow: 'hidden',
    }}>
      <AppHeader title="Select goals" showBack={false} onClose={() => navigate('/1-newsfeed', 'slide-down')} />

      <main style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{
          maxWidth: 848,
          margin: '0 auto',
          padding: '56px 0',
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
        }}>
          {/* Intro */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <h1 style={{ fontSize: 32, fontWeight: 700, color: 'var(--ld-semantic-color-text, #2E2F32)', lineHeight: '40px', margin: 0 }}>
              What do you want to achieve?
            </h1>
            <p style={{ fontSize: 16, color: 'var(--ld-semantic-color-text, #1A1A1A)', lineHeight: '24px', margin: 0 }}>
              Pick a goal, we'll draft a ready-to-run campaign for you.
            </p>
          </div>

          {/* Primary goals */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <p style={{
              color: 'var(--ld-semantic-color-text-subtlest)',
              fontFamily: 'var(--ld-semantic-font-heading-medium-family)',
              fontSize: 'var(--ld-semantic-font-heading-medium-size-b-l, 1.5rem)',
              fontStyle: 'normal',
              fontWeight: 300,
              lineHeight: 'var(--ld-semantic-font-heading-medium-line-height-b-l, 2.25rem)',
              fontKerning: 'none',
              fontFeatureSettings: "'liga' off",
              margin: 0,
            }}>
              Start with a goal
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {GOAL_CARDS.map((card) => (
                <GoalCard
                  key={card.id}
                  card={card}
                  selected={selectedGoal === card.id}
                  onSelect={() => handleSelect(card.id)}
                />
              ))}
            </div>
          </div>

          {/* More ways */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <p style={{
              color: 'var(--ld-semantic-color-text-subtlest)',
              fontFamily: 'var(--ld-semantic-font-heading-medium-family)',
              fontSize: 'var(--ld-semantic-font-heading-medium-size-b-l, 1.5rem)',
              fontStyle: 'normal',
              fontWeight: 300,
              lineHeight: 'var(--ld-semantic-font-heading-medium-line-height-b-l, 2.25rem)',
              fontKerning: 'none',
              fontFeatureSettings: "'liga' off",
              margin: 0,
            }}>
              More ways to start
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {MORE_WAYS_CARDS.map((card) => (
                <GoalCard
                  key={card.id}
                  card={card}
                  selected={selectedGoal === card.id}
                  onSelect={() => handleSelect(card.id)}
                  compact
                />
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer style={{
        flexShrink: 0,
        height: 88,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        padding: '0 24px',
        backgroundColor: '#FFFFFF',
        borderTop: '1px solid #E3E4E5',
        zIndex: 10,
      }}>
        <Button
          variant="primary"
          size="medium"
          onClick={() => navigate('/3-generation')}
          disabled={!selectedGoal}
          style={{ boxShadow: 'var(--ld-semantic-elevation-100, 0 0.0625rem 0.125rem 0.0625rem #00000026, 0 -0.0625rem 0.125rem 0 #0000001a)' }}
        >
          Continue
        </Button>
      </footer>
    </div>
  );
}
