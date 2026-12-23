import * as React from 'react';

const SUGGESTIONS = [
  'Why is this budget recommended?',
  'Which items are driving the forecast?',
  'What should I adjust before launch?',
];

export default function AskMartyPanel() {
  return (
    <div style={{
      borderRadius: 24,
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      backgroundColor: 'var(--ld-semantic-color-surface, #ffffff)',
      boxShadow: 'var(--ld-semantic-elevation-100, 0 0.0625rem 0.125rem 0.0625rem #00000026, 0 -0.0625rem 0.125rem 0 #0000001a)',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <img
          src="https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2Fd52b87098ecb43a884a2df8f1fa1c2d9?format=webp&width=800&height=1200"
          alt="Marty"
          width={24}
          height={24}
          style={{ objectFit: 'contain', flexShrink: 0 }}
        />
        <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--ld-semantic-color-text, #1A1A1A)' }}>Ask Marty</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {/* Prompt input */}
        <div style={{
          border: '1.5px solid transparent',
          borderRadius: 1000,
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          cursor: 'text',
          background: 'linear-gradient(white, white) padding-box, linear-gradient(135deg, #993EF4, #3F7FCF, #00AD9F) border-box',
        }}>
          <span style={{ fontSize: 14, color: 'var(--ld-semantic-color-text-subtle, #74767C)' }}>Ask Marty about this campaign…</span>
        </div>

        {/* Suggestion buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              style={{
                textAlign: 'left',
                padding: '8px 12px',
                borderRadius: '4px 24px 24px 24px',
                fontSize: 14,
                color: '#001E60',
                border: 'none',
                cursor: 'pointer',
                background: 'linear-gradient(186deg, rgba(217, 204, 255, 0.4) 5.94%, rgba(217, 204, 255, 0.8) 95.87%)',
                transition: 'opacity 0.15s',
                fontFamily: 'inherit',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function MartyIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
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
}
