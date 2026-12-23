import * as React from 'react';
import { useAnimatedNavigate as useNavigate } from '../utils/PageTransition';
import { Button } from '../components/ld/Button';
import { IconButton } from '../components/ld/IconButton';
import { Icon } from '../components/ld/Icons';
import { Radio } from '../components/ld/Radio';
import { Select } from '../components/ld/Select';
import { TextField } from '../components/ld/TextField';
import AppHeader from './shared/AppHeader';
import './MediaPlanPage.css';

const SPARK_BLUE = '#0071DC';

function SectionCard({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      backgroundColor: '#FFFFFF',
      borderRadius: 16,
      border: '1px solid #E3E4E5',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
    }}>
      {children}
    </div>
  );
}

function SectionHeader({ title, onEdit }: { title: string; onEdit?: () => void }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <span style={{ fontSize: 'var(--ld-semantic-font-size-body-large, 16px)', fontWeight: 700, color: 'var(--ld-semantic-color-text, #2E2F32)' }}>{title}</span>
      {onEdit && (
        <IconButton a11yLabel="Edit" onClick={onEdit} variant="round" size="small" UNSAFE_style={{ border: '1px solid #C5C7CC', borderRadius: '50%' }}>
          <Icon name="Pencil" />
        </IconButton>
      )}
    </div>
  );
}

function GoalSubCard({
  icon, title, description, kpiLabel, kpiValue, targetLabel, targetValue,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  kpiLabel: string;
  kpiValue: string;
  targetLabel: string;
  targetValue: string;
}) {
  return (
    <div style={{
      border: '1px solid #E3E4E5',
      borderRadius: 12,
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <div style={{
          width: 40, height: 40, borderRadius: '50%',
          backgroundColor: '#F2F3F4',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          {icon}
        </div>
        <div>
          <div style={{ fontSize: 'var(--ld-semantic-font-size-body-large, 16px)', fontWeight: 700, color: 'var(--ld-semantic-color-text, #2E2F32)' }}>{title}</div>
          <div style={{ fontSize: 14, color: 'var(--ld-semantic-color-text-subtle, #74767C)', marginTop: 2 }}>{description}</div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Select label={kpiLabel} value={kpiValue} onChange={() => {}} size="small">
          <option value={kpiValue}>{kpiValue}</option>
        </Select>
        <TextField label={targetLabel} value={targetValue} onChange={() => {}} size="small" leadingIcon={<span style={{ color: '#74767C' }}>$</span>} />
      </div>
    </div>
  );
}

export default function MediaPlanPage() {
  const navigate = useNavigate();
  const [businessOutcome, setBusinessOutcome] = React.useState<string>('penetration');

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#F8F9FA',
      fontFamily: 'var(--ld-semantic-font-family-sans, sans-serif)',
      overflow: 'hidden',
    }}>
      <AppHeader title="Create media plan" showBack={false} onClose={() => navigate('/media-planning', 'slide-down')} />

      <main style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{
          maxWidth: 800,
          margin: '0 auto',
          padding: '48px 24px 80px',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}>
          {/* Page intro */}
          <div style={{ marginBottom: 8 }}>
            <h1 style={{ fontSize: 28, fontWeight: 700, color: 'var(--ld-semantic-color-text, #2E2F32)', margin: '0 0 8px' }}>
              Define your business goals
            </h1>
            <p style={{ fontSize: 15, color: 'var(--ld-semantic-color-text-subtle, #74767C)', margin: 0, lineHeight: 1.5 }}>
              Tell us your objectives and constraints, and we'll recommend the right channel mix, audience strategy, and budget allocation.
            </p>
          </div>

          {/* Business outcome */}
          <SectionCard>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 'var(--ld-semantic-font-size-body-large, 16px)', fontWeight: 700, color: 'var(--ld-semantic-color-text, #2E2F32)' }}>
                What business outcome do you want to achieve?
              </span>
              <span style={{ fontSize: 14, color: 'var(--ld-semantic-color-text-subtle, #74767C)' }}>
                Choose the primary outcome you want to optimize for, such as sales, awareness, or customer acquisition.
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 4 }}>
              <Radio
                name="business-outcome"
                label="Grow revenue"
                value="revenue"
                checked={businessOutcome === 'revenue'}
                onChange={() => setBusinessOutcome('revenue')}
              />
              <Radio
                name="business-outcome"
                label="Grow category penetration"
                value="penetration"
                checked={businessOutcome === 'penetration'}
                onChange={() => setBusinessOutcome('penetration')}
              />
              <Radio
                name="business-outcome"
                label="Enter a business goal"
                value="custom"
                checked={businessOutcome === 'custom'}
                onChange={() => setBusinessOutcome('custom')}
              />
            </div>
          </SectionCard>

          {/* Campaign goal */}
          <SectionCard>
            <SectionHeader title="Campaign goal" onEdit={() => {}} />
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
              <Icon name="MagicFill" style={{ fontSize: 16, color: '#6212B2', flexShrink: 0, marginTop: 2 }} />
              <span style={{ fontSize: 14, color: 'var(--ld-semantic-color-text, #2E2F32)', lineHeight: 1.5 }}>
                To grow category penetration, we recommend focusing on <strong>increasing sales</strong> and <strong>acquiring new customers.</strong>
              </span>
            </div>

            <GoalSubCard
              icon={<Icon name="DollarCircle" size="medium" />}
              title="Increase sales"
              description="Maximize sales and increase revenue for your items right away."
              kpiLabel="Primary KPI"
              kpiValue="Total sales"
              targetLabel="Target sales"
              targetValue="30,000"
            />

            <GoalSubCard
              icon={<Icon name="Eye" size="medium" />}
              title="Acquire new customers"
              description="Reach shoppers who are likely to buy from your brand for the first time."
              kpiLabel="Primary KPI"
              kpiValue="New-to-brand ROAS"
              targetLabel="New-to-brand ROAS"
              targetValue="3.5X"
            />
          </SectionCard>

          {/* Brands and categories */}
          <SectionCard>
            <SectionHeader title="Brands and categories" onEdit={() => {}} />
            <p style={{ fontSize: 14, color: 'var(--ld-semantic-color-text-subtle, #74767C)', margin: 0, lineHeight: 1.5 }}>
              Add brands or categories to personalize recommendations, forecasts, and media strategies.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '6px 12px', borderRadius: 999,
                border: '1px solid #E3E4E5', backgroundColor: '#F8F9FA',
                fontSize: 14, color: 'var(--ld-semantic-color-text, #2E2F32)',
              }}>
                <img src="https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F47267e0a7af64c65a90f364e573763e6?format=webp&width=800&height=1200" alt="Zesty Paws" style={{ height: 20, width: 'auto', objectFit: 'contain' }} />
                Zesty Paws
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: '#74767C', lineHeight: 1, fontSize: 16 }}>×</button>
              </span>
            </div>
          </SectionCard>

          {/* Other preferences */}
          <SectionCard>
            <div>
              <div style={{ fontSize: 'var(--ld-semantic-font-size-body-large, 16px)', fontWeight: 700, color: 'var(--ld-semantic-color-text, #2E2F32)', marginBottom: 4 }}>Other preferences</div>
              <p style={{ fontSize: 14, color: 'var(--ld-semantic-color-text-subtle, #74767C)', margin: 0, lineHeight: 1.5 }}>
                Help us personalize your recommended media strategy with optional audience, channel, and targeting preferences.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['Flight time', 'Budget plan'].map((label) => (
                <Button key={label} variant="tertiary" size="small"
                  leading={<Icon name="Plus" />}
                  UNSAFE_style={{ borderRadius: 999, border: '1px solid #C0C3C7', fontWeight: 700 }}
                >
                  {label}
                </Button>
              ))}
              <Button variant="tertiary" size="small"
                leading={<Icon name="CloudUpload" />}
                UNSAFE_style={{ borderRadius: 999, border: '1px solid #C0C3C7', fontWeight: 700 }}
              >
                Reference material
              </Button>
            </div>
          </SectionCard>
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
        <Button variant="primary" size="medium" onClick={() => navigate('/3-generation?dest=/3-select-plan')}>Generate plans</Button>
      </footer>
    </div>
  );
}
