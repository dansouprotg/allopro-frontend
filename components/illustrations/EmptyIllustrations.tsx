import React from 'react';
import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';

export type EmptyVariant =
  | 'bookings'
  | 'messages'
  | 'providers'
  | 'notifications'
  | 'search'
  | 'error';

/**
 * 6 transparent-background flat-vector empty state illustrations over soft palette blobs.
 */
export const EmptyIllustration = ({
  variant,
  size = 148,
}: {
  variant: EmptyVariant;
  size?: number;
}) => {
  const isWarm = variant === 'messages' || variant === 'notifications' || variant === 'error';
  const blobMain = isWarm ? '#FEF1F1' : '#EDF2FE';
  const blobAccent = isWarm ? '#FDE2E2' : '#D9E4FC';

  return (
    <Svg width={size} height={size} viewBox="0 0 180 180" fill="none">
      {/* Organic soft tinted backdrop blobs (transparent outside) */}
      <Circle cx="90" cy="92" r="74" fill={blobMain} />
      <Circle cx="134" cy="48" r="24" fill={blobAccent} />
      <Circle cx="42" cy="126" r="18" fill={blobAccent} />
      <Ellipse cx="90" cy="158" rx="46" ry="6" fill="#172554" fillOpacity={0.08} />

      {/* Base Character Torso (red cap + blue overalls family) */}
      <Path
        d="M52 124C52 110 64 104 88 104C112 104 124 110 124 124L126 154H50L52 124Z"
        fill="#FFFFFF"
      />
      <Rect x="60" y="114" width="56" height="40" rx="10" fill="#3A6DF0" />
      <Rect x="66" y="102" width="10" height="16" rx="4" fill="#1D4ED8" />
      <Rect x="100" y="102" width="10" height="16" rx="4" fill="#1D4ED8" />
      <Rect x="82" y="88" width="12" height="16" rx="6" fill="#8D5524" />
      <Circle cx="88" cy="72" r="20" fill="#A5693D" />

      {/* Women Hair Accent for bookings & notifications */}
      {(variant === 'bookings' || variant === 'notifications') && (
        <Path
          d="M67 74C67 64 76 56 88 56C100 56 109 64 109 74C109 82 105 86 102 86H74C71 86 67 82 67 74Z"
          fill="#2A1B12"
        />
      )}
      <Circle cx="88" cy="72" r="19" fill={variant === 'search' ? '#7A4924' : '#A5693D'} />

      {/* Red Cap */}
      <Path d="M67 62C67 49 77 42 88 42C99 42 109 49 109 62H67Z" fill="#E54D4B" />
      <Rect x="64" y="59" width="48" height="6" rx="3" fill="#D43D3B" />

      {/* Friendly Face */}
      <Circle cx="81" cy="72" r="2.2" fill="#0F172A" />
      <Circle cx="95" cy="72" r="2.2" fill="#0F172A" />
      {variant === 'error' ? (
        <Path d="M83 82C86 79 90 79 93 82" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
      ) : (
        <Path d="M82 79C85 83 91 83 94 79" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
      )}

      {/* Scene-specific Props */}
      {variant === 'bookings' && (
        <>
          <Rect x="108" y="86" width="44" height="44" rx="12" fill="#FFFFFF" />
          <Rect x="108" y="86" width="44" height="13" rx="6" fill="#3A6DF0" />
          <Circle cx="120" cy="86" r="3" fill="#172554" />
          <Circle cx="140" cy="86" r="3" fill="#172554" />
          <Circle cx="130" cy="114" r="9" fill="#EDF2FE" />
          <Path
            d="M126 114L129 117L135 111"
            stroke="#3A6DF0"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {variant === 'messages' && (
        <>
          <Rect x="106" y="42" width="46" height="28" rx="12" fill="#3A6DF0" />
          <Circle cx="121" cy="56" r="2.5" fill="#FFFFFF" />
          <Circle cx="129" cy="56" r="2.5" fill="#FFFFFF" />
          <Circle cx="137" cy="56" r="2.5" fill="#FFFFFF" />
          <Rect x="28" y="54" width="38" height="24" rx="10" fill="#E54D4B" />
          <Path d="M38 66H56" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}

      {variant === 'providers' && (
        <>
          <Circle cx="130" cy="96" r="18" fill="#FFFFFF" stroke="#3A6DF0" strokeWidth="4" />
          <Path d="M142 110L154 124" stroke="#172554" strokeWidth="5" strokeLinecap="round" />
          <Path
            d="M130 89L132.4 94L138 94.8L134 98.7L135 104L130 101.4L125 104L126 98.7L122 94.8L127.6 94Z"
            fill="#E54D4B"
          />
        </>
      )}

      {variant === 'notifications' && (
        <>
          <Path
            d="M132 76C124 76 120 82 120 90V102L115 108H149L144 102V90C144 82 140 76 132 76Z"
            fill="#E54D4B"
          />
          <Circle cx="132" cy="112" r="4" fill="#172554" />
          <Path d="M150 82C154 86 154 94 150 98" stroke="#3A6DF0" strokeWidth="2.5" strokeLinecap="round" />
          <Path d="M114 82C110 86 110 94 114 98" stroke="#3A6DF0" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}

      {variant === 'search' && (
        <>
          <Rect x="114" y="88" width="38" height="44" rx="10" fill="#FFFFFF" />
          <Path d="M124 102H142M124 112H136" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
          <Circle cx="144" cy="122" r="12" fill="#EDF2FE" stroke="#3A6DF0" strokeWidth="3.5" />
          <Path d="M152 131L159 138" stroke="#E54D4B" strokeWidth="4" strokeLinecap="round" />
        </>
      )}

      {variant === 'error' && (
        <>
          <Circle cx="134" cy="96" r="18" fill="#E54D4B" />
          <Path d="M134 88V97" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <Circle cx="134" cy="104" r="2.2" fill="#FFFFFF" />
        </>
      )}
    </Svg>
  );
};
