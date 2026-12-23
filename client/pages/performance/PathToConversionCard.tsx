import * as React from 'react';
import { MagicIcon } from './MagicIcon';
import { Button } from '../../components/ld/Button';

const SearchIcon = ({ color = '#330060', bg = '#F2E4FC', border = '#AC72F6' }) => (
  <div style={{ width: 32, height: 32, borderRadius: 999, border: `1px solid ${border}`, backgroundColor: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path fillRule="evenodd" clipRule="evenodd" d="M6.5 1C9.53757 1 12 3.46243 12 6.5C12 7.83875 11.5217 9.06578 10.7266 10.0195L14.8536 14.1464C15.0488 14.3417 15.0488 14.6583 14.8536 14.8536C14.68 15.0271 14.4106 15.0464 14.2157 14.9114L14.1464 14.8536L10.0195 10.7266C9.06578 11.5217 7.83875 12 6.5 12C3.46243 12 1 9.53757 1 6.5C1 3.46243 3.46243 1 6.5 1ZM6.5 2C4.01472 2 2 4.01472 2 6.5C2 8.98528 4.01472 11 6.5 11C8.98528 11 11 8.98528 11 6.5C11 4.01472 8.98528 2 6.5 2Z" fill={color} />
    </svg>
  </div>
);

const HandIcon = () => (
  <div style={{ width: 32, height: 32, borderRadius: 999, border: '1px solid #8F8F8F', backgroundColor: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M6.5 1C5.67773 1 5 1.67773 5 2.5V8.40625L4.67188 8.0625L4.54688 7.95312C3.9707 7.37695 3.0293 7.37695 2.45313 7.95312C1.87695 8.5293 1.87695 9.4707 2.45313 10.0469V10.0625L6.54688 14.1094L6.57812 14.125L6.59375 14.1562C7.26758 14.6621 8.12695 15 9.09375 15H9.95312C12.2207 15 14.0469 13.1738 14.0469 10.9062V7C14.0469 6.17773 13.3691 5.5 12.5469 5.5C12.334 5.5 12.1367 5.55859 11.9531 5.64062C11.7891 4.99023 11.1973 4.5 10.5 4.5C10.1172 4.5 9.76562 4.65039 9.5 4.89062C9.23438 4.65039 8.88281 4.5 8.5 4.5C8.32422 4.5 8.1582 4.53711 8 4.59375V2.5C8 1.67773 7.32227 1 6.5 1ZM6.5 2C6.77734 2 7 2.22266 7 2.5V8H8V6C8 5.72266 8.22266 5.5 8.5 5.5C8.77734 5.5 9 5.72266 9 6V8H10V6C10 5.72266 10.2227 5.5 10.5 5.5C10.7773 5.5 11 5.72266 11 6V8H12.0469V7C12.0469 6.72266 12.2695 6.5 12.5469 6.5C12.8242 6.5 13.0469 6.72266 13.0469 7V10.9062C13.0469 12.6387 11.6855 14 9.95312 14H9.09375C8.36133 14 7.72852 13.7383 7.20312 13.3438L3.15625 9.34375C2.93359 9.12109 2.93359 8.87891 3.15625 8.65625C3.37891 8.43359 3.62109 8.43359 3.84375 8.65625L6 10.8125V2.5C6 2.22266 6.22266 2 6.5 2Z" fill="#2E2F32" />
    </svg>
  </div>
);

const VizioIcon = () => (
  <div style={{ width: 32, height: 32, borderRadius: 999, border: '1px solid #4DBDF5', backgroundColor: '#E0F4FD', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path fillRule="evenodd" clipRule="evenodd" d="M5 2C5.27614 2 5.5 2.22386 5.5 2.5C5.5 2.74546 5.32312 2.94961 5.08988 2.99194L5 3H2V13H5C5.24546 13 5.44961 13.1769 5.49194 13.4101L5.5 13.5C5.5 13.7455 5.32312 13.9496 5.08988 13.9919L5 14H1.5C1.25454 14 1.05039 13.8231 1.00806 13.5899L1 13.5V2.5C1 2.25454 1.17688 2.05039 1.41012 2.00806L1.5 2H5ZM14.5 2L14.5899 2.00806C14.794 2.0451 14.9549 2.20603 14.9919 2.41012L15 2.5V13.5L14.9919 13.5899C14.9549 13.794 14.794 13.9549 14.5899 13.9919L14.5 14H11L10.9101 13.9919C10.706 13.9549 10.5451 13.794 10.5081 13.5899L10.5 13.5L10.5081 13.4101C10.5451 13.206 10.706 13.0451 10.9101 13.0081L11 13H14V3H11L10.9101 2.99194C10.6769 2.94961 10.5 2.74546 10.5 2.5C10.5 2.25454 10.6769 2.05039 10.9101 2.00806L11 2H14.5Z" fill="#4DBDF5" />
    </svg>
  </div>
);

const ChevronRight = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
    <path d="M11.834 8.37683L5.69175 14L5 13.2463L10.7307 8L5 2.75366L5.69175 2L11.834 7.62317C11.9398 7.71999 12 7.85671 12 8C12 8.14329 11.9398 8.28 11.834 8.37683Z" fill="#2E2F32" />
  </svg>
);

function PathStep({ icon, label, sublabel }: { icon: React.ReactNode; label: string; sublabel: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, width: 63, flexShrink: 0 }}>
      {icon}
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#330060' }}>{label}</div>
        <div style={{ fontSize: 12, color: '#330060' }}>{sublabel}</div>
      </div>
    </div>
  );
}

export function PathToConversionCard() {
  return (
    <div style={{ backgroundColor: '#FFF', borderRadius: 16, boxShadow: '0 -1px 2px 0 rgba(0,0,0,0.10), 0 1px 2px 1px rgba(0,0,0,0.15)', overflow: 'hidden', flex: 1 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px 24px 0' }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#2E2F32', margin: 0 }}>Path to conversion</h2>
        <Button variant="tertiary" size="small">View path analysis</Button>
      </div>

      {/* Content */}
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: 16 }}>

        {/* AI insight */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
          <MagicIcon size={24} style={{ marginTop: 1, flexShrink: 0 }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <p style={{ margin: 0, fontSize: 14, color: '#2E2F32', lineHeight: 1.5 }}>
              Display drives discovery; Sponsored Search influences purchases. Display contributes{' '}
              <strong style={{ color: '#2A8703' }}>62% of views</strong>
              , while Sponsored Search contributes{' '}
              <strong style={{ color: '#2A8703' }}>56% of purchases</strong>.{' '}
              <strong>Invest in channels that influence multiple stages to maximize sales.</strong>
            </p>
            <button style={{ background: 'none', border: 'none', padding: 0, fontSize: 14, color: '#2E2F32', textDecoration: 'underline', cursor: 'pointer', textAlign: 'left', width: 'fit-content' }}>
              Explore budget optimization opportunities
            </button>
          </div>
        </div>

        {/* Stats + Paths block — gap: 21px between each item */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 21 }}>

          {/* Stats row */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 36, padding: '12px 24px', borderRadius: 16, border: '1px solid #E3E4E5', backgroundColor: '#FFF' }}>
            {[
              { value: '3.2', label: 'Avg. touchpoints', sub: 'per purchase' },
              { value: '8', label: 'Avg. days', sub: 'to convert' },
              { value: '62%', label: 'Cross-channel conversions', sub: 'Included 2+ ad channels' },
            ].map((s, i) => (
              <React.Fragment key={s.label}>
                {i > 0 && <div style={{ width: 1, backgroundColor: '#E3E4E5', alignSelf: 'stretch', flexShrink: 0 }} />}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span style={{ fontSize: 16, fontWeight: 700, color: '#000' }}>{s.value}</span>
                  <span style={{ fontSize: 14, color: '#000', whiteSpace: 'nowrap' }}>{s.label}</span>
                  <span style={{ fontSize: 12, color: '#74767C', whiteSpace: 'nowrap' }}>{s.sub}</span>
                </div>
              </React.Fragment>
            ))}
          </div>

          {/* Paths section */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 21 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#2E2F32' }}>Top 2 conversion paths</div>

            {/* Path 1 */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 38 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2, width: 67, flexShrink: 0 }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: '#000' }}>38%</span>
                <span style={{ fontSize: 12, color: '#74767C' }}>of purchases</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                <PathStep icon={<SearchIcon />} label="Search" sublabel="Brands" />
                <div style={{ paddingTop: 8, flexShrink: 0 }}><ChevronRight /></div>
                <PathStep icon={<HandIcon />} label="Add-to-cart" sublabel="Click" />
              </div>
            </div>

            <div style={{ height: 1, backgroundColor: '#E3E4E5' }} />

            {/* Path 2 */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 38 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2, width: 67, flexShrink: 0 }}>
                <span style={{ fontSize: 16, fontWeight: 700, color: '#000' }}>24%</span>
                <span style={{ fontSize: 12, color: '#74767C' }}>of purchases</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                <PathStep icon={<VizioIcon />} label="Offsite" sublabel="Vizio" />
                <div style={{ paddingTop: 8, flexShrink: 0 }}><ChevronRight /></div>
                <PathStep icon={<SearchIcon />} label="Search" sublabel="Products" />
                <div style={{ paddingTop: 8, flexShrink: 0 }}><ChevronRight /></div>
                <PathStep icon={<SearchIcon color="#0053E2" bg="#E8F0FE" border="#0053E2" />} label="Onsite" sublabel="Banner" />
                <div style={{ paddingTop: 8, flexShrink: 0 }}><ChevronRight /></div>
                <PathStep icon={<HandIcon />} label="Add-to-cart" sublabel="Click" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
