import * as React from 'react';
import { Icon } from '../../components/ld/Icons';
import { Tag } from '../../components/ld/Tag/Tag';

const DEFAULT_BULLETS = [
  { bold: 'Leverages strong seasonal demand', rest: ' from highly involved pet owners.' },
  { bold: 'Maximizes budget efficiency', rest: ' by dynamically shifting spend to the highest-performing channels.' },
  { bold: 'Protects ROI', rest: ' by only promoting in-stock items with excellent listing quality.' },
];

const CHECKLIST = [
  'Campaign Details',
  'Sales forecast and channel mix',
  'Regions and retailers',
  'Target audiences',
  'Advertised items',
  'Creative assets',
];

type ConfidenceBullet = { bold: string; rest: string };

type ConfidencePanelProps = {
  bullets?: ConfidenceBullet[];
};

export default function ConfidencePanel({ bullets }: ConfidencePanelProps) {
  const items = bullets && bullets.length > 0 ? bullets : DEFAULT_BULLETS;
  return (
    <div style={{
      borderRadius: 24,
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      gap: 0,
      backgroundColor: 'var(--ld-semantic-color-surface, #ffffff)',
      boxShadow: 'var(--ld-semantic-elevation-100, 0 1px 4px rgba(0,0,0,0.12))',
    }}>
      {/* Section 1: Confidence badge + title + subtitle */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12, paddingBottom: 20 }}>
        <Tag color="positive" variant="tertiary">High confidence</Tag>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--ld-semantic-color-text, #1A1A1A)' }}>
            Plan confidence: High
          </span>
          <p style={{ fontSize: 14, color: 'var(--ld-semantic-color-text, #1A1A1A)', lineHeight: 1.43, margin: 0 }}>
            Likely to meet your goal based on similar campaigns.
          </p>
        </div>
      </div>

      <div style={{ height: 1, backgroundColor: 'var(--ld-semantic-color-separator, #e3e4e5)', margin: '0 0 20px' }} />

      {/* Section 2: Benefit bullets with ThumbUp icons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingBottom: 20 }}>
        {items.map((b) => (
          <div key={b.bold} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
            <Icon
              name="ThumbUp"
              style={{ fontSize: 16, color: 'var(--ld-semantic-color-text-accent-green, #2a8703)', flexShrink: 0, marginTop: 2 }}
            />
            <span style={{ fontSize: 14, color: 'var(--ld-semantic-color-text, #1A1A1A)', lineHeight: 1.43 }}>
              <strong>{b.bold}</strong>{b.rest}
            </span>
          </div>
        ))}
      </div>

      {/* Section 3: Section checklist — hidden but preserved */}
      <div style={{ display: 'none' }}>
        <div style={{ height: 1, backgroundColor: 'var(--ld-semantic-color-separator, #e3e4e5)', margin: '0 0 20px' }} />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {CHECKLIST.map((item, i) => {
            const isLast = i === CHECKLIST.length - 1;
            return (
              <div key={item} style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Icon
                    name="CheckCircle"
                    style={{ fontSize: 16, color: 'var(--ld-semantic-color-text-accent-green, #2a8703)', flexShrink: 0 }}
                  />
                  <span style={{ fontSize: 14, lineHeight: '20px', color: 'var(--ld-semantic-color-text, #1A1A1A)' }}>
                    {item}
                  </span>
                </div>
                {!isLast && (
                  <div style={{ width: 1, height: 12, backgroundColor: '#E3E4E5', marginLeft: 8, marginTop: 2, marginBottom: 2 }} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
