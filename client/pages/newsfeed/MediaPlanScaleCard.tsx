import * as React from 'react';
import { Button } from '../../components/ld/Button/Button';
import { Icon } from '../../components/ld/Icons/Icons';
import { useAnimatedNavigate as useNavigate } from '../../utils/PageTransition';

const GradientSparkle = () => (
  <img
    src="https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F1c00ab48d7e84c92bd48f1a323da17fe"
    alt=""
    width={14}
    height={14}
    style={{ display: 'block', flexShrink: 0 }}
  />
);

export default function MediaPlanScaleCard() {
  const navigate = useNavigate();

  return (
    <div style={{
      backgroundColor: '#FFFFFF',
      borderRadius: 16,
      border: '1px solid #E8EAED',
      overflow: 'hidden',
    }}>

      {/* ── Header ── */}
      <div style={{ padding: '24px 24px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Icon name="Note" size="medium" style={{ flexShrink: 0, color: '#2E2F32' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{
              display: 'inline-flex',
              padding: '2px 8px',
              borderRadius: 4,
              backgroundColor: '#E0F4FB',
              fontSize: 12,
              fontWeight: 400,
              color: '#004A70',
              lineHeight: '16px',
              width: 'fit-content',
              whiteSpace: 'nowrap',
            }}>
              Opportunity
            </span>
            <div style={{ fontSize: 17, fontWeight: 700, color: '#2E2F32', lineHeight: '28px' }}>
              Adjust your media plan to seize a projected{' '}
              <span style={{ color: '#2A8703' }}>↑27%</span>
              {' '}rise in category voice share.
            </div>
          </div>
        </div>
      </div>

      {/* ── Content ── */}
      <div style={{ display: 'flex', padding: '16px 24px 0', gap: 16, alignItems: 'stretch' }}>

        {/* Left panel — white bordered insights */}
        <div style={{
          flex: '0 0 calc(50% - 8px)',
          minWidth: 0,
          padding: '17px 24px',
          border: '1px solid rgba(227, 228, 229, 0.87)',
          borderRadius: 16,
          backgroundColor: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>

            {/* Bullet 1 */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
                <path d="M14.001 3.54199C14.3058 3.54228 14.4998 3.74556 14.5 4.04199V7.54199H13.4962V5.28613L9.49255 9.25488L9.49451 9.25684L9.13946 9.60779C8.94353 9.80147 8.62761 9.80067 8.43266 9.606L6.74912 7.9248L2.20934 12.458L1.5 11.751L6.39251 6.8631C6.58828 6.66751 6.90592 6.66763 7.10154 6.86336L8.78419 8.54688L12.8123 4.54199H10.4925V3.54199H14.001Z" fill="#2E2F32"/>
              </svg>
              <span style={{ fontSize: 12, color: '#001E60', lineHeight: 1.5 }}>
                Pet owner purchases are <strong style={{ color: '#2A8703' }}>↑ 18%</strong> year over year.
              </span>
            </div>

            {/* Bullet 2 */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
                <path d="M10.1643 10.8715C9.3024 11.5768 8.20062 12 7 12C4.23858 12 2 9.76142 2 7C2 4.23858 4.23858 2 7 2C9.76142 2 12 4.23858 12 7C12 8.20065 11.5768 9.30246 10.8714 10.1644L14.3535 13.6465L13.6464 14.3536L10.1643 10.8715ZM11 7C11 4.79086 9.20914 3 7 3C4.79086 3 3 4.79086 3 7C3 9.20914 4.79086 11 7 11C9.20914 11 11 9.20914 11 7Z" fill="#2E2F32"/>
              </svg>
              <span style={{ fontSize: 12, color: '#001E60', lineHeight: 1.5 }}>
                Category search activity is <strong style={{ color: '#2A8703' }}>↑ 27%</strong> month over month.
              </span>
            </div>

            {/* Bullet 3 */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0, marginTop: 1 }}>
                <path d="M7.89704 2.47799C9.44718 2.00103 10.6858 2.0046 11.5254 2.12041C11.9462 2.17845 12.2685 2.26493 12.4809 2.33459L12.5 2.34089V8.82425C12.2249 8.75461 11.8757 8.68154 11.4702 8.62922C10.4477 8.49728 9.0501 8.49532 7.57913 9.03021C6.3001 9.49531 5.07269 9.49727 4.15773 9.37921C4.104 9.37228 4.0514 9.36494 4 9.35726V10.3671C4.00989 10.3684 4.01981 10.3697 4.02977 10.371C5.05231 10.5029 6.4499 10.5049 7.92087 9.97C9.1999 9.50491 10.4273 9.50294 11.3423 9.621C11.7986 9.67988 12.1729 9.7681 12.4308 9.84075C12.5596 9.87704 12.6589 9.9093 12.7244 9.93184C12.7571 9.94311 12.7813 9.95193 12.7965 9.95759L12.8124 9.96362L12.8143 9.96434L13.5 10.2386V1.69109L13.2236 1.55289L13.2226 1.55239L13.2214 1.55179L13.2184 1.55034L13.2103 1.54639L13.1851 1.53461C13.1644 1.52512 13.1359 1.51248 13.0998 1.49744C13.0275 1.46736 12.9245 1.42766 12.7925 1.38436C12.5284 1.29778 12.1476 1.19676 11.6621 1.12979C10.6892 0.995606 9.30282 0.999181 7.60296 1.52221C6.05282 1.99918 4.81421 1.99561 3.97457 1.8798C3.55383 1.82177 3.23155 1.73529 3.01905 1.66563C2.91282 1.63079 2.83409 1.60019 2.78433 1.57948C2.75945 1.56914 2.74183 1.56127 2.73164 1.5566L2.72183 1.55202L2 1.19111V15.0001H3V2.70276C3.22891 2.76423 3.50947 2.82512 3.83793 2.87042C4.81079 3.00461 6.19718 3.00103 7.89704 2.47799ZM13 2.0001L13.2236 1.55289C13.2236 1.55289 13.2236 1.55289 13 2.0001Z" fill="#2E2F32"/>
              </svg>
              <span style={{ fontSize: 12, color: '#001E60', lineHeight: '20px' }}>
                Increase media coverage Oct–Dec for up to <strong style={{ color: '#2A8703' }}>+ $6K</strong> incremental sales lift.
              </span>
            </div>

          </div>
        </div>

        {/* Right panel — grey background, metric + donut */}
        <div style={{
          flex: '0 0 calc(50% - 8px)',
          minWidth: 0,
          borderRadius: 16,
          backgroundColor: '#F8F9FA',
          padding: '16px 20px',
          display: 'flex',
        }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>

            {/* Metric row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingBottom: 6 }}>
              <span style={{ fontSize: 16, fontWeight: 700, color: '#515357', lineHeight: 1 }}>0.3x</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <svg width="7" height="10" viewBox="0 0 7 10" fill="none">
                  <path d="M3.13944 1.21935L0.50991 3.82396L1.09485e-07 3.31888L3.24505 0.104605C3.38585 -0.034868 3.61415 -0.034868 3.75495 0.104604L7 3.31888L6.49009 3.82396L3.86057 1.21936L3.86057 10L3.13945 10L3.13944 1.21935Z" fill="#2F8A13"/>
                </svg>
                <span style={{ fontSize: 12, color: '#2A8703', lineHeight: '16px' }}>+0.2% vs current category share</span>
              </div>
            </div>

            {/* Donut + Legend row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              {/* Donut chart — rotated -90deg so segment starts at top */}
              <div style={{ transform: 'rotate(-90deg)', flexShrink: 0 }}>
                <svg width="100" height="100" viewBox="0 0 132 132" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M106.943 107.052C108.86 109.114 108.707 112.37 106.451 114.056C105.185 115.002 103.885 115.902 102.551 116.756C100.265 118.219 97.2706 117.351 95.9237 114.994L91.6425 107.502C90.2493 105.063 91.1556 101.977 93.4652 100.38C93.5992 100.287 93.7327 100.194 93.8657 100.099C96.0756 98.5363 99.1474 98.6668 100.99 100.649L106.943 107.052Z" fill="#FFE0F3"/>
                  <path d="M77.3384 121.019C77.9038 123.744 76.1361 126.425 73.3728 126.754C62.9735 127.991 52.3939 126.784 42.5332 123.203C32.7241 119.641 23.9622 113.851 16.9618 106.346C15.0418 104.287 15.4703 101.059 17.7225 99.3705L23.7183 94.8765C25.8855 93.2521 28.9337 93.6706 30.8277 95.6067C35.803 100.693 41.916 104.632 48.7192 107.102C55.5211 109.573 62.7916 110.495 69.9768 109.826C72.7051 109.573 75.3179 111.28 75.8746 113.963L77.3384 121.019Z" fill="#D6E5FF"/>
                  <path d="M117.978 93.2739C120.418 94.6666 121.247 97.8089 119.605 100.089C118.472 101.663 117.266 103.186 115.991 104.654C114.216 106.697 111.11 106.711 109.153 104.841L103.32 99.2676C101.284 97.3218 101.28 94.0934 103.05 91.9026C103.335 91.5494 103.615 91.1922 103.89 90.831C105.532 88.6707 108.51 87.8704 110.866 89.2154L117.978 93.2739Z" fill="#FFE2CF"/>
                  <g filter="url(#filter0_dd_mps)">
                    <path d="M94.7486 119.506C96.1456 121.942 95.2689 125.069 92.7038 126.212C91.1398 126.91 89.548 127.547 87.9323 128.122C85.3579 129.038 82.6214 127.494 81.8585 124.87L77.4659 109.763C76.7496 107.299 78.2069 104.749 80.5853 103.786C82.8994 102.85 85.6299 103.604 86.8716 105.77L94.7486 119.506Z" fill="#3175FF" stroke="white" strokeWidth="2"/>
                  </g>
                  <path d="M15.6484 98.3371C13.3239 99.8531 10.1913 99.1937 8.8751 96.7506C3.81917 87.366 1.10444 76.8532 1.00296 66.1243C0.901464 55.395 3.41703 44.8316 8.2949 35.3512C9.56443 32.8838 12.6836 32.165 15.0364 33.6361L21.4025 37.6163C23.7326 39.0732 24.4241 42.1282 23.2326 44.6045C20.0417 51.2361 18.4028 58.5422 18.4729 65.9565C18.543 73.3709 20.3199 80.6441 23.6356 87.2132C24.8738 89.6662 24.2407 92.7336 21.9391 94.2346L15.6484 98.3371Z" fill="#D6E5FF"/>
                  <path d="M15.949 32.0707C13.6641 30.5446 13.0238 27.4471 14.7033 25.2724C19.9628 18.4621 26.5167 12.7527 33.999 8.48798C41.4628 4.23383 49.6734 1.51816 58.1532 0.479014C60.8955 0.142974 63.2361 2.30201 63.3568 5.06211L63.6891 12.6597C63.8097 15.4172 61.6657 17.7237 58.9367 18.137C53.2067 19.0047 47.6681 20.9232 42.6002 23.8117C37.5366 26.6979 33.0544 30.4889 29.3658 34.9856C27.6058 37.1313 24.5033 37.7842 22.1955 36.2428L15.949 32.0707Z" fill="#D6E5FF"/>
                  <path d="M65.1569 5.0049C65.1184 2.24417 67.3283 -0.0454282 70.0838 0.129281C83.157 0.958182 95.6822 5.75104 106.007 13.8762C108.165 15.5747 108.299 18.7337 106.457 20.7706L101.397 26.3655C99.5342 28.4246 96.3644 28.5477 94.1327 26.8962C87.1671 21.7413 78.9345 18.5968 70.3279 17.804C67.5777 17.5506 65.3014 15.3708 65.2629 12.6093L65.1569 5.0049Z" fill="#D6E5FF"/>
                  <path d="M107.717 22.0695C109.64 20.0672 112.842 20.0036 114.674 22.0896C120.605 28.8414 125.088 36.7556 127.843 45.3345C128.685 47.9572 127.021 50.6582 124.344 51.3092L117.078 53.0766C114.388 53.7308 111.703 52.0629 110.782 49.4524C108.887 44.0827 106.056 39.0961 102.422 34.7286C100.665 32.6173 100.591 29.4881 102.493 27.5073L107.717 22.0695Z" fill="#D6E5FF"/>
                  <path d="M124.708 53.086C127.415 52.5135 130.093 54.2483 130.449 56.9927C130.997 61.2035 131.136 65.458 130.866 69.696C130.691 72.456 128.136 74.3626 125.398 73.9721L118 72.9169C115.27 72.5275 113.398 69.9999 113.498 67.2444C113.578 65.0231 113.505 62.7988 113.279 60.5877C112.998 57.8466 114.697 55.2028 117.393 54.6327L124.708 53.086Z" fill="#D6E5FF"/>
                  <path d="M125.274 74.9585C127.997 75.3929 129.873 77.955 129.24 80.6383C128.487 83.8311 127.498 86.9625 126.279 90.0058C125.249 92.5805 122.214 93.591 119.733 92.3513L113.026 89C110.567 87.7709 109.588 84.7932 110.541 82.2142C111.065 80.7963 111.522 79.3542 111.911 77.8928C112.621 75.2196 115.162 73.3449 117.894 73.7807L125.274 74.9585Z" fill="#D6E5FF"/>
                  <defs>
                    <filter id="filter0_dd_mps" x="73.2809" y="99.3926" width="26.1277" height="33.9971" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                      <feFlood floodOpacity="0" result="BackgroundImageFix"/>
                      <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                      <feMorphology radius="1" operator="dilate" in="SourceAlpha" result="effect1_dropShadow_mps"/>
                      <feOffset dy="1"/>
                      <feGaussianBlur stdDeviation="1"/>
                      <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0"/>
                      <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_mps"/>
                      <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                      <feOffset dy="-1"/>
                      <feGaussianBlur stdDeviation="1"/>
                      <feComposite in2="hardAlpha" operator="out"/>
                      <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"/>
                      <feBlend mode="normal" in2="effect2_dropShadow_mps" result="effect2_dropShadow_mps"/>
                      <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_mps" result="shape"/>
                    </filter>
                  </defs>
                </svg>
              </div>

              {/* Legend — separate pct column and delta column so numbers align */}
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
                {([
                  { fill: '#FFE0F3', label: '#8 Brand',       pct: '4.2%', bold: false, delta: null       },
                  { fill: '#FFE2CF', label: '#9 Brand',       pct: '3.8%', bold: false, delta: null       },
                  { fill: '#3175FF', label: '#10 Zesty paws', pct: '3.4%', bold: true,  delta: '↑0.3x'   },
                ] as { fill: string; label: string; pct: string; bold: boolean; delta: string | null }[]).map(row => (
                  <div key={row.label} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '3px 0' }}>
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" style={{ flexShrink: 0 }}>
                      <circle cx="6" cy="6" r="6" fill={row.fill}/>
                    </svg>
                    <span style={{
                      fontSize: 12, fontWeight: row.bold ? 700 : 400, color: '#404040',
                      flex: 1, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden',
                    }}>
                      {row.label}
                    </span>
                    {/* Pct column — fixed width, right-aligned so 4.2%, 3.8%, 3.4% all line up */}
                    <span style={{
                      flexShrink: 0, width: 32, textAlign: 'right', whiteSpace: 'nowrap',
                      fontSize: 12, fontWeight: row.bold ? 700 : 400, color: '#0A0A0A',
                    }}>
                      {row.pct}
                    </span>
                    {/* Delta column — fixed width so rows without delta still reserve space */}
                    <span style={{
                      flexShrink: 0, width: 36, whiteSpace: 'nowrap',
                      fontSize: 12, fontWeight: 700, color: '#2A8703', marginLeft: 2,
                    }}>
                      {row.delta || ''}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ── Footer ── */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
        gap: 8, padding: '12px 24px 24px',
      }}>
        <button style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: 'none', border: 'none', cursor: 'pointer',
          padding: 0, fontFamily: 'inherit',
        }}>
          <GradientSparkle />
          <span style={{ fontSize: 14, color: '#2E2F32', textDecoration: 'underline' }}>Tell me more</span>
        </button>
        <Button variant="tertiary" size="small" onClick={() => navigate('/3-select-plan')}>View media plan</Button>
      </div>

    </div>
  );
}
