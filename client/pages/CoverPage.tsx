import * as React from 'react';
import './CoverPage.css';

const LAST_UPDATED = 'Updated June 5, 2025, 2:32 PM (Pacific)';

export const PAGES = [
  { key: 'M', label: 'Menu',               path: '/' },
  { key: '1', label: 'Newsfeed',            path: '/1-newsfeed' },
  { key: '2', label: 'Media Plan',          path: '/2-media-plan' },
  { key: '3', label: 'Campaigns',           path: '/6-plan' },
  { key: '4', label: 'Campaign',            path: '/4-review' },
  { key: '5', label: 'Performance',         path: '/5-performance' },
  { key: '6', label: 'Campaign Goals',      path: '/7-goal' },
  { key: '7', label: 'Campaign Generation', path: '/3-generation' },
];

function WalmartSpark() {
  const size = 144;
  const w = Math.round(size * 13 / 14);
  return (
    <svg width={w} height={size} viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Walmart spark">
      <path d="M5.44416 0.322251C5.65039 0.115977 5.93011 6.20741e-05 6.22179 9.87166e-08C6.36627 -6.11151e-05 6.50934 0.0283464 6.64283 0.0835996C6.77633 0.138853 6.89763 0.219869 6.9998 0.322018C7.10197 0.424167 7.18301 0.545447 7.23829 0.678928C7.29357 0.81241 7.32201 0.955476 7.32198 1.09995C7.32198 1.36596 7.05504 4.1933 6.96171 4.47587C6.91171 4.6328 6.8131 4.76976 6.68013 4.86695C6.54716 4.96414 6.38673 5.01653 6.22203 5.01653C6.05732 5.01653 5.89689 4.96414 5.76392 4.86695C5.63095 4.76976 5.53234 4.6328 5.48234 4.47587C5.38854 4.1933 5.12207 1.36596 5.12207 1.09995C5.12207 0.808267 5.23793 0.528525 5.44416 0.322251Z" fill="#4DBDF5"/>
      <path d="M1.6621 3.09785C1.53692 3.02343 1.39821 2.9746 1.25402 2.9542C1.10982 2.9338 0.963012 2.94224 0.822105 2.97903C0.681198 3.01582 0.548998 3.08022 0.433175 3.1685C0.317353 3.25678 0.220213 3.36717 0.147392 3.49329C0.074571 3.61941 0.0275185 3.75873 0.00896415 3.90317C-0.00959018 4.04761 0.000723094 4.1943 0.0393056 4.33473C0.0778882 4.47515 0.143972 4.60652 0.233723 4.7212C0.323474 4.83589 0.435105 4.93161 0.56214 5.00282C0.792445 5.13582 3.3741 6.31884 3.66553 6.37951C3.82641 6.41463 3.99429 6.39769 4.14491 6.33113C4.29552 6.26458 4.42108 6.15185 4.50342 6.00925C4.58576 5.86665 4.62062 5.70156 4.60297 5.53784C4.58531 5.37412 4.51606 5.22026 4.40522 5.09848C4.20758 4.87518 1.8924 3.23085 1.6621 3.09785Z" fill="#4DBDF5"/>
      <path d="M11.8809 5.0015C11.651 5.13521 9.06938 6.31823 8.77748 6.37819C8.61658 6.41342 8.44818 6.39584 8.29751 6.32929C8.14684 6.26275 8.02124 6.15 7.9389 6.00735C7.85656 5.8647 7.82174 5.69955 7.83947 5.5358C7.85721 5.37205 7.92659 5.21818 8.03756 5.09647C8.23543 4.87387 10.5506 3.22954 10.7811 3.09654C10.9062 3.02433 11.0443 2.97747 11.1875 2.95862C11.3307 2.93978 11.4762 2.94932 11.6157 2.98671C11.7552 3.02409 11.886 3.08859 12.0006 3.17652C12.1151 3.26445 12.2113 3.37408 12.2835 3.49916C12.3557 3.62425 12.4026 3.76232 12.4214 3.90552C12.4403 4.04871 12.4307 4.19421 12.3933 4.33372C12.3559 4.47323 12.2914 4.604 12.2035 4.71858C12.1156 4.83316 12.006 4.9293 11.8809 5.0015Z" fill="#4DBDF5"/>
      <path d="M8.77752 7.62158C9.06896 7.68225 11.6506 8.86527 11.8809 8.99827C12.1335 9.1441 12.3186 9.38431 12.3941 9.66606C12.4696 9.9478 12.4301 10.248 12.2842 10.5006C12.1384 10.7532 11.8982 10.9376 11.6164 11.0131C11.3347 11.0886 11.0345 11.0491 10.7819 10.9032C10.5514 10.77 8.23617 9.12591 8.0383 8.9033C7.92706 8.78165 7.85745 8.62773 7.83955 8.46386C7.82165 8.29998 7.8564 8.13467 7.93876 7.99187C8.02112 7.84907 8.1468 7.7362 8.29761 7.66962C8.44842 7.60305 8.61651 7.58622 8.77752 7.62158Z" fill="#4DBDF5"/>
      <path d="M6.22202 8.98242C6.05748 8.98307 5.89735 9.0357 5.76451 9.13279C5.63167 9.22989 5.53291 9.36648 5.48234 9.52306C5.38901 9.80564 5.12207 12.633 5.12207 12.899C5.12207 13.1907 5.23796 13.4705 5.44424 13.6768C5.65052 13.8831 5.9303 13.9989 6.22202 13.9989C6.51375 13.9989 6.79353 13.8831 6.99981 13.6768C7.20609 13.4705 7.32198 13.1907 7.32198 12.899C7.32198 12.633 7.05551 9.80564 6.96171 9.52306C6.91114 9.36648 6.81238 9.22989 6.67954 9.13279C6.5467 9.0357 6.38657 8.98307 6.22202 8.98242Z" fill="#4DBDF5"/>
      <path d="M0.563117 8.99737C0.792955 8.86367 3.37461 7.68065 3.66651 7.62068C3.82739 7.58556 3.99573 7.6032 4.14635 7.66976C4.29697 7.73631 4.42252 7.84904 4.50486 7.99164C4.5872 8.13424 4.62206 8.29933 4.60441 8.46305C4.58676 8.62677 4.5175 8.78063 4.40666 8.9024C4.20856 9.12501 1.89338 10.7693 1.66307 10.9023C1.5379 10.9768 1.39919 11.0256 1.25499 11.046C1.1108 11.0664 0.963989 11.0579 0.823081 11.0212C0.682174 10.9844 0.549974 10.92 0.434152 10.8317C0.318329 10.7434 0.221189 10.633 0.148369 10.5069C0.0755476 10.3808 0.028495 10.2415 0.00994071 10.097C-0.00861362 9.95258 0.00169966 9.80589 0.0402822 9.66546C0.0788647 9.52504 0.144948 9.39367 0.234699 9.27898C0.32445 9.1643 0.436082 9.06858 0.563117 8.99737Z" fill="#4DBDF5"/>
    </svg>
  );
}

type PageEntry = { key: string; path: string };

export default function CoverPage({ onTrigger }: { onTrigger: (entry: PageEntry) => void }) {
  const [hovered, setHovered] = React.useState<string | null>(null);
  const [focused, setFocused] = React.useState<string | null>(null);

  React.useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const keys = PAGES.map(p => p.key);
        const idx = keys.indexOf(focused ?? keys[0]);
        setFocused(e.key === 'ArrowDown'
          ? keys[(idx + 1) % keys.length]
          : keys[(idx - 1 + keys.length) % keys.length]);
      } else if (e.key === 'Enter' && focused) {
        const page = PAGES.find(p => p.key === focused);
        if (page) onTrigger(page);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [focused, onTrigger]);

  return (
    <div className="cover-root">
      <div className="cover-glow-primary" />
      <div className="cover-glow-secondary" />
      <div className="cover-content">
        <WalmartSpark />

        <h1 className="cover-title">Future of Advertising</h1>
        <p className="cover-timestamp">{LAST_UPDATED}</p>

        <nav className="cover-nav">
          {PAGES.map((page) => (
            <button
              key={page.key}
              className={`cover-nav-btn${page.key === 'M' || page.key === '5' ? ' cover-nav-btn--gap' : ''}`}
              onClick={() => onTrigger(page)}
              onMouseEnter={() => { setHovered(page.key); setFocused(null); }}
              onMouseLeave={() => setHovered(null)}
            >
              <span
                className="cover-badge"
                data-active={hovered === page.key || focused === page.key}
                data-menu={page.key === 'M'}
              >
                {page.key}
              </span>
              <span className="cover-label">{page.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
