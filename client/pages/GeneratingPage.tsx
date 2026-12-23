import * as React from 'react';
import { useAnimatedNavigate as useNavigate } from '../utils/PageTransition';
import { useLocation } from 'react-router-dom';

const STEPS = [
  { id: 1, label: 'Reviewing your business goal' },
  { id: 2, label: 'Analyzing sales and category benchmarks' },
  { id: 3, label: 'Optimizing item details for visibility' },
  { id: 4, label: "Setting up Walmart, Sam's Club, and Intl." },
  { id: 5, label: 'Selecting channels and placements' },
  { id: 6, label: 'Generating creative assets' },
  { id: 7, label: 'Finalizing draft campaign' },
];

type StepState = 'done' | 'active' | 'pending';

// Each step completes at this global progress %
const THRESHOLDS = [14, 28, 43, 57, 71, 85, 100];

export default function GeneratingPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const dest = new URLSearchParams(location.search).get('dest') || '/6-plan';
  const [progress, setProgress] = React.useState(0);
  const [done, setDone] = React.useState(false);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); setDone(true); return 100; }
        return Math.min(p + 4, 100);
      });
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Auto-proceed to the destination page after reaching 100%
  React.useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => navigate(dest), 500);
    return () => clearTimeout(t);
  }, [done, navigate, dest]);

  // Per-step fill %: 0-100 within that step's own range
  const stepFills = STEPS.map((_, i) => {
    const lo = i === 0 ? 0 : THRESHOLDS[i - 1];
    const hi = THRESHOLDS[i];
    if (progress >= hi) return 100;
    if (progress <= lo) return 0;
    return Math.round(((progress - lo) / (hi - lo)) * 100);
  });

  const stepStates: StepState[] = STEPS.map((_, i) => {
    if (progress >= THRESHOLDS[i]) return 'done';
    if (progress >= (i === 0 ? 0 : THRESHOLDS[i - 1])) return 'active';
    return 'pending';
  });

  const radius = 74;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress / 100);

  return (
    <div
      onClick={done ? () => navigate(dest) : undefined}
      style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F8F9FA',
        fontFamily: 'var(--ld-semantic-font-family-sans, sans-serif)',
        cursor: done ? 'pointer' : 'default',
      }}
    >
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 24,
        textAlign: 'center',
        width: 360,
      }}>
        {/* Big ring */}
        <div style={{ position: 'relative', width: 160, height: 160 }}>
          <svg width="160" height="160" viewBox="0 0 160 160" style={{ display: 'block' }}>
            <defs>
              <linearGradient id="ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%"   stopColor="#993EF4" />
                <stop offset="50%"  stopColor="#3F7FCF" />
                <stop offset="100%" stopColor="#00AD9F" />
              </linearGradient>
            </defs>
            <circle cx="80" cy="80" r={radius} fill="none" stroke="#E3E4E5" strokeWidth="12" />
            <circle
              cx="80" cy="80" r={radius} fill="none"
              stroke="url(#ring-grad)" strokeWidth="12" strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 80 80)"
              style={{ transition: 'stroke-dashoffset 0.2s ease' }}
            />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{
              fontSize: 28, fontWeight: 400, lineHeight: 1,
              background: 'linear-gradient(135deg, #993EF4, #3F7FCF, #00AD9F)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              {progress}%
            </span>
          </div>
        </div>

        {/* Heading */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <h1 style={{ fontSize: 18, fontWeight: 700, color: 'var(--ld-semantic-color-text, #1A1A1A)', margin: 0 }}>
            {done ? 'Your campaign is ready!' : 'Generating draft plan'}
          </h1>
          <p style={{ fontSize: 14, color: 'var(--ld-semantic-color-text, #1A1A1A)', lineHeight: 1.6, margin: 0 }}>
            We're using your goals, performance, benchmarks, and Walmart Intelligence to generate your campaign
          </p>
        </div>

        {/* Step list */}
        <div style={{ display: 'flex', justifyContent: 'center', width: '100%', marginTop: 16 }}>
          <div style={{ display: 'flex', flexDirection: 'column', width: 'fit-content', textAlign: 'left' }}>
            {STEPS.map((step, i) => (
              <StepRow
                key={step.id}
                label={step.label}
                state={stepStates[i]}
                isLast={i === STEPS.length - 1}
                stepFill={stepFills[i]}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const GREEN = '#2A8703';
const RING_R = 8;
const RING_CIRC = 2 * Math.PI * RING_R;

function StepRow({ label, state, isLast, stepFill }: {
  label: string;
  state: StepState;
  isLast: boolean;
  stepFill: number; // 0-100 within this step
}) {
  // Show checkmark only after the fill animation finishes (ring transition = 0.2s)
  const [checkVisible, setCheckVisible] = React.useState(false);
  React.useEffect(() => {
    if (state === 'done') {
      const t = setTimeout(() => setCheckVisible(true), 220);
      return () => clearTimeout(t);
    } else {
      setCheckVisible(false);
    }
  }, [state]);

  const fill = state === 'done' ? 100 : state === 'active' ? stepFill : 0;
  const dashOffset = RING_CIRC * (1 - fill / 100);
  const showRing = state !== 'pending';

  return (
    <div style={{ display: 'flex', gap: 10 }}>
      {/* Ring + connector column */}
      <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ width: 20, height: 20, flexShrink: 0 }}>
          <svg width="20" height="20" viewBox="0 0 20 20">
            {/* Track ring */}
            <circle cx="10" cy="10" r={RING_R} stroke="#E3E4E5" strokeWidth="2" fill="none" />
            {/* Filled arc */}
            {showRing && (
              <circle
                cx="10" cy="10" r={RING_R}
                stroke={GREEN}
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={RING_CIRC}
                strokeDashoffset={dashOffset}
                transform="rotate(-90 10 10)"
                style={{ transition: 'stroke-dashoffset 0.2s ease' }}
              />
            )}
            {/* Checkmark: only visible after ring is fully filled */}
            {checkVisible && (
              <path
                d="M6 10.5L8.5 13L14 7.5"
                stroke={GREEN}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            )}
          </svg>
        </div>
        {!isLast && (
          <div style={{
            width: 1,
            flex: 1,
            minHeight: 20,
            backgroundColor: state === 'done' ? GREEN : '#E3E4E5',
            transition: 'background-color 0.5s ease',
          }} />
        )}
      </div>

      {/* Label */}
      <span style={{
        fontSize: 14,
        lineHeight: 1.4,
        color: state === 'pending' ? '#74767C' : '#1A1A1A',
        paddingBottom: isLast ? 0 : 16,
        paddingTop: 2,
        transition: 'color 0.3s ease',
      }}>
        {label}
      </span>
    </div>
  );
}
