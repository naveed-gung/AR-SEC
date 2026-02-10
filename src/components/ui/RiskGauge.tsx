import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
  interpolate,
} from 'react-native-reanimated';
import Svg, { Circle, Text as SvgText, Path } from 'react-native-svg';
import { Colors, Fonts, FontSizes } from '../../constants/theme';
import { RiskLevel, RiskColors } from '../../constants/security';

const AnimatedSvgCircle = Animated.createAnimatedComponent(Circle);

export interface RiskGaugeProps {
  score?: number;
  value?: number;
  size?: number;
  strokeWidth?: number;
  style?: ViewStyle;
  showLabel?: boolean;
  animated?: boolean;
}

export const RiskGauge: React.FC<RiskGaugeProps> = ({
  score: scoreProp,
  value,
  size = 120,
  strokeWidth: strokeWidthProp,
  style,
  showLabel = true,
  animated = true,
}) => {
  const score = scoreProp ?? value ?? 0;
  const animValue = useSharedValue(0);
  const pulseValue = useSharedValue(0);

  const riskLevel = getRiskLevel(score);
  const riskColor = RiskColors[riskLevel];

  const effectiveStrokeWidth = strokeWidthProp ?? size * 0.08;
  const radius = (size - effectiveStrokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  React.useEffect(() => {
    if (animated) {
      animValue.value = withTiming(score / 100, { duration: 1500, easing: Easing.out(Easing.cubic) });
    } else {
      animValue.value = score / 100;
    }

    if (score >= 70) {
      pulseValue.value = withRepeat(
        withTiming(1, { duration: 1000 }),
        -1,
        true
      );
    }
  }, [score, animated]);

  const arcStyle = useAnimatedStyle(() => {
    const dashOffset = circumference * (1 - animValue.value * 0.75); // 270 degree arc
    return {
      strokeDashoffset: dashOffset,
    } as any;
  });

  // Calculate stroke dash offset directly for SVG
  const strokeDashoffset = circumference * (1 - (score / 100) * 0.75);

  return (
    <View style={[{ width: size, height: size }, style]}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Background arc */}
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={Colors.surfaceLight}
          strokeWidth={effectiveStrokeWidth}
          fill="none"
          strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`}
          strokeLinecap="round"
          transform={`rotate(135 ${center} ${center})`}
        />
        {/* Value arc */}
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={riskColor}
          strokeWidth={effectiveStrokeWidth}
          fill="none"
          strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(135 ${center} ${center})`}
        />
        {/* Score text */}
        <SvgText
          x={center}
          y={center - 4}
          textAnchor="middle"
          fill={riskColor}
          fontSize={size * 0.28}
          fontFamily={Fonts.mono}
        >
          {score}
        </SvgText>
        {/* Label */}
        {showLabel && (
          <SvgText
            x={center}
            y={center + size * 0.16}
            textAnchor="middle"
            fill={Colors.textDim}
            fontSize={size * 0.1}
            fontFamily={Fonts.mono}
          >
            {riskLevel.toUpperCase()}
          </SvgText>
        )}
      </Svg>
    </View>
  );
};

function getRiskLevel(score: number): RiskLevel {
  if (score >= 90) return RiskLevel.CRITICAL;
  if (score >= 70) return RiskLevel.HIGH;
  if (score >= 50) return RiskLevel.MEDIUM;
  if (score >= 30) return RiskLevel.LOW;
  if (score >= 10) return RiskLevel.INFO;
  return RiskLevel.SECURE;
}
