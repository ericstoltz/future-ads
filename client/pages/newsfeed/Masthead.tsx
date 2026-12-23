import * as React from 'react';
import { Icon } from '../../components/ld/Icons';

const MartyIcon = () => (
  <svg width="28" height="28" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M31.9987 18.8991V18.9093C31.9987 20.0644 31.5017 21.2285 30.4583 22.0353C27.9349 23.9863 25.973 26.5701 24.7719 29.5253C24.0652 31.2645 22.3637 32.1317 20.7232 31.9816C19.6922 31.887 18.6838 31.3906 17.9619 30.4576C16.0123 27.9342 13.4272 25.9716 10.4726 24.7712C7.64004 23.6203 7.12178 19.8314 9.54099 17.9613C12.0637 16.0116 14.0257 13.4265 15.2267 10.4719C15.9767 8.62788 17.8447 7.76412 19.5722 8.05547H19.5729C19.5818 8.05684 19.5907 8.05821 19.5997 8.06027C20.5155 8.21931 21.3902 8.70466 22.036 9.53963C23.987 12.063 26.5714 14.025 29.526 15.226C31.1322 15.8786 31.9946 17.3799 31.9987 18.8984V18.8991Z" fill="#B198FF"/>
    <path d="M31.9986 18.8993V18.9096C31.9911 20.0558 31.4934 21.2075 30.4583 22.0082C27.9349 23.9585 25.9729 26.5429 24.7719 29.4982C24.0651 31.2367 22.3636 32.1039 20.7232 31.9537C24.9446 29.0883 23.309 27.4999 27.3021 23.408C29.1373 21.529 30.2828 20.3095 30.0627 18.547C29.7878 16.3492 27.4865 15.4491 25.9832 14.6656C23.6503 13.4488 21.7199 10.6066 19.601 8.06055C20.5168 8.21959 21.3915 8.70494 22.0373 9.5399C23.9883 12.0633 26.5727 14.0253 29.5273 15.2263C31.1335 15.8789 31.9959 17.3802 32 18.8987L31.9986 18.8993Z" fill="#9B7BFF"/>
    <path d="M14.4164 22.5096C14.886 22.9353 17.4094 24.8904 20.497 24.4298C23.7155 23.9499 25.4855 21.5739 25.9359 20.8486C25.925 20.85 25.8523 20.7266 25.8523 20.7266C25.8523 20.7266 23.745 23.4186 20.4058 23.8258C17.5863 24.1699 15.6524 23.0347 14.5021 22.4904C14.5124 22.5007 14.4404 22.4959 14.4164 22.5096Z" fill="#001E60"/>
    <path d="M14.4164 22.5096C14.886 22.9353 17.4094 24.8904 20.497 24.4298C23.7155 23.9499 25.4855 21.5739 25.9359 20.8486C25.925 20.85 25.8523 20.7266 25.8523 20.7266C25.8523 20.7266 23.745 23.4186 20.4058 23.8258C17.5863 24.1699 15.6524 23.0347 14.5021 22.4904C14.5124 22.5007 14.4404 22.4959 14.4164 22.5096Z" fill="#001E60" stroke="#002D58" strokeWidth="0.584381" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14.0915 22.2401C13.9468 22.9036 13.9784 23.4363 14.2567 23.4754C14.5467 23.5165 14.801 22.9283 14.9717 22.2709C15.1506 21.5826 15.08 21.0568 14.79 21.0301C14.5186 21.0047 14.2361 21.5765 14.0915 22.2401Z" fill="#001E60"/>
    <path d="M26.1634 20.3971C26.5418 21.0093 26.6782 21.5516 26.4102 21.6681C26.1558 21.7785 25.7342 21.3713 25.3558 20.7591C24.9774 20.1469 24.8945 19.6218 25.1125 19.5114C25.3874 19.3723 25.785 19.785 26.1634 20.3971Z" fill="#001E60"/>
    <path d="M16.5215 16.8488C16.6641 17.873 17.0514 18.6593 17.3983 18.6106C17.7418 18.5619 17.9029 17.6961 17.7603 16.672C17.6177 15.6478 17.2283 14.8663 16.8835 14.9163C16.5373 14.9657 16.3789 15.8247 16.5215 16.8488Z" fill="#001E60"/>
    <path d="M21.5328 16.1093C21.6884 17.1321 22.0956 17.9198 22.4418 17.8684C22.7887 17.817 22.9436 16.9463 22.788 15.9235C22.6324 14.9007 22.2252 14.1131 21.879 14.1645C21.5321 14.2159 21.3772 15.0865 21.5328 16.1093Z" fill="#001E60"/>
  </svg>
);

const IconBtn = ({ children }: { children: React.ReactNode }) => (
  <button style={{
    background: 'none', border: 'none', cursor: 'pointer',
    padding: 6, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: '#74767C',
  }}>
    {children}
  </button>
);

export default function Masthead() {
  return (
    <div style={{
      height: 48,
      flexShrink: 0,
      backgroundColor: '#FFFFFF',
      borderBottom: '1px solid #E8EAED',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingRight: 16,
      paddingLeft: 0,
      zIndex: 10,
    }}>
      {/* Left: waffle (48px) aligned with LeftNav + branding */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
        {/* Waffle in exact 48px cell to sit above the 48px LeftNav */}
        <div style={{ width: 48, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <IconBtn>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="2"  cy="2"  r="1.25" fill="#2E2F32"/>
              <circle cx="8"  cy="2"  r="1.25" fill="#2E2F32"/>
              <circle cx="14" cy="2"  r="1.25" fill="#2E2F32"/>
              <circle cx="2"  cy="8"  r="1.25" fill="#2E2F32"/>
              <circle cx="8"  cy="8"  r="1.25" fill="#2E2F32"/>
              <circle cx="14" cy="8"  r="1.25" fill="#2E2F32"/>
              <circle cx="2"  cy="14" r="1.25" fill="#2E2F32"/>
              <circle cx="8"  cy="14" r="1.25" fill="#2E2F32"/>
              <circle cx="14" cy="14" r="1.25" fill="#2E2F32"/>
            </svg>
          </IconBtn>
        </div>

        {/* Logo text */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginLeft: 4 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
            <span style={{ fontSize: 15, fontWeight: 800, color: '#1D1D1D', letterSpacing: -0.1 }}>Walmart</span>
            <span style={{ fontSize: 15, fontWeight: 800, color: '#00AEEF', letterSpacing: -0.1, marginLeft: 3 }}>Connect</span>
          </div>
        </div>
      </div>

      {/* Right: icon actions + account */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        {/* Marty */}
        <IconBtn>
          <MartyIcon />
        </IconBtn>

        {/* Bell */}
        <IconBtn>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/>
          </svg>
        </IconBtn>

        {/* Help */}
        <IconBtn>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3M12 17h.01"/>
          </svg>
        </IconBtn>

        {/* Settings */}
        <IconBtn>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>
          </svg>
        </IconBtn>

        {/* Zesty Paws account dropdown */}
        <button style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '4px 10px', borderRadius: 999,
          border: '1px solid #D1D5DB', backgroundColor: '#FFFFFF',
          cursor: 'pointer', marginLeft: 4,
          fontFamily: 'inherit', height: 32,
        }}>
          <span style={{ fontSize: 13, fontWeight: 400, color: '#2E2F32', fontFamily: 'Everyday Sans UI, sans-serif', lineHeight: 1 }}>Zesty Paws</span>
          <Icon name="CaretDown" style={{ fontSize: 12, color: '#2E2F32', verticalAlign: 'middle' }} />
        </button>

        {/* User account pill */}
        <button style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '4px 10px', borderRadius: 999,
          border: '1px solid #D1D5DB', backgroundColor: '#FFFFFF',
          cursor: 'pointer', marginLeft: 4,
          fontFamily: 'inherit', height: 32,
        }}>
          <Icon name="User" style={{ fontSize: 16, color: '#2E2F32', verticalAlign: 'middle' }} />
          <Icon name="CaretDown" style={{ fontSize: 12, color: '#2E2F32', verticalAlign: 'middle' }} />
        </button>
      </div>
    </div>
  );
}
