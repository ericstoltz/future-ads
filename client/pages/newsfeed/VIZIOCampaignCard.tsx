import * as React from 'react';
import { Button } from '../../components/ld/Button/Button';

const GradientSparkle = () => (
  <img
    src="https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F1c00ab48d7e84c92bd48f1a323da17fe"
    alt="" width={14} height={14} style={{ display: 'block', flexShrink: 0 }}
  />
);

const TellMeMore = () => (
  <button style={{
    display: 'flex', alignItems: 'center', gap: 5,
    background: 'none', border: 'none', cursor: 'pointer',
    padding: 0, fontFamily: 'inherit',
  }}>
    <GradientSparkle />
    <span style={{ fontSize: 13, color: '#2E2F32', textDecoration: 'underline' }}>Tell me more</span>
  </button>
);

const STATS = [
  { label: 'Potential reach', value: '2.84%', delta: '↑19% vs current' },
  { label: 'Attr. sales',     value: '$3.1K',  delta: '↑15% vs current' },
  { label: 'RoAS',            value: '1.0',    delta: '↑24% vs current' },
];

// Arrow-up-right icon from Figma
const ArrowUpRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
    <path d="M14.001 3.54199C14.3058 3.54228 14.4998 3.74556 14.5 4.04199V7.54199H13.4962V5.28613L9.49255 9.25488L9.49451 9.25684L9.13946 9.60779C8.94353 9.80147 8.62761 9.80067 8.43266 9.606L6.74912 7.9248L2.20934 12.458L1.5 11.751L6.39251 6.8631C6.58828 6.66751 6.90592 6.66763 7.10154 6.86336L8.78419 8.54688L12.8123 4.54199H10.4925V3.54199H14.001Z" fill="#2E2F32"/>
  </svg>
);

// Cart icon from Figma
const CartIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
    <path d="M2.85071 2H0.999512V3H2.6275L4.0206 7.64367L4.97842 7.35633L3.97153 4H13.9263L13.139 7.54254L5.19847 8.42482C4.5444 8.4975 4.04956 9.05036 4.04956 9.70846C4.04956 10.4218 4.6278 11 5.3411 11H13.4995V10H5.3411C5.18009 10 5.04956 9.86947 5.04956 9.70846C5.04956 9.55991 5.16126 9.43511 5.3089 9.41871L13.4626 8.51273C13.7602 8.47968 14.0037 8.26109 14.0687 7.96887L14.9836 3.85185C15.0807 3.41469 14.7481 3 14.3002 3H3.67153L3.52118 2.49886C3.43236 2.20277 3.15983 2 2.85071 2Z" fill="#2E2F32"/>
    <path d="M5.99951 14C6.5518 14 6.99951 13.5523 6.99951 13C6.99951 12.4477 6.5518 12 5.99951 12C5.44723 12 4.99951 12.4477 4.99951 13C4.99951 13.5523 5.44723 14 5.99951 14Z" fill="#2E2F32"/>
    <path d="M12.4995 14C13.0518 14 13.4995 13.5523 13.4995 13C13.4995 12.4477 13.0518 12 12.4995 12C11.9472 12 11.4995 12.4477 11.4995 13C11.4995 13.5523 11.9472 14 12.4995 14Z" fill="#2E2F32"/>
  </svg>
);

export default function VIZIOCampaignCard() {
  return (
    <div style={{ backgroundColor: '#FFFFFF', borderRadius: 12, border: '1px solid #E8EAED', overflow: 'hidden' }}>

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div style={{ padding: '16px 24px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          {/* LD Dollar icon – 20px matching other card headers */}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
            <path d="M13.8376 7.56787C14.0619 7.71968 14.2494 7.91971 14.3863 8.15336C14.5233 8.38701 14.6063 8.64831 14.6292 8.91818H16.9573C16.9598 8.19462 16.7404 7.48771 16.3287 6.89269C15.8856 6.2909 15.2912 5.81702 14.6059 5.51908C14.1463 5.27375 13.6515 5.10097 13.1391 5.00689V1.51465H10.811V5.1233C10.3779 5.2058 9.956 5.33862 9.55378 5.51908C8.84866 5.8164 8.23722 6.29913 7.78438 6.91599C7.33818 7.52154 7.10858 8.25952 7.1325 9.01132C7.11683 9.44496 7.19387 9.87694 7.35848 10.2784C7.52309 10.6799 7.77147 11.0417 8.08704 11.3395C8.85297 11.9828 9.76383 12.4302 10.7411 12.6432L12.2777 13.039C12.7162 13.1401 13.1448 13.2804 13.5582 13.4581C13.8804 13.5818 14.1679 13.7815 14.3963 14.0402C14.6156 14.2816 14.7325 14.5988 14.7223 14.9248C14.7283 15.2894 14.6046 15.6443 14.3731 15.926C14.1175 16.2285 13.789 16.4609 13.4185 16.6011C12.9741 16.777 12.4995 16.864 12.0216 16.8572C11.5465 16.8555 11.0747 16.7769 10.6247 16.6244C10.2322 16.4783 9.88633 16.2289 9.62363 15.9027C9.36031 15.5692 9.20588 15.1628 9.18128 14.7386H6.85312C6.84062 15.568 7.08455 16.3811 7.55157 17.0667C7.99699 17.7204 8.63017 18.2238 9.36753 18.5102C9.85158 18.7105 10.3607 18.8436 10.8808 18.906V22.5146H13.209V18.9758C13.7769 18.9009 14.3326 18.7522 14.862 18.5335C15.5757 18.2394 16.1899 17.7465 16.6314 17.1133C17.0431 16.4934 17.2544 15.7619 17.2367 15.018C17.2467 14.4951 17.1352 13.977 16.9108 13.5047C16.6974 13.0611 16.3871 12.6713 16.0028 12.3639C15.6238 12.0534 15.1999 11.8022 14.7456 11.6188C14.2648 11.4108 13.7661 11.2472 13.2556 11.13L11.9751 10.7109L11.1369 10.4781C10.8796 10.3727 10.6306 10.2482 10.3919 10.1056C10.1813 9.97192 9.99931 9.79783 9.85644 9.59336C9.7323 9.36479 9.66822 9.10843 9.67019 8.84833C9.66298 8.51977 9.76994 8.19888 9.97285 7.94035C10.1915 7.66014 10.4808 7.44321 10.811 7.31178C11.2271 7.15282 11.6694 7.07381 12.1148 7.07895C12.7258 7.0599 13.3277 7.23072 13.8376 7.56787Z" fill="#2E2F32"/>
          </svg>

          <div>
            {/* Eyebrow — 12px/gray matching other cards */}
            <div style={{ fontSize: 12, lineHeight: '16px', color: '#74767C', marginBottom: 2 }}>
              <strong style={{ color: '#2A8703' }}>$2,500</strong>{' '}in unused credits available · Expires June 30, 2026
            </div>
            {/* Heading — 18px/700 matching other cards */}
            <div style={{ fontSize: 18, fontWeight: 700, color: '#2E2F32', lineHeight: '23px' }}>
              Launch an experimental VIZIO campaign using your available credits
            </div>
          </div>
        </div>

        {/* ── Content ──────────────────────────────────────────────────── */}
        <div style={{ display: 'flex', gap: 24, alignItems: 'center', overflow: 'hidden' }}>

          {/* Left: bullets + stats — flex-shrink:0 so it never compresses */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start', flexShrink: 0 }}>

            {/* Bullet rows */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ display: 'flex', height: 28, alignItems: 'center', gap: 8 }}>
                <ArrowUpRightIcon />
                <span style={{ fontSize: 14, color: '#2E2F32' }}>
                  Drive <strong style={{ color: '#2E2F32' }}>+$3K–$4.5K</strong> in future sales
                </span>
              </div>
              <div style={{ display: 'flex', height: 28, alignItems: 'center', gap: 8 }}>
                <CartIcon />
                <span style={{ fontSize: 14, color: '#2E2F32' }}>
                  Increase new-to-brand shoppers by <strong style={{ color: '#2E2F32' }}>10–15%</strong>
                </span>
              </div>
            </div>

            {/* Stats box — 1px vertical dividers, gap:20 for compact fit */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '12px 16px', borderRadius: 12, border: '1px solid #E8EAED' }}>
              {STATS.map((s, i) => (
                <React.Fragment key={s.label}>
                  {i > 0 && (
                    <div style={{ width: 1, height: 56, backgroundColor: '#E8EAED', flexShrink: 0 }} />
                  )}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span style={{ fontSize: 12, color: '#000', lineHeight: '16px' }}>{s.label}</span>
                    <span style={{ fontSize: 16, fontWeight: 700, color: '#000', lineHeight: '24px' }}>{s.value}</span>
                    <span style={{ fontSize: 12, color: '#2A8703', lineHeight: '16px' }}>{s.delta}</span>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Vertical divider between metrics and image */}
          <div style={{ width: 1, backgroundColor: '#E8EAED', alignSelf: 'stretch', flexShrink: 0 }} />

          {/* Right: ad creative — fills remaining space */}
          <div style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center' }}>
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2Fa297843089a64d7bb6031472d1f94d90?format=webp&width=800&height=1200"
              alt="VIZIO ad creative"
              style={{ display: 'block', width: '100%', height: 'auto', objectFit: 'contain' }}
            />
          </div>
        </div>
      </div>

      {/* ── Footer: right-aligned actions ────────────────────────────────── */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 8,
        padding: '16px 24px',
        borderTop: '1px solid #E8EAED',
        marginTop: 16,
      }}>
        <TellMeMore />
        <Button variant="tertiary" size="small">Create campaign</Button>
      </div>

    </div>
  );
}
