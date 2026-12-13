import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

export interface IconProps {
  size?: number;
  color?: string;
  filled?: boolean;
}

export const AppShieldIcon = ({ size = 20, color = '#3A6DF0' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 2L4 5.5V11.5C4 16.8 7.4 21.6 12 23C16.6 21.6 20 16.8 20 11.5V5.5L12 2Z"
      fill={color}
      fillOpacity={0.14}
      stroke={color}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    <Path
      d="M9 12.2L11.2 14.4L15.5 10"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const AppStarIcon = ({ size = 16, color = '#E54D4B' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <Path d="M12 2.5L14.9 8.4L21.4 9.3L16.7 13.9L17.8 20.4L12 17.3L6.2 20.4L7.3 13.9L2.6 9.3L9.1 8.4L12 2.5Z" />
  </Svg>
);

export const AppQrIcon = ({ size = 20, color = '#3A6DF0' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x={3} y={3} width={7} height={7} rx={1.2} stroke={color} strokeWidth={1.8} />
    <Rect x={14} y={3} width={7} height={7} rx={1.2} stroke={color} strokeWidth={1.8} />
    <Rect x={3} y={14} width={7} height={7} rx={1.2} stroke={color} strokeWidth={1.8} />
    <Rect x={5.5} y={5.5} width={2} height={2} fill={color} />
    <Rect x={16.5} y={5.5} width={2} height={2} fill={color} />
    <Rect x={5.5} y={16.5} width={2} height={2} fill={color} />
    <Path
      d="M14 14H17V17H14V14ZM18 18H21V21H18V18ZM18 14H21V16H18V14ZM14 19H16V21H14V19Z"
      fill={color}
    />
  </Svg>
);

export const AppSearchIcon = ({ size = 20, color = '#94A3B8' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx={11} cy={11} r={7} stroke={color} strokeWidth={1.9} />
    <Path d="M16.5 16.5L21 21" stroke={color} strokeWidth={1.9} strokeLinecap="round" />
  </Svg>
);

export const AppArrowRightIcon = ({ size = 18, color = '#FFFFFF' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M5 12H19M19 12L13 6M19 12L13 18"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const AppArrowUpRightIcon = ({ size = 16, color = '#1D4ED8' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M7 17L17 7M17 7H8M17 7V16"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const AppChevronRightIcon = ({ size = 20, color = '#94A3B8' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M9 6L15 12L9 18"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const AppChevronLeftIcon = ({ size = 22, color = '#0F172A' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M15 6L9 12L15 18"
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const AppGlobeIcon = ({ size = 18, color = '#3A6DF0' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={1.8} />
    <Path
      d="M3.6 9H20.4M3.6 15H20.4M12 3C14.5 5.6 15.8 8.8 15.8 12C15.8 15.2 14.5 18.4 12 21C9.5 18.4 8.2 15.2 8.2 12C8.2 8.8 9.5 5.6 12 3Z"
      stroke={color}
      strokeWidth={1.6}
    />
  </Svg>
);

export const AppBellIcon = ({ size = 20, color = '#1E293B' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M18 8C18 4.7 15.3 2 12 2C8.7 2 6 4.7 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z"
      stroke={color}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    <Path
      d="M10.3 20C10.7 20.6 11.3 21 12 21C12.7 21 13.3 20.6 13.7 20"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
  </Svg>
);

export const AppFilterIcon = ({ size = 20, color = '#FFFFFF' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M4 6H20M7 12H17M10 18H14" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

export const AppBriefcaseIcon = ({ size = 22, color = '#3A6DF0', filled = false }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect
      x={3}
      y={7}
      width={18}
      height={13}
      rx={2.5}
      fill={filled ? color : 'none'}
      fillOpacity={filled ? 0.16 : 0}
      stroke={color}
      strokeWidth={filled ? 2 : 1.8}
    />
    <Path d="M8 7V5C8 3.9 8.9 3 10 3H14C15.1 3 16 3.9 16 5V7" stroke={color} strokeWidth={1.8} />
    <Path d="M3 12H21" stroke={color} strokeWidth={1.6} />
  </Svg>
);

export const AppUserIcon = ({ size = 22, color = '#3A6DF0', filled = false }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle
      cx={12}
      cy={8}
      r={4}
      fill={filled ? color : 'none'}
      fillOpacity={filled ? 0.2 : 0}
      stroke={color}
      strokeWidth={filled ? 2 : 1.8}
    />
    <Path
      d="M5 20C5 16.7 8.1 14 12 14C15.9 14 19 16.7 19 20"
      fill={filled ? color : 'none'}
      fillOpacity={filled ? 0.16 : 0}
      stroke={color}
      strokeWidth={filled ? 2 : 1.8}
      strokeLinecap="round"
    />
  </Svg>
);

export const AppHomeIcon = ({ size = 22, color = '#3A6DF0', filled = false }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M3 10.5L12 3L21 10.5V20C21 20.6 20.6 21 20 21H4C3.4 21 3 20.6 3 20V10.5Z"
      fill={filled ? color : 'none'}
      fillOpacity={filled ? 0.18 : 0}
      stroke={color}
      strokeWidth={filled ? 2.1 : 1.9}
      strokeLinejoin="round"
    />
    <Path d="M9.5 21V14.5H14.5V21" stroke={color} strokeWidth={filled ? 2.1 : 1.9} />
  </Svg>
);

export const AppGridIcon = ({ size = 22, color = '#3A6DF0', filled = false }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x={3} y={3} width={7.5} height={7.5} rx={2} fill={filled ? color : 'none'} fillOpacity={filled ? 0.2 : 0} stroke={color} strokeWidth={1.9} />
    <Rect x={13.5} y={3} width={7.5} height={7.5} rx={2} fill={filled ? color : 'none'} fillOpacity={filled ? 0.2 : 0} stroke={color} strokeWidth={1.9} />
    <Rect x={3} y={13.5} width={7.5} height={7.5} rx={2} fill={filled ? color : 'none'} fillOpacity={filled ? 0.2 : 0} stroke={color} strokeWidth={1.9} />
    <Rect x={13.5} y={13.5} width={7.5} height={7.5} rx={2} fill={filled ? color : 'none'} fillOpacity={filled ? 0.2 : 0} stroke={color} strokeWidth={1.9} />
  </Svg>
);

export const AppCalendarIcon = ({ size = 22, color = '#3A6DF0', filled = false }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect
      x={3}
      y={5}
      width={18}
      height={16}
      rx={2.5}
      fill={filled ? color : 'none'}
      fillOpacity={filled ? 0.16 : 0}
      stroke={color}
      strokeWidth={filled ? 2.1 : 1.9}
    />
    <Path d="M8 3V6.5M16 3V6.5M3 10H21" stroke={color} strokeWidth={1.9} strokeLinecap="round" />
  </Svg>
);

export const AppChatIcon = ({ size = 22, color = '#3A6DF0', filled = false }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M4 5.5C4 4.4 4.9 3.5 6 3.5H18C19.1 3.5 20 4.4 20 5.5V15.5C20 16.6 19.1 17.5 18 17.5H8L4 21V5.5Z"
      fill={filled ? color : 'none'}
      fillOpacity={filled ? 0.18 : 0}
      stroke={color}
      strokeWidth={filled ? 2.1 : 1.9}
      strokeLinejoin="round"
    />
  </Svg>
);

export const AppWalletIcon = ({ size = 22, color = '#3A6DF0', filled = false }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect
      x={3}
      y={6}
      width={18}
      height={13}
      rx={2.5}
      fill={filled ? color : 'none'}
      fillOpacity={filled ? 0.16 : 0}
      stroke={color}
      strokeWidth={filled ? 2.1 : 1.9}
    />
    <Path d="M16 12.5H21" stroke={color} strokeWidth={2} strokeLinecap="round" />
    <Circle cx={16.5} cy={12.5} r={1.2} fill={color} />
  </Svg>
);

export const AppMapPinIcon = ({ size = 16, color = '#E54D4B' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 21C12 21 18.5 14.8 18.5 9.8C18.5 6.2 15.6 3.3 12 3.3C8.4 3.3 5.5 6.2 5.5 9.8C5.5 14.8 12 21 12 21Z"
      stroke={color}
      strokeWidth={1.8}
    />
    <Circle cx={12} cy={9.8} r={2.3} fill={color} />
  </Svg>
);

export const AppClockIcon = ({ size = 16, color = '#3A6DF0' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx={12} cy={12} r={8.5} stroke={color} strokeWidth={1.8} />
    <Path d="M12 7.5V12.5L15 14" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
  </Svg>
);

export const AppPhoneIcon = ({ size = 18, color = '#3A6DF0' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M5.5 4.5H9L10.8 9L8.6 10.6C9.8 13 11.7 14.9 14.1 16.1L15.7 13.9L20.2 15.7V19.2C20.2 20.1 19.4 20.8 18.5 20.7C10.5 19.9 4.8 14.2 4 6.2C3.9 5.3 4.6 4.5 5.5 4.5Z"
      stroke={color}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
  </Svg>
);

export const AppHelpIcon = ({ size = 20, color = '#3A6DF0' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={1.8} />
    <Path
      d="M9.5 9.5C9.5 8.1 10.6 7 12 7C13.4 7 14.5 8.1 14.5 9.5C14.5 10.9 12 11.4 12 13.2"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
    <Circle cx={12} cy={16.5} r={1} fill={color} />
  </Svg>
);

export const AppInfoIcon = ({ size = 20, color = '#64748B' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={1.8} />
    <Path d="M12 11V16.5" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    <Circle cx={12} cy={7.8} r={1} fill={color} />
  </Svg>
);

export const AppLogOutIcon = ({ size = 20, color = '#E54D4B' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M15 4H7C5.9 4 5 4.9 5 6V18C5 19.1 5.9 20 7 20H15"
      stroke={color}
      strokeWidth={1.9}
      strokeLinecap="round"
    />
    <Path
      d="M11 12H20M20 12L16.8 8.8M20 12L16.8 15.2"
      stroke={color}
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const AppCheckIcon = ({ size = 18, color = '#10B981' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx={12} cy={12} r={9} fill={color} fillOpacity={0.15} stroke={color} strokeWidth={1.8} />
    <Path
      d="M8.5 12.2L11 14.7L15.8 9.8"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const AppCloseIcon = ({ size = 18, color = '#94A3B8' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M6 6L18 18M18 6L6 18" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

export const AppRefreshIcon = ({ size = 18, color = '#FFFFFF' }: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M20 11C19.5 6.8 16 3.5 11.7 3.5C7.1 3.5 3.4 7.2 3.4 11.8C3.4 16.4 7.1 20.1 11.7 20.1C15 20.1 17.8 18.2 19.2 15.4"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
    />
    <Path
      d="M20 5.5V11H14.5"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const ServiceCategoryIcon = ({
  categoryKey,
  size = 24,
  color = '#3A6DF0',
}: {
  categoryKey: string;
  size?: number;
  color?: string;
}) => {
  switch (categoryKey) {
    case 'plumbing':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M12 3C12 3 6 10.2 6 14.5C6 17.8 8.7 20.5 12 20.5C15.3 20.5 18 17.8 18 14.5C18 10.2 12 3 12 3Z"
            fill={color}
            fillOpacity={0.14}
            stroke={color}
            strokeWidth={1.8}
          />
        </Svg>
      );
    case 'electrical':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M13 2L4.5 13H11.5L10.5 22L19.5 10.5H12.5L13 2Z"
            fill={color}
            fillOpacity={0.14}
            stroke={color}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
        </Svg>
      );
    case 'carpentry':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M14.5 4.5L19.5 9.5L17 12L12 7L14.5 4.5ZM11.5 10.5L4.5 17.5L6.5 19.5L13.5 12.5"
            stroke={color}
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      );
    case 'painting':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Rect
            x={4}
            y={4}
            width={13}
            height={5}
            rx={1.2}
            fill={color}
            fillOpacity={0.16}
            stroke={color}
            strokeWidth={1.8}
          />
          <Path
            d="M17 6.5H20V11L12 13V16M10.5 16H13.5V21H10.5V16Z"
            stroke={color}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
        </Svg>
      );
    case 'cleaning':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M4 10L12 4L20 10V19C20 19.6 19.6 20 19 20H5C4.4 20 4 19.6 4 19V10Z"
            fill={color}
            fillOpacity={0.12}
            stroke={color}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          <Path d="M9.5 20V14H14.5V20" stroke={color} strokeWidth={1.8} />
        </Svg>
      );
    case 'hairBeauty':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Circle cx={7} cy={17} r={3} stroke={color} strokeWidth={1.8} />
          <Circle cx={17} cy={17} r={3} stroke={color} strokeWidth={1.8} />
          <Path d="M9.2 14.8L18 4M14.8 14.8L6 4" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
        </Svg>
      );
    case 'mechanic':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M5 12L7 6H17L19 12M4 12H20V17H4V12Z"
            fill={color}
            fillOpacity={0.12}
            stroke={color}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          <Circle cx={7.5} cy={17} r={1.8} fill={color} />
          <Circle cx={16.5} cy={17} r={1.8} fill={color} />
        </Svg>
      );
    case 'acRepair':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M12 3V21M4.2 7.5L19.8 16.5M19.8 7.5L4.2 16.5"
            stroke={color}
            strokeWidth={1.8}
            strokeLinecap="round"
          />
        </Svg>
      );
    case 'gardening':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M12 20V10M12 10C12 6 15.5 4 19 4C19 8 16.5 10 12 10ZM12 13C12 9.5 8.5 7.5 5 7.5C5 11.5 7.5 13 12 13Z"
            fill={color}
            fillOpacity={0.14}
            stroke={color}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
        </Svg>
      );
    case 'moving':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M3 6H14V16H3V6ZM14 10H18.5L21 13V16H14V10Z"
            fill={color}
            fillOpacity={0.12}
            stroke={color}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          <Circle cx={7} cy={18} r={2} stroke={color} strokeWidth={1.8} />
          <Circle cx={17.5} cy={18} r={2} stroke={color} strokeWidth={1.8} />
        </Svg>
      );
    case 'laundry':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M8 4L10 6H14L16 4L20 7L18 11H16V20H8V11H6L4 7L8 4Z"
            fill={color}
            fillOpacity={0.12}
            stroke={color}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
        </Svg>
      );
    case 'repair':
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M14.7 6.3A4.5 4.5 0 0 0 8.5 12.5L4 17L7 20L11.5 15.5A4.5 4.5 0 0 0 17.7 9.3L15 12L12 9L14.7 6.3Z"
            fill={color}
            fillOpacity={0.14}
            stroke={color}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
        </Svg>
      );
  }
};
