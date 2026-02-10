import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Pressable, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
  Easing,
  FadeIn,
  interpolate,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Colors,
  Fonts,
  FontSizes,
  Spacing,
} from '../../src/constants/theme';
import { useAppDispatch } from '../../src/store/hooks';
import { startSession, stopSession } from '../../src/store/slices/arSlice';
import { Badge, GlowText } from '../../src/components/ui';
import {
  Close,
  Network as NetworkIcon,
  Wifi,
  Router as RouterIcon,
  Server,
  IoT,
  Signal,
} from '../../src/assets/svg/icons';
import ARWatermark from '../../src/components/ar/ARWatermark';

const { width, height } = Dimensions.get('window');

interface NetworkNode {
  id: string;
  name: string;
  type: string;
  x: number;
  y: number;
  connections: string[];
  risk: 'low' | 'medium' | 'high' | 'critical';
}

const mockNodes: NetworkNode[] = [
  { id: 'router', name: 'Gateway Router', type: 'router', x: 0.5, y: 0.3, connections: ['switch', 'ap'], risk: 'low' },
  { id: 'switch', name: 'Core Switch', type: 'server', x: 0.3, y: 0.5, connections: ['nas', 'iot1'], risk: 'low' },
  { id: 'ap', name: 'Access Point', type: 'wifi', x: 0.7, y: 0.5, connections: ['iot2', 'cam'], risk: 'medium' },
  { id: 'nas', name: 'NAS Storage', type: 'server', x: 0.15, y: 0.7, connections: [], risk: 'low' },
  { id: 'iot1', name: 'IoT Hub', type: 'iot', x: 0.4, y: 0.72, connections: [], risk: 'high' },
  { id: 'iot2', name: 'Sensor Array', type: 'iot', x: 0.65, y: 0.68, connections: [], risk: 'medium' },
  { id: 'cam', name: 'IP Camera', type: 'iot', x: 0.85, y: 0.72, connections: [], risk: 'critical' },
];

export default function ARNetworkVizScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const [visibleNodes, setVisibleNodes] = useState<string[]>([]);

  const pulseAnim = useSharedValue(0);
  const hudOpacity = useSharedValue(0);

  useEffect(() => {
    dispatch(startSession('network-viz'));
    hudOpacity.value = withTiming(1, { duration: 600 });

    pulseAnim.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 2000, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );

    // Reveal nodes progressively
    mockNodes.forEach((node, i) => {
      setTimeout(() => {
        setVisibleNodes((prev) => [...prev, node.id]);
      }, 800 + i * 600);
    });

    return () => {
      dispatch(stopSession());
    };
  }, []);

  const hudStyle = useAnimatedStyle(() => ({
    opacity: hudOpacity.value,
  }));

  const riskColors: Record<string, string> = {
    low: Colors.success,
    medium: Colors.warning,
    high: Colors.accent,
    critical: Colors.danger,
  };

  const typeIcons: Record<string, React.ReactNode> = {
    router: <RouterIcon size={16} color={Colors.accent} />,
    server: <Server size={16} color={Colors.info} />,
    wifi: <Wifi size={16} color={Colors.success} />,
    iot: <IoT size={16} color={Colors.warning} />,
  };

  return (
    <View style={styles.container}>
      <ARWatermark />
      {/* Simulated AR background */}
      <View style={styles.arBackground}>
        <View style={styles.arGradient} />
      </View>

      <Animated.View style={[styles.hudOverlay, hudStyle]}>
        {/* Top bar */}
        <View style={[styles.topBar, { paddingTop: insets.top + 8 }]}>
          <Pressable onPress={() => router.back()} style={styles.closeButton}>
            <Close size={22} color={Colors.text} />
          </Pressable>
          <View style={styles.topCenter}>
            <GlowText
              text="NETWORK TOPOLOGY"
              style={styles.modeLabel}
              glowColor={Colors.primary}
            />
            <Badge label="AR VIEW" riskLevel="info" />
          </View>
          <View style={{ width: 40 }} />
        </View>

        {/* Connection lines */}
        {visibleNodes.length > 1 &&
          mockNodes
            .filter((n) => visibleNodes.includes(n.id))
            .map((node) =>
              node.connections
                .filter((cid) => visibleNodes.includes(cid))
                .map((cid) => {
                  const target = mockNodes.find((n) => n.id === cid);
                  if (!target) return null;
                  return (
                    <ConnectionLine
                      key={`${node.id}-${cid}`}
                      x1={node.x * width}
                      y1={node.y * height}
                      x2={target.x * width}
                      y2={target.y * height}
                      color={riskColors[node.risk]}
                    />
                  );
                })
            )}

        {/* Network nodes */}
        {mockNodes
          .filter((n) => visibleNodes.includes(n.id))
          .map((node) => (
            <Animated.View
              key={node.id}
              entering={FadeIn.duration(500)}
              style={[
                styles.nodeContainer,
                {
                  left: node.x * width - 45,
                  top: node.y * height - 25,
                },
              ]}
            >
              <View
                style={[
                  styles.nodeBox,
                  { borderColor: riskColors[node.risk] },
                ]}
              >
                <View style={styles.nodeIconRow}>
                  {typeIcons[node.type]}
                  <Animated.Text style={styles.nodeName} numberOfLines={1}>
                    {node.name}
                  </Animated.Text>
                </View>
                <Animated.Text
                  style={[styles.nodeRisk, { color: riskColors[node.risk] }]}
                >
                  {node.risk.toUpperCase()}
                </Animated.Text>
              </View>
              {/* Pulse dot */}
              <View
                style={[
                  styles.nodeDot,
                  { backgroundColor: riskColors[node.risk] },
                ]}
              />
            </Animated.View>
          ))}

        {/* Bottom info */}
        <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 16 }]}>
          <View style={styles.bottomRow}>
            <View style={styles.bottomStat}>
              <Animated.Text style={styles.bottomStatValue}>
                {visibleNodes.length}
              </Animated.Text>
              <Animated.Text style={styles.bottomStatLabel}>NODES</Animated.Text>
            </View>
            <View style={styles.bottomStat}>
              <Animated.Text style={[styles.bottomStatValue, { color: Colors.danger }]}>
                {mockNodes.filter((n) => visibleNodes.includes(n.id) && (n.risk === 'critical' || n.risk === 'high')).length}
              </Animated.Text>
              <Animated.Text style={styles.bottomStatLabel}>AT RISK</Animated.Text>
            </View>
            <View style={styles.bottomStat}>
              <Animated.Text style={styles.bottomStatValue}>
                {mockNodes.reduce((sum, n) => sum + (visibleNodes.includes(n.id) ? n.connections.filter((c) => visibleNodes.includes(c)).length : 0), 0)}
              </Animated.Text>
              <Animated.Text style={styles.bottomStatLabel}>LINKS</Animated.Text>
            </View>
          </View>
        </View>
      </Animated.View>
    </View>
  );
}

function ConnectionLine({
  x1,
  y1,
  x2,
  y2,
  color,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.sqrt(dx * dx + dy * dy);
  const angle = Math.atan2(dy, dx) * (180 / Math.PI);

  return (
    <Animated.View
      entering={FadeIn.delay(200).duration(600)}
      style={[
        styles.connectionLine,
        {
          left: x1,
          top: y1,
          width: length,
          transform: [{ rotate: `${angle}deg` }],
          backgroundColor: color + '40',
          shadowColor: color,
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  arBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#060d06',
  },
  arGradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.background,
    opacity: 0.9,
  },
  hudOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
    backgroundColor: Colors.background + 'CC',
    zIndex: 10,
  },
  closeButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topCenter: {
    alignItems: 'center',
    gap: 4,
  },
  modeLabel: {
    fontSize: FontSizes.sm,
    fontFamily: Fonts.mono,
    color: Colors.primary,
    letterSpacing: 3,
  },
  // Nodes
  nodeContainer: {
    position: 'absolute',
    alignItems: 'center',
    zIndex: 5,
  },
  nodeBox: {
    backgroundColor: Colors.background + 'E0',
    borderWidth: 1,
    padding: 6,
    minWidth: 90,
    alignItems: 'center',
  },
  nodeIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 2,
  },
  nodeName: {
    fontSize: 9,
    fontFamily: Fonts.mono,
    color: Colors.text,
    letterSpacing: 1,
    maxWidth: 70,
  },
  nodeRisk: {
    fontSize: 8,
    fontFamily: Fonts.mono,
    letterSpacing: 1,
  },
  nodeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 2,
  },
  // Connection lines
  connectionLine: {
    position: 'absolute',
    height: 1,
    transformOrigin: 'left center',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 3,
    zIndex: 1,
  },
  // Bottom
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    backgroundColor: Colors.background + 'CC',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  bottomStat: {
    alignItems: 'center',
  },
  bottomStatValue: {
    fontSize: FontSizes.lg,
    fontFamily: Fonts.mono,
    color: Colors.text,
  },
  bottomStatLabel: {
    fontSize: 8,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 1,
    marginTop: 2,
  },
});
