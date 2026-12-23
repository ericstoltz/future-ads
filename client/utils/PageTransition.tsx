import * as React from 'react';
import { useNavigate } from 'react-router-dom';

const FADE_MS = 280;
const SLIDE_MS = 380;
const BG = '#F8F9FA';

type TransitionType = 'fade' | 'slide-up' | 'slide-down';

// overlay states:
//   'idle'            — off-screen below (translateY 100%), no transition
//   'slide-up'        — animating from bottom to top (translateY 0), with transition
//   'cover'           — instantly covering the screen (translateY 0), no transition
//   'slide-down'      — animating from top to bottom (translateY 100%), with transition
type OverlayState = 'idle' | 'slide-up' | 'cover' | 'slide-down';

interface Ctx {
  navigate: (to: string, type?: TransitionType) => void;
}
const TransitionCtx = React.createContext<Ctx>({ navigate: () => {} });

export function useAnimatedNavigate() {
  return React.useContext(TransitionCtx).navigate;
}

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const rawNavigate = useNavigate();
  const [fadeOpacity, setFadeOpacity] = React.useState(0);
  const [overlay, setOverlay] = React.useState<OverlayState>('idle');

  const navigate = React.useCallback((to: string, type: TransitionType = 'fade') => {
    if (type === 'slide-up') {
      setOverlay('slide-up');
      setTimeout(() => {
        rawNavigate(to);
        setOverlay('idle');
      }, SLIDE_MS);

    } else if (type === 'slide-down') {
      // 1. Instantly cover the screen with the overlay
      setOverlay('cover');
      // 2. Navigate to destination (renders underneath)
      rawNavigate(to);
      // 3. Next frame: start sliding the overlay down to reveal destination
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setOverlay('slide-down');
          setTimeout(() => setOverlay('idle'), SLIDE_MS);
        });
      });

    } else {
      setFadeOpacity(1);
      setTimeout(() => {
        rawNavigate(to);
        requestAnimationFrame(() => requestAnimationFrame(() => setFadeOpacity(0)));
      }, FADE_MS);
    }
  }, [rawNavigate]);

  const transform =
    overlay === 'slide-up'   ? 'translateY(0)'    :
    overlay === 'cover'      ? 'translateY(0)'    :
    /* slide-down / idle */    'translateY(100%)';

  const transition =
    overlay === 'slide-up'   ? `transform ${SLIDE_MS}ms cubic-bezier(0.32, 0.72, 0, 1)` :
    overlay === 'slide-down' ? `transform ${SLIDE_MS}ms cubic-bezier(0.32, 0.72, 0, 1)` :
    /* cover / idle: instant */ 'none';

  return (
    <TransitionCtx.Provider value={{ navigate }}>
      {children}

      {/* Fade overlay */}
      <div
        aria-hidden
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: BG,
          opacity: fadeOpacity,
          transition: `opacity ${FADE_MS}ms ease`,
          pointerEvents: fadeOpacity > 0.01 ? 'all' : 'none',
          zIndex: 9999,
        }}
      />

      {/* Slide overlay */}
      <div
        aria-hidden
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: '#FFFFFF',
          transform,
          transition,
          pointerEvents: overlay !== 'idle' ? 'all' : 'none',
          zIndex: 9998,
        }}
      />
    </TransitionCtx.Provider>
  );
}
