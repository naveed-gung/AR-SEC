import React from 'react';
import Svg, { Path, Line, Circle, Rect, G, Defs, LinearGradient, Stop } from 'react-native-svg';
import { ViewStyle } from 'react-native';

export interface LogoProps {
  size?: number;
  width?: number;
  height?: number;
  style?: ViewStyle;
}

export const ArSecLogo: React.FC<LogoProps> = ({ size: sizeProp, width, height, style }) => {
  const size = sizeProp || width || height || 120;
  const scale = size / 120;
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120" fill="none" style={style}>
      <Defs>
        <LinearGradient id="logoGrad" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor="#d4a426" />
          <Stop offset="1" stopColor="#8a6b18" />
        </LinearGradient>
        <LinearGradient id="shieldGrad" x1="60" y1="15" x2="60" y2="105" gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor="#d4a426" stopOpacity="0.2" />
          <Stop offset="1" stopColor="#d4a426" stopOpacity="0.05" />
        </LinearGradient>
      </Defs>
      {/* Outer hexagonal frame */}
      <Path
        d="M60 5L105 30v60L60 115 15 90V30z"
        stroke="url(#logoGrad)"
        strokeWidth="2"
        fill="url(#shieldGrad)"
      />
      {/* Inner shield */}
      <Path
        d="M60 20L90 35v35c0 15-30 25-30 25S30 85 30 70V35z"
        stroke="#d4a426"
        strokeWidth="1.5"
        fill="none"
        opacity={0.6}
      />
      {/* Crosshair / scan reticle */}
      <Circle cx="60" cy="55" r="18" stroke="#d4a426" strokeWidth="1.5" strokeDasharray="4 3" opacity={0.8} />
      <Circle cx="60" cy="55" r="8" stroke="#d4a426" strokeWidth="1" opacity={0.5} />
      <Circle cx="60" cy="55" r="2" fill="#d4a426" />
      {/* Crosshair lines */}
      <Line x1="60" y1="32" x2="60" y2="42" stroke="#d4a426" strokeWidth="1.5" strokeLinecap="round" />
      <Line x1="60" y1="68" x2="60" y2="78" stroke="#d4a426" strokeWidth="1.5" strokeLinecap="round" />
      <Line x1="37" y1="55" x2="47" y2="55" stroke="#d4a426" strokeWidth="1.5" strokeLinecap="round" />
      <Line x1="73" y1="55" x2="83" y2="55" stroke="#d4a426" strokeWidth="1.5" strokeLinecap="round" />
      {/* Corner brackets */}
      <Path d="M25 25l8-3v6" stroke="#d4a426" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity={0.4} />
      <Path d="M95 25l-8-3v6" stroke="#d4a426" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity={0.4} />
      <Path d="M25 95l8 3v-6" stroke="#d4a426" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity={0.4} />
      <Path d="M95 95l-8 3v-6" stroke="#d4a426" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" opacity={0.4} />
      {/* Signal waves (right side) */}
      <Path d="M78 45a12 12 0 010 20" stroke="#d4a426" strokeWidth="1" strokeLinecap="round" opacity={0.4} />
      <Path d="M83 40a18 18 0 010 30" stroke="#d4a426" strokeWidth="1" strokeLinecap="round" opacity={0.25} />
      {/* Data lines */}
      <Rect x="38" y="88" width="44" height="1" fill="#d4a426" opacity={0.3} />
      <Rect x="44" y="92" width="32" height="1" fill="#d4a426" opacity={0.2} />
      <Rect x="50" y="96" width="20" height="1" fill="#d4a426" opacity={0.15} />
    </Svg>
  );
};
