import * as React from 'react';
import { IconButton } from '../../components/ld/IconButton/IconButton';

interface AppHeaderProps {
  title: string;
  onBack?: () => void;
  onClose?: () => void;
  showBack?: boolean;
}

export default function AppHeader({ title, onBack, onClose, showBack = true }: AppHeaderProps) {
  return (
    <header style={{
      height: 48,
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 8px',
      backgroundColor: 'var(--ld-semantic-color-surface, #ffffff)',
      borderBottom: '1px solid var(--ld-semantic-color-separator, #e3e4e5)',
      zIndex: 10,
      position: 'relative',
    }}>
      {/* Left: back button (optional) */}
      <div style={{ width: 40 }}>
        {showBack && (
          <IconButton a11yLabel="Go back" onClick={onBack} variant="round">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4.06072 11.249L9.53033 5.77941L8.46967 4.71875L1.71967 11.4688C1.42678 11.7616 1.42678 12.2365 1.71967 12.5294L8.46967 19.2794L9.53033 18.2188L4.0606 12.749H22.5V11.249H4.06072Z" fill="#2E2F32"/>
            </svg>
          </IconButton>
        )}
      </div>

      {/* Center: truly centered title */}
      <span style={{
        position: 'absolute',
        left: '50%',
        transform: 'translateX(-50%)',
        fontSize: 18,
        fontWeight: 700,
        color: 'var(--ld-semantic-color-text, #2E2F32)',
        whiteSpace: 'nowrap',
      }}>
        {title}
      </span>

      {/* Right: Marty logo + close */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <img
          src="https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F327f1cb0d27c4e56bb0a36eaed3399d7?format=webp&width=800&height=1200"
          alt="Marty"
          width={24}
          height={24}
          style={{ objectFit: 'contain' }}
        />
        <IconButton a11yLabel="Close" variant="round" size="medium" onClick={onClose ?? onBack}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </IconButton>
      </div>
    </header>
  );
}
