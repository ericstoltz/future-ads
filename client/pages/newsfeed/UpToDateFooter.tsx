import * as React from 'react';

export default function UpToDateFooter() {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      padding: '24px 20px 48px', gap: 8,
    }}>
      <span style={{ fontSize: 32, lineHeight: 1 }}>🎉</span>
      <div style={{ fontSize: 16, fontWeight: 800, color: '#2E2F32', textAlign: 'center' }}>
        You're up to date.
      </div>
      <div style={{ fontSize: 12, fontWeight: 400, color: '#74767C', textAlign: 'center', lineHeight: '24px', marginTop: -3 }}>
        We'll surface new items here when the system identifies changes.
      </div>
    </div>
  );
}
