import * as React from 'react';
import { Button } from '../../components/ld/Button/Button';

const GradientSparkle = () => (
  <img
    src="https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F1c00ab48d7e84c92bd48f1a323da17fe"
    alt=""
    width={14}
    height={14}
    style={{ display: 'block', flexShrink: 0 }}
  />
);

const WarningIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
    <path d="M10.9787 9.19986L11.2965 14.9421H12.7132L13.0178 9.19986H10.9787Z" fill="#2E2F32"/>
    <path d="M11.2038 17.6979C11.4157 17.8789 11.6805 17.9694 11.9982 17.9694C12.3072 17.9694 12.5676 17.8789 12.7794 17.6979C13.0001 17.5078 13.1105 17.2454 13.1105 16.9105C13.1105 16.5938 13.0001 16.3358 12.7794 16.1367C12.5676 15.9376 12.3072 15.8381 11.9982 15.8381C11.6805 15.8381 11.4157 15.9376 11.2038 16.1367C10.992 16.3358 10.886 16.5938 10.886 16.9105C10.886 17.2454 10.992 17.5078 11.2038 17.6979Z" fill="#2E2F32"/>
    <path d="M13.2831 3.01704C12.7235 1.99367 11.2764 1.99367 10.7168 3.01704L1.68722 19.5301C1.14292 20.5255 1.85054 21.7494 2.97038 21.7494H21.0295C22.1493 21.7494 22.8569 20.5255 22.3126 19.5301L13.2831 3.01704ZM2.97038 20.256L11.9999 3.74292L21.0295 20.256H2.97038Z" fill="#2E2F32"/>
  </svg>
);

const ChevronRight = () => (
  <svg width="12" height="14" viewBox="5 2 7 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.834 8.37683L5.69175 14L5 13.2463L10.7307 8L5 2.75366L5.69175 2L11.834 7.62317C11.9398 7.71999 12 7.85671 12 8C12 8.14329 11.9398 8.28 11.834 8.37683Z" fill="#E3E4E5"/>
  </svg>
);

interface MetricProps {
  label: string;
  value: string;
  delta?: string;
  deltaColor?: string;
  ml?: number;
  mr?: number;
}

const Metric = ({ label, value, delta, deltaColor, ml, mr }: MetricProps) => (
  <div style={{
    display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2, flexShrink: 0,
    ...(ml != null ? { marginLeft: ml } : {}),
    ...(mr != null ? { marginRight: mr } : {}),
  }}>
    <span style={{ fontSize: 12, fontWeight: 400, color: '#000', lineHeight: '16px', whiteSpace: 'nowrap' }}>{label}</span>
    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      <span style={{ fontSize: 14, fontWeight: 700, color: '#000', lineHeight: '20px', whiteSpace: 'nowrap' }}>{value}</span>
      {delta && (
        <span style={{ fontSize: 11, color: deltaColor ?? '#2A8703', lineHeight: '16px', whiteSpace: 'nowrap' }}>{delta}</span>
      )}
    </div>
  </div>
);

const MetricDivider = () => (
  <div style={{ width: 1, height: 32, backgroundColor: '#E8EAED', flexShrink: 0 }} />
);

interface CampaignCardProps {
  tag: string;
  tagBg: string;
  tagColor: string;
  name: string;
  metrics: MetricProps[];
  cardStyle?: React.CSSProperties;
}

const CampaignCard = ({ tag, tagBg, tagColor, name, metrics, cardStyle }: CampaignCardProps) => (
  <div style={{
    flex: 1,
    minWidth: 0,
    padding: 16,
    border: '1px solid #E8EAED',
    borderRadius: 16,
    backgroundColor: '#FFF',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: 16,
    overflow: 'hidden',
    ...cardStyle,
  }}>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <span style={{ fontSize: 12, fontWeight: 400, color: tagColor, lineHeight: '16px', whiteSpace: 'nowrap' }}>
        {tag}
      </span>
      <span style={{ fontSize: 14, fontWeight: 700, color: '#515357', lineHeight: '20px', whiteSpace: 'nowrap' }}>{name}</span>
    </div>

    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'nowrap' }}>
      {metrics.map((m, i) => (
        <React.Fragment key={m.label}>
          {i > 0 && <MetricDivider />}
          <Metric {...m} />
        </React.Fragment>
      ))}
    </div>
  </div>
);

export default function AccessRequestsCard() {
  return (
    <div style={{ backgroundColor: '#FFFFFF', borderRadius: 16, border: '1px solid #E8EAED', overflow: 'hidden' }}>

      {/* Header */}
      <div style={{ padding: '24px 24px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ flexShrink: 0 }}><WarningIcon /></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{
              display: 'inline-flex',
              padding: '2px 8px',
              borderRadius: 4,
              backgroundColor: '#FDECEA',
              fontSize: 12,
              fontWeight: 400,
              color: '#A20C00',
              lineHeight: '16px',
              width: 'fit-content',
            }}>
              Alert
            </span>
            <div style={{ fontSize: 17, fontWeight: 700, color: '#2E2F32', lineHeight: '28px' }}>
              Shift budget from your underpacing campaign to unlock up to{' '}
              <span style={{ color: '#2A8703' }}>$6K</span>
              {' '}in sales.
            </div>
          </div>
        </div>
      </div>

      {/* Campaign comparison */}
      <div style={{ padding: '16px 24px 0' }}>
        <div style={{ display: 'flex', alignItems: 'stretch', gap: 12, paddingRight: 0 }}>
          <CampaignCard
            tag="Underperforming"
            tagBg="#FEE9E9"
            tagColor="#A20C00"
            name="Pet wellness awareness"
            cardStyle={{ paddingRight: 0 }}
            metrics={[
              { label: 'RoAS',                value: '1.3x',  delta: '↓ 3%',  deltaColor: '#EA1100', mr: 7 },
              { label: 'Impressions',          value: '12.5K', delta: '↓ 15%', deltaColor: '#EA1100', ml: 7, mr: 7 },
              { label: 'Potential sales lost', value: '$6k',                                          ml: 7 },
            ]}
          />

          <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', alignSelf: 'center', width: 'auto' }}>
            <ChevronRight />
          </div>

          <CampaignCard
            tag="Recommended"
            tagBg="#E8F5E1"
            tagColor="#1D5F02"
            name="Smart pets campaign"
            metrics={[
              { label: 'RoAS',              value: '2.3x - 4x', delta: '↑9%',  deltaColor: '#2A8703', mr: 7 },
              { label: 'Impressions',       value: '24.3K',      delta: '↑12%', deltaColor: '#2A8703', ml: 7, mr: 7 },
              { label: 'Incremental sales', value: '$7.3k',      delta: '↑9%',  deltaColor: '#2A8703', ml: 7 },
            ]}
          />
        </div>

        {/* Footer */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
          gap: 8, padding: '16px 0',
        }}>
          <button style={{
            display: 'flex', alignItems: 'center', gap: 5,
            background: 'none', border: 'none', cursor: 'pointer',
            padding: 0, fontFamily: 'inherit',
          }}>
            <GradientSparkle />
            <span style={{ fontSize: 14, color: '#2E2F32', textDecoration: 'underline' }}>Tell me more</span>
          </button>
          <Button variant="tertiary" size="small">Shift budget</Button>
        </div>
      </div>

    </div>
  );
}
