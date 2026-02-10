import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  View,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
  interpolate,
} from 'react-native-reanimated';
import { Colors, Fonts, FontSizes, Spacing, BorderRadius } from '../../constants/theme';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  glowing?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  glowing = false,
  style,
  textStyle,
}) => {
  const glowAnim = useSharedValue(0);

  React.useEffect(() => {
    if (glowing && !disabled) {
      glowAnim.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 1500 }),
          withTiming(0, { duration: 1500 })
        ),
        -1,
        true
      );
    }
  }, [glowing, disabled]);

  const animatedStyle = useAnimatedStyle(() => {
    if (!glowing) return {};
    return {
      shadowOpacity: interpolate(glowAnim.value, [0, 1], [0.2, 0.7]),
      shadowRadius: interpolate(glowAnim.value, [0, 1], [4, 16]),
    };
  });

  const variantStyles = getVariantStyles(variant);
  const sizeStyles = getSizeStyles(size);
  const isDisabled = disabled || loading;

  return (
    <AnimatedTouchable
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
      style={[
        styles.base,
        variantStyles.container,
        sizeStyles.container,
        fullWidth && styles.fullWidth,
        isDisabled && styles.disabled,
        glowing && {
          shadowColor: Colors.primary,
          shadowOffset: { width: 0, height: 0 },
          elevation: 8,
        },
        animatedStyle,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variantStyles.textColor} size="small" />
      ) : (
        <View style={styles.content}>
          {icon && iconPosition === 'left' && (
            <View style={styles.iconLeft}>{icon}</View>
          )}
          <Text
            style={[
              styles.text,
              { color: variantStyles.textColor },
              sizeStyles.text,
              textStyle,
            ]}
          >
            {title}
          </Text>
          {icon && iconPosition === 'right' && (
            <View style={styles.iconRight}>{icon}</View>
          )}
        </View>
      )}
    </AnimatedTouchable>
  );
};

function getVariantStyles(variant: ButtonVariant) {
  switch (variant) {
    case 'primary':
      return {
        container: {
          backgroundColor: Colors.primary,
          borderColor: Colors.primaryBright,
          borderWidth: 1,
        } as ViewStyle,
        textColor: Colors.background,
      };
    case 'secondary':
      return {
        container: {
          backgroundColor: Colors.surface,
          borderColor: Colors.border,
          borderWidth: 1,
        } as ViewStyle,
        textColor: Colors.text,
      };
    case 'danger':
      return {
        container: {
          backgroundColor: Colors.dangerDim,
          borderColor: Colors.danger,
          borderWidth: 1,
        } as ViewStyle,
        textColor: Colors.danger,
      };
    case 'ghost':
      return {
        container: {
          backgroundColor: 'transparent',
          borderColor: 'transparent',
          borderWidth: 1,
        } as ViewStyle,
        textColor: Colors.primary,
      };
    case 'outline':
      return {
        container: {
          backgroundColor: 'transparent',
          borderColor: Colors.primary,
          borderWidth: 1,
        } as ViewStyle,
        textColor: Colors.primary,
      };
  }
}

function getSizeStyles(size: ButtonSize) {
  switch (size) {
    case 'sm':
      return {
        container: {
          paddingHorizontal: Spacing.md,
          paddingVertical: Spacing.xs,
          borderRadius: BorderRadius.sm,
        } as ViewStyle,
        text: { fontSize: FontSizes.sm } as TextStyle,
      };
    case 'md':
      return {
        container: {
          paddingHorizontal: Spacing.lg,
          paddingVertical: Spacing.sm,
          borderRadius: BorderRadius.md,
        } as ViewStyle,
        text: { fontSize: FontSizes.md } as TextStyle,
      };
    case 'lg':
      return {
        container: {
          paddingHorizontal: Spacing.xl,
          paddingVertical: Spacing.md,
          borderRadius: BorderRadius.md,
        } as ViewStyle,
        text: { fontSize: FontSizes.lg } as TextStyle,
      };
  }
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: 0.4,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontFamily: Fonts.headingMedium,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  iconLeft: {
    marginRight: Spacing.sm,
  },
  iconRight: {
    marginLeft: Spacing.sm,
  },
});
