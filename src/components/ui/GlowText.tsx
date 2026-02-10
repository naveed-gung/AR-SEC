import React, { useEffect, useState } from 'react';
import { Text, TextStyle, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { Colors, Fonts, FontSizes, Animation } from '../../constants/theme';

export interface GlowTextProps {
  text: string;
  style?: TextStyle;
  glowing?: boolean;
  typewriter?: boolean;
  typewriterDelay?: number;
  color?: string;
  fontSize?: number;
  mono?: boolean;
  glowColor?: string;
  isHeading?: boolean;
  delay?: number;
}

export const GlowText: React.FC<GlowTextProps> = ({
  text,
  style,
  glowing = false,
  typewriter = false,
  typewriterDelay = Animation.typewriterDelay,
  color,
  glowColor,
  fontSize = FontSizes.lg,
  mono = true,
  isHeading = false,
  delay = 0,
}) => {
  const effectiveColor = glowColor || color || Colors.primary;
  const effectiveFont = isHeading ? Fonts.heading : (mono ? Fonts.mono : Fonts.heading);
  const [displayedText, setDisplayedText] = useState(typewriter ? '' : text);
  const glowAnim = useSharedValue(0);

  useEffect(() => {
    if (typewriter) {
      setDisplayedText('');
      let index = 0;
      const interval = setInterval(() => {
        if (index < text.length) {
          setDisplayedText(text.slice(0, index + 1));
          index++;
        } else {
          clearInterval(interval);
        }
      }, typewriterDelay);
      return () => clearInterval(interval);
    } else {
      setDisplayedText(text);
    }
  }, [text, typewriter, typewriterDelay]);

  useEffect(() => {
    if (glowing) {
      glowAnim.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 1500 }),
          withTiming(0.3, { duration: 1500 })
        ),
        -1,
        true
      );
    }
  }, [glowing]);

  const animatedStyle = useAnimatedStyle(() => {
    if (!glowing) return {};
    return {
      opacity: interpolate(glowAnim.value, [0, 1], [0.7, 1]),
      textShadowRadius: interpolate(glowAnim.value, [0, 1], [0, 12]),
    };
  });

  return (
    <Animated.Text
      style={[
        {
          fontFamily: effectiveFont,
          fontSize,
          color: effectiveColor,
          letterSpacing: mono ? 2 : 1,
          textShadowColor: effectiveColor,
          textShadowOffset: { width: 0, height: 0 },
          textShadowRadius: glowing ? 8 : 0,
        },
        animatedStyle,
        style,
      ]}
    >
      {displayedText}
      {typewriter && displayedText.length < text.length && (
        <Text style={{ opacity: 0.6 }}>_</Text>
      )}
    </Animated.Text>
  );
};
