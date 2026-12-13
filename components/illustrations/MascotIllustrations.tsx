import React from 'react';
import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';

/**
 * Transparent-background flat-vector Allo Rapido hero mascot for Welcome screen.
 */
export const WelcomeHeroIllustration = ({
  width = 220,
  height = 200,
}: {
  width?: number;
  height?: number;
}) => (
  <Svg width={width} height={height} viewBox="0 0 240 210" fill="none">
    {/* Soft translucent brand accent blobs */}
    <Circle cx="122" cy="112" r="82" fill="#FFFFFF" fillOpacity={0.14} />
    <Circle cx="176" cy="54" r="24" fill="#60A5FA" fillOpacity={0.28} />
    <Circle cx="52" cy="84" r="14" fill="#E54D4B" fillOpacity={0.3} />
    <Ellipse cx="122" cy="198" rx="68" ry="8" fill="#0F172A" fillOpacity={0.18} />

    {/* Left raised arm holding cordless drill */}
    <Path
      d="M78 118C62 114 54 100 58 84L74 86C72 96 76 102 88 104Z"
      fill="#9C623E"
    />
    {/* Cordless Drill (Blue/Navy) */}
    <Rect x="32" y="54" width="38" height="20" rx="8" fill="#1D4ED8" />
    <Rect x="22" y="60" width="12" height="8" rx="3" fill="#60A5FA" />
    <Path d="M52 72L60 94H48L44 72Z" fill="#172554" />
    <Circle cx="56" cy="88" r="7" fill="#9C623E" />

    {/* Right arm holding toolbox */}
    <Path
      d="M164 114C178 116 184 134 176 148L162 142C166 134 164 128 156 126Z"
      fill="#9C623E"
    />

    {/* White Undershirt */}
    <Path
      d="M78 110C78 98 92 92 120 92C148 92 162 98 162 110L166 190H74L78 110Z"
      fill="#FFFFFF"
    />
    {/* Shirt collar shadow */}
    <Path d="M104 93C110 103 130 103 136 93Z" fill="#E2E8F0" />

    {/* Blue Overalls */}
    <Rect x="86" y="120" width="68" height="72" rx="14" fill="#2563EB" />
    <Rect x="94" y="96" width="13" height="30" rx="5" fill="#1D4ED8" />
    <Rect x="133" y="96" width="13" height="30" rx="5" fill="#1D4ED8" />
    <Circle cx="100.5" cy="126" r="3" fill="#F8FAFC" />
    <Circle cx="139.5" cy="126" r="3" fill="#F8FAFC" />
    {/* Chest pocket */}
    <Rect x="104" y="132" width="32" height="24" rx="7" fill="#1D4ED8" />
    <Rect x="110" y="128" width="6" height="9" rx="2" fill="#E54D4B" />
    <Rect x="119" y="127" width="6" height="10" rx="2" fill="#60A5FA" />

    {/* Red Toolbox in foreground */}
    <Path
      d="M128 144C128 139 132 136 138 136H156C162 136 166 139 166 144V149H128V144Z"
      fill="#172554"
    />
    <Rect x="118" y="146" width="58" height="36" rx="10" fill="#E54D4B" />
    <Rect x="118" y="158" width="58" height="6" fill="#D43D3B" />
    <Rect x="142" y="155" width="10" height="10" rx="3" fill="#FFFFFF" />
    <Circle cx="147" cy="147" r="7" fill="#9C623E" />

    {/* Neck */}
    <Rect x="110" y="75" width="20" height="20" rx="9" fill="#814E2E" />
    {/* Ears */}
    <Circle cx="91" cy="58" r="6" fill="#814E2E" />
    <Circle cx="149" cy="58" r="6" fill="#814E2E" />
    {/* Head */}
    <Circle cx="120" cy="55" r="28" fill="#9C623E" />

    {/* Hair under cap */}
    <Path d="M93 48C93 34 106 26 120 26C134 26 147 34 147 48Z" fill="#2A1B12" />

    {/* Red Cap */}
    <Path d="M90 43C90 25 104 16 120 16C136 16 150 25 150 43H90Z" fill="#E54D4B" />
    <Rect x="86" y="38" width="68" height="9" rx="4.5" fill="#D43D3B" />
    <Circle cx="120" cy="30" r="6" fill="#FFFFFF" fillOpacity={0.9} />

    {/* Face */}
    <Path d="M103 48C106 45 111 45 114 48" stroke="#2A1B12" strokeWidth="2.4" strokeLinecap="round" />
    <Path d="M126 48C129 45 134 45 137 48" stroke="#2A1B12" strokeWidth="2.4" strokeLinecap="round" />
    <Circle cx="109" cy="55" r="3" fill="#1E293B" />
    <Circle cx="131" cy="55" r="3" fill="#1E293B" />
    <Circle cx="102" cy="61" r="4" fill="#E54D4B" fillOpacity={0.28} />
    <Circle cx="138" cy="61" r="4" fill="#E54D4B" fillOpacity={0.28} />
    <Path
      d="M111 65C114 70 126 70 129 65"
      stroke="#2A1B12"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
  </Svg>
);

/**
 * Transparent-background Allo Rapido specialist bleeding cleanly inside PromoCard.
 */
export const PromoMascotIllustration = ({
  width = 148,
  height = 166,
}: {
  width?: number;
  height?: number;
}) => (
  <Svg width={width} height={height} viewBox="0 0 160 180" fill="none">
    {/* Subtle translucent circle glow behind character */}
    <Circle cx="92" cy="108" r="64" fill="#FFFFFF" fillOpacity={0.14} />

    {/* Raised Wrench Arm */}
    <Path d="M48 118C32 112 24 98 28 84L42 88C40 96 44 102 54 106Z" fill="#734225" />
    {/* Wrench */}
    <Path
      d="M20 56C16 61 17 69 23 73L34 84L42 76L31 65C33 59 31 53 26 51L23 58L19 55Z"
      fill="#F1F5F9"
    />
    <Circle cx="34" cy="84" r="7" fill="#734225" />

    {/* White Shirt */}
    <Path
      d="M50 112C50 98 64 92 92 92C120 92 134 98 134 112L138 180H46L50 112Z"
      fill="#FFFFFF"
    />

    {/* Blue Overalls */}
    <Rect x="58" y="118" width="68" height="64" rx="12" fill="#1D4ED8" />
    <Rect x="66" y="96" width="12" height="28" rx="4" fill="#3A6DF0" />
    <Rect x="106" y="96" width="12" height="28" rx="4" fill="#3A6DF0" />
    <Circle cx="72" cy="124" r="2.8" fill="#FFFFFF" />
    <Circle cx="112" cy="124" r="2.8" fill="#FFFFFF" />
    <Rect x="76" y="132" width="32" height="24" rx="7" fill="#172554" />
    <Path
      d="M86 144L90 148L99 139"
      stroke="#FFFFFF"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Neck & Ears */}
    <Rect x="83" y="75" width="18" height="20" rx="8" fill="#61361E" />
    <Circle cx="65" cy="58" r="5.5" fill="#61361E" />
    <Circle cx="119" cy="58" r="5.5" fill="#61361E" />

    {/* Head */}
    <Circle cx="92" cy="55" r="26" fill="#734225" />

    {/* Red Cap */}
    <Path d="M64 43C64 26 77 18 92 18C107 18 120 26 120 43H64Z" fill="#E54D4B" />
    <Rect x="60" y="38" width="64" height="8" rx="4" fill="#D43D3B" />

    {/* Friendly Eyes & Smile */}
    <Circle cx="82" cy="55" r="2.8" fill="#0F172A" />
    <Circle cx="102" cy="55" r="2.8" fill="#0F172A" />
    <Path
      d="M84 65C87 69 97 69 100 65"
      stroke="#0F172A"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
  </Svg>
);
