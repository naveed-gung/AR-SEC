import React from 'react';
import { View, Text, StyleSheet, Pressable, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  withDelay,
  Easing,
  interpolate,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import { Colors, Fonts, FontSizes, Spacing } from '../../constants/theme';
import { DashboardIcon, ScanIcon, NetworkIcon, ReportIcon, SettingsIcon } from '../../assets/svg/icons';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface TabBarProps {
  state: any;
  descriptors: any;
  navigation: any;
}

const TAB_CONFIG = [
  { name: 'dashboard', label: 'CMD', Icon: DashboardIcon },
  { name: 'scan', label: 'SCAN', Icon: ScanIcon },
  { name: 'networks', label: 'NET', Icon: NetworkIcon },
  { name: 'reports', label: 'RPT', Icon: ReportIcon },
  { name: 'settings', label: 'CFG', Icon: SettingsIcon },
];

export const TabBar: React.FC<TabBarProps> = ({ state, descriptors, navigation }) => {
  const insets = useSafeAreaInsets();
  const radarAnim = useSharedValue(0);

  React.useEffect(() => {
    radarAnim.value = withRepeat(
      withTiming(1, { duration: 3000, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );
  }, []);

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom || Spacing.sm }]}>
      <View style={styles.topLine} />
      <View style={styles.tabRow}>
        {state.routes.map((route: any, index: number) => {
          const isFocused = state.index === index;
          const config = TAB_CONFIG[index] || TAB_CONFIG[0];
          const Icon = config.Icon;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const isScan = config.name === 'scan';

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              style={[styles.tab, isScan && styles.scanTab]}
            >
              <View style={[styles.iconContainer, isFocused && styles.iconContainerActive]}>
                {isScan && isFocused && <RadarPulse animation={radarAnim} />}
                <Icon
                  size={isScan ? 28 : 22}
                  color={isFocused ? Colors.primary : Colors.textDim}
                />
              </View>
              <Text
                style={[
                  styles.label,
                  { color: isFocused ? Colors.primary : Colors.textDim },
                ]}
              >
                {config.label}
              </Text>
              {isFocused && <View style={styles.activeIndicator} />}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const RadarPulse: React.FC<{ animation: Animated.SharedValue<number> }> = ({ animation }) => {
  const ring1Style = useAnimatedStyle(() => ({
    opacity: interpolate(animation.value, [0, 0.5, 1], [0.6, 0.2, 0]),
    transform: [{ scale: interpolate(animation.value, [0, 1], [0.5, 2.5]) }],
  }));

  const ring2Style = useAnimatedStyle(() => {
    const delayed = (animation.value + 0.5) % 1;
    return {
      opacity: interpolate(delayed, [0, 0.5, 1], [0.6, 0.2, 0]),
      transform: [{ scale: interpolate(delayed, [0, 1], [0.5, 2.5]) }],
    };
  });

  return (
    <View style={styles.radarContainer}>
      <Animated.View style={[styles.radarRing, ring1Style]} />
      <Animated.View style={[styles.radarRing, ring2Style]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background,
    borderTopWidth: 0,
  },
  topLine: {
    height: 1,
    backgroundColor: Colors.primary,
    opacity: 0.4,
  },
  tabRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    paddingTop: Spacing.sm,
  },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingVertical: Spacing.xs,
  },
  scanTab: {
    marginTop: -12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  iconContainerActive: {
    backgroundColor: Colors.primaryMuted,
  },
  label: {
    fontFamily: Fonts.mono,
    fontSize: FontSizes.xs,
    letterSpacing: 1,
    marginTop: 2,
  },
  activeIndicator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.primary,
    marginTop: 4,
  },
  radarContainer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radarRing: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
});
