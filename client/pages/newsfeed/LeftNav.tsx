import * as React from 'react';
import { useLocation } from 'react-router-dom';
import { Icon } from '../../components/ld/Icons';
import { useAnimatedNavigate as useNavigate } from '../../utils/PageTransition';

// ─── Icon assets ──────────────────────────────────────────────────────────────
const GRAY_FILTER = 'brightness(0) saturate(100%) invert(47%) sepia(6%) saturate(319%) hue-rotate(195deg) brightness(95%) contrast(89%)';
const BLUE_FILTER = 'brightness(0) saturate(100%) invert(19%) sepia(96%) saturate(2736%) hue-rotate(214deg) brightness(94%) contrast(99%)';

const MegaphoneIcon = () => (
  <img src="https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2Fb69ec2f179784bde80ae370ed5c9c887"
    alt="" width={16} height={16}
    style={{ objectFit: 'contain', display: 'block', flexShrink: 0, filter: GRAY_FILTER }} />
);
const BarChartIcon = ({ active }: { active?: boolean }) => (
  <img src="https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F95814703710f4ecb80a23f6601515bac"
    alt="" width={16} height={16}
    style={{ objectFit: 'contain', display: 'block', flexShrink: 0, filter: active ? BLUE_FILTER : GRAY_FILTER }} />
);
const ToolboxIcon = () => (
  <img src="https://cdn.builder.io/api/v1/image/assets%2F02297b1ff48d4a2f8e4d9ed415c47ecf%2F6f75d1d2424341919e55e98cf4b68ee5"
    alt="" width={16} height={16}
    style={{ objectFit: 'contain', display: 'block', flexShrink: 0, filter: GRAY_FILTER }} />
);
const DotIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

// ─── Nav structure ────────────────────────────────────────────────────────────
interface NavEntry {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  sub?: boolean;
  onClick?: () => void;
}

const NAV_ITEMS: NavEntry[] = [
  { icon: <Icon name="Home" size="small" />,         label: 'Home',         active: true },
  { icon: <MegaphoneIcon />,                         label: 'Campaigns' },
  { icon: <BarChartIcon />,                          label: 'Performance' },
  { icon: <DotIcon />,                               label: 'Insights',     sub: true },
  { icon: <DotIcon />,                               label: 'Media plan',   sub: true },
  { icon: <DotIcon />,                               label: 'Reports',      sub: true },
  { icon: <Icon name="Users" size="small" />,        label: 'Audiences' },
  { icon: <ToolboxIcon />,                           label: 'Tools' },
  { icon: <Icon name="Image" size="small" />,        label: 'Creative Hub' },
];

// ─── Single row item ──────────────────────────────────────────────────────────
function NavRow({ entry, expanded }: { entry: NavEntry; expanded: boolean }) {
  const { icon, label, active, sub, onClick } = entry;

  return (
    <div onClick={onClick} style={{
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      height: sub ? 28 : 34,
      paddingLeft: expanded ? (sub ? 20 : 6) : 0,
      paddingRight: expanded ? 8 : 0,
      borderRadius: 8,
      backgroundColor: active ? '#EFF6FF' : 'transparent',
      cursor: 'pointer',
      color: active ? '#0071DC' : '#4A4B4F',
      width: expanded ? '100%' : 36,
      justifyContent: expanded ? 'flex-start' : 'center',
      flexShrink: 0,
      transition: 'padding 0.18s ease, width 0.18s ease',
    }}>
      {/* Icon — constrained so it doesn't grow */}
      <div style={{ width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        {icon}
      </div>
      {/* Label fades in */}
      {expanded && (
        <span style={{
          fontSize: 13,
          fontWeight: active ? 600 : 400,
          color: active ? '#0053E2' : '#2E2F32',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
        }}>
          {label}
        </span>
      )}
    </div>
  );
}

// ─── LeftNav ──────────────────────────────────────────────────────────────────
export default function LeftNav() {
  const [expanded, setExpanded] = React.useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isMediaPlanning = location.pathname === '/media-planning';
  const isPerformance = location.pathname === '/5-performance';
  const isHome = !isMediaPlanning && !isPerformance;

  const navItems: NavEntry[] = [
    { icon: <Icon name="Home" size="small" />, label: 'Home', active: isHome, onClick: () => navigate('/1-newsfeed') },
    { icon: <MegaphoneIcon />, label: 'Campaigns' },
    { icon: <BarChartIcon active={isPerformance} />, label: 'Performance', active: isPerformance, onClick: () => navigate('/5-performance') },
    { icon: <DotIcon />, label: 'Insights', sub: true },
    { icon: <DotIcon />, label: 'Media planning', sub: true, active: isMediaPlanning, onClick: () => navigate('/media-planning') },
    { icon: <DotIcon />, label: 'Reports', sub: true },
    { icon: <Icon name="Users" size="small" />, label: 'Audiences' },
    { icon: <ToolboxIcon />, label: 'Tools' },
    { icon: <Icon name="Image" size="small" />, label: 'Creative Hub' },
  ];

  return (
    <div
      style={{ width: 48, flexShrink: 0, position: 'relative', zIndex: 30 }}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: expanded ? 200 : 48,
        height: '100%',
        backgroundColor: '#FFFFFF',
        borderRight: '1px solid #E8EAED',
        display: 'flex',
        flexDirection: 'column',
        paddingTop: 12,
        paddingBottom: 16,
        paddingLeft: expanded ? 8 : 6,
        paddingRight: expanded ? 8 : 6,
        justifyContent: 'space-between',
        overflow: 'hidden',
        transition: 'width 0.2s ease, padding 0.2s ease',
        boxShadow: expanded ? '2px 0 8px rgba(0,0,0,0.08)' : 'none',
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {navItems.map((item, i) => (
            <NavRow key={i} entry={item} expanded={expanded} />
          ))}
        </div>
        <NavRow
          entry={{ icon: <Icon name="Lock" size="small" />, label: 'Lock' }}
          expanded={expanded}
        />
      </div>
    </div>
  );
}
