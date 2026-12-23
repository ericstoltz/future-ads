import * as React from 'react';
import { Icon } from '../../components/ld/Icons/Icons';
import type { GoalCardData } from './goalsData';

interface GoalCardProps {
  card: GoalCardData;
  selected: boolean;
  onSelect: () => void;
  compact?: boolean;
}

export default function GoalCard({ card, selected, onSelect, compact = false }: GoalCardProps) {
  const [hovered, setHovered] = React.useState(false);

  const borderColor = selected ? '#0053E2' : 'transparent';

  return (
    <button
      onClick={onSelect}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: '100%',
        textAlign: 'left',
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 24,
        height: 120,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        border: 'none',
        outline: selected ? '3px solid #0053E2' : 'none',
        outlineOffset: -1.5,
        boxShadow: hovered && !selected
          ? 'var(--ld-semantic-elevation-200, 0 0.1875rem 0.3125rem 0.125rem #00000026, 0 -0.0625rem 0.1875rem 0 #0000001a)'
          : 'var(--ld-semantic-elevation-100, 0 1px 4px rgba(0,0,0,0.12))',
        cursor: 'pointer',
        transition: 'outline 0.15s, box-shadow 0.15s',
      }}
    >
      {/* Icon circle */}
      <div style={{
        flexShrink: 0,
        width: 52,
        height: 52,
        borderRadius: '50%',
        backgroundColor: card.iconBg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        {card.iconName === 'Rocket' ? (
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F116d257c06784382b90b8647c3ae2f60?format=webp&width=800&height=1200"
            alt="Rocket"
            width={28}
            height={28}
            style={{ objectFit: 'contain' }}
          />
        ) : card.iconName === 'Smiley' ? (
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F327f1cb0d27c4e56bb0a36eaed3399d7?format=webp&width=800&height=1200"
            alt="Marty"
            width={28}
            height={28}
            style={{ objectFit: 'contain' }}
          />
        ) : (
          <Icon name={card.iconName as any} style={{ fontSize: 24, color: card.iconColor }} />
        )}
      </div>

      {/* Content */}
      <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, flex: 1, paddingTop: 2 }}>
        <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--ld-semantic-color-text, #1A1A1A)', lineHeight: '26px', display: 'block' }}>
          {card.title}
        </span>
        <span style={{ fontSize: 16, color: 'var(--ld-semantic-color-text)', lineHeight: '24px', display: 'block' }}>
          {card.description}
        </span>
        {!compact && card.tags && card.tags.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 8px', marginTop: 4 }}>
            {card.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 14,
                  color: 'var(--ld-semantic-color-text-subtlest)',
                }}
              >
                <Icon name="ThumbUp" style={{ fontSize: 14, color: 'var(--ld-semantic-color-text-subtlest)' }} />
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </button>
  );
}
