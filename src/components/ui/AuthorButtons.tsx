import React from 'react';
import { View, Text, StyleSheet, Pressable, Linking } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  interpolate,
} from 'react-native-reanimated';
import { Colors, Fonts, FontSizes, Spacing, BorderRadius } from '../../constants/theme';
import { GithubIcon, PortfolioIcon } from '../../assets/svg/icons';
import { Config } from '../../constants/config';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface AuthorButtonsProps {
  compact?: boolean;
}

export const AuthorButtons: React.FC<AuthorButtonsProps> = ({ compact = false }) => {
  return (
    <View style={[styles.container, compact && styles.containerCompact]}>
      <AuthorButton
        icon={<GithubIcon size={compact ? 16 : 20} color={Colors.text} />}
        label={Config.AUTHOR_NAME}
        sublabel="GITHUB"
        url={Config.AUTHOR_GITHUB}
        compact={compact}
      />
      <View style={{ width: compact ? Spacing.sm : Spacing.md }} />
      <AuthorButton
        icon={<PortfolioIcon size={compact ? 16 : 20} color={Colors.text} />}
        label="naveed-gung.dev"
        sublabel="PORTFOLIO"
        url={Config.AUTHOR_PORTFOLIO}
        compact={compact}
      />
    </View>
  );
};

interface AuthorButtonProps {
  icon: React.ReactNode;
  label: string;
  sublabel: string;
  url: string;
  compact?: boolean;
}

const AuthorButton: React.FC<AuthorButtonProps> = ({
  icon,
  label,
  sublabel,
  url,
  compact = false,
}) => {
  const glowAnim = useSharedValue(0);
  const scaleAnim = useSharedValue(1);

  const handlePress = () => {
    // Trigger glow animation
    glowAnim.value = withSequence(
      withTiming(1, { duration: 150 }),
      withTiming(0, { duration: 400 })
    );
    scaleAnim.value = withSequence(
      withTiming(0.95, { duration: 100 }),
      withTiming(1, { duration: 200 })
    );
    Linking.openURL(url);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scaleAnim.value }],
    shadowOpacity: interpolate(glowAnim.value, [0, 1], [0, 0.6]),
    shadowRadius: interpolate(glowAnim.value, [0, 1], [0, 16]),
    borderColor: `rgba(212, 164, 38, ${interpolate(glowAnim.value, [0, 1], [0.2, 0.8])})`,
  }));

  return (
    <AnimatedPressable
      onPress={handlePress}
      style={[
        styles.button,
        compact && styles.buttonCompact,
        {
          shadowColor: Colors.primary,
          shadowOffset: { width: 0, height: 0 },
        },
        animatedStyle,
      ]}
    >
      <View style={styles.iconWrapper}>{icon}</View>
      <View style={styles.textWrapper}>
        {!compact && (
          <Text style={styles.sublabel}>{sublabel}</Text>
        )}
        <Text style={[styles.label, compact && styles.labelCompact]} numberOfLines={1}>
          {label}
        </Text>
      </View>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerCompact: {
    justifyContent: 'flex-start',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.borderAmber,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    flex: 1,
    maxWidth: 200,
  },
  buttonCompact: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    maxWidth: 170,
  },
  iconWrapper: {
    marginRight: Spacing.sm,
  },
  textWrapper: {
    flex: 1,
  },
  sublabel: {
    fontFamily: Fonts.mono,
    fontSize: FontSizes.xs - 2,
    color: Colors.textDim,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 1,
  },
  label: {
    fontFamily: Fonts.mono,
    fontSize: FontSizes.sm,
    color: Colors.text,
    letterSpacing: 0.5,
  },
  labelCompact: {
    fontSize: FontSizes.xs,
  },
});
