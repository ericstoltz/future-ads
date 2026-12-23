import * as React from 'react';
import { Icon } from '../../components/ld/Icons';

interface CampaignCardProps {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}

export default function CampaignCard({ title, action, children }: CampaignCardProps) {
  return (
    <div style={{
      backgroundColor: 'var(--ld-semantic-color-surface, #ffffff)',
      borderRadius: 24,
      boxShadow: 'var(--ld-semantic-elevation-100, 0 1px 4px rgba(0,0,0,0.12))',
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      gap: 0,
      overflow: 'hidden',
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        minHeight: 40,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon name="CheckCircleFill" style={{ fontSize: 16, color: 'var(--ld-semantic-color-text-accent-green, #2a8703)', flexShrink: 0 }} />
          <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--ld-semantic-color-text, #1A1A1A)' }}>{title}</span>
        </div>
        {action && <div>{action}</div>}
      </div>
      {children}
    </div>
  );
}
