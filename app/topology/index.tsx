import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  Pressable,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  FadeInDown,
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, {
  Circle,
  Line,
  G,
  Text as SvgText,
  Rect,
} from 'react-native-svg';
import {
  Colors,
  Fonts,
  FontSizes,
  Spacing,
} from '../../src/constants/theme';
import {
  Header,
  Card,
  GlowText,
  Badge,
  ScanlineEffect,
} from '../../src/components/ui';
import {
  ChevronLeft,
  Router as RouterIcon,
  Server,
  IoT,
  Wifi,
  Bluetooth,
  Camera,
  Signal,
} from '../../src/assets/svg/icons';

const { width, height } = Dimensions.get('window');
const MAP_WIDTH = width - Spacing.md * 2;
const MAP_HEIGHT = height * 0.55;

interface TopologyNode {
  id: string;
  label: string;
  type: 'router' | 'switch' | 'ap' | 'server' | 'iot' | 'camera';
  x: number;
  y: number;
  risk: 'low' | 'medium' | 'high' | 'critical';
}

interface TopologyLink {
  from: string;
  to: string;
  strength: number; // 0-1
}

const nodes: TopologyNode[] = [
  { id: 'gw', label: 'Gateway', type: 'router', x: 0.5, y: 0.12, risk: 'medium' },
  { id: 'sw1', label: 'Core Switch', type: 'switch', x: 0.5, y: 0.3, risk: 'low' },
  { id: 'ap1', label: 'AP-Main', type: 'ap', x: 0.22, y: 0.45, risk: 'low' },
  { id: 'ap2', label: 'AP-Guest', type: 'ap', x: 0.78, y: 0.45, risk: 'high' },
  { id: 'nas', label: 'NAS', type: 'server', x: 0.15, y: 0.65, risk: 'medium' },
  { id: 'iot1', label: 'IoT Hub', type: 'iot', x: 0.5, y: 0.58, risk: 'high' },
  { id: 'cam1', label: 'IP Cam', type: 'camera', x: 0.85, y: 0.65, risk: 'critical' },
  { id: 'iot2', label: 'Sensor', type: 'iot', x: 0.35, y: 0.78, risk: 'medium' },
  { id: 'iot3', label: 'Thermostat', type: 'iot', x: 0.65, y: 0.78, risk: 'low' },
  { id: 'srv', label: 'Print Srv', type: 'server', x: 0.15, y: 0.88, risk: 'low' },
];

const links: TopologyLink[] = [
  { from: 'gw', to: 'sw1', strength: 1.0 },
  { from: 'sw1', to: 'ap1', strength: 0.9 },
  { from: 'sw1', to: 'ap2', strength: 0.7 },
  { from: 'sw1', to: 'nas', strength: 0.95 },
  { from: 'sw1', to: 'iot1', strength: 0.6 },
  { from: 'sw1', to: 'cam1', strength: 0.5 },
  { from: 'iot1', to: 'iot2', strength: 0.7 },
  { from: 'iot1', to: 'iot3', strength: 0.8 },
  { from: 'ap1', to: 'srv', strength: 0.85 },
];

const riskColors: Record<string, string> = {
  low: Colors.success,
  medium: Colors.accent,
  high: Colors.warning,
  critical: Colors.danger,
};

const typeLabels: Record<string, string> = {
  router: 'RTR',
  switch: 'SWT',
  ap: 'WAP',
  server: 'SRV',
  iot: 'IoT',
  camera: 'CAM',
};

export default function TopologyScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [revealedCount, setRevealedCount] = useState(0);

  // Progressively reveal nodes
  useEffect(() => {
    if (revealedCount < nodes.length) {
      const timer = setTimeout(() => {
        setRevealedCount(prev => prev + 1);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [revealedCount]);

  const pulseAnim = useSharedValue(0.5);

  useEffect(() => {
    pulseAnim.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.5, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
      ),
      -1,
    );
  }, []);

  const selected = nodes.find(n => n.id === selectedNode);

  const visibleNodes = nodes.slice(0, revealedCount);
  const visibleLinks = links.filter(
    l =>
      visibleNodes.some(n => n.id === l.from) &&
      visibleNodes.some(n => n.id === l.to),
  );

  const threatCount = nodes.filter(n => n.risk === 'critical' || n.risk === 'high').length;

  return (
    <View style={styles.container}>
      <ScanlineEffect />
      <Header
        title="3D TOPOLOGY"
        leftElement={
          <Pressable onPress={() => router.back()}>
            <ChevronLeft size={22} color={Colors.text} />
          </Pressable>
        }
      />

      {/* Stats bar */}
      <Animated.View entering={FadeInDown.delay(50).duration(300)} style={styles.statsBar}>
        <View style={styles.stat}>
          <Animated.Text style={styles.statValue}>{visibleNodes.length}</Animated.Text>
          <Animated.Text style={styles.statLabel}>NODES</Animated.Text>
        </View>
        <View style={styles.statSep} />
        <View style={styles.stat}>
          <Animated.Text style={styles.statValue}>{visibleLinks.length}</Animated.Text>
          <Animated.Text style={styles.statLabel}>LINKS</Animated.Text>
        </View>
        <View style={styles.statSep} />
        <View style={styles.stat}>
          <Animated.Text style={[styles.statValue, { color: Colors.danger }]}>{threatCount}</Animated.Text>
          <Animated.Text style={styles.statLabel}>AT RISK</Animated.Text>
        </View>
      </Animated.View>

      {/* Topology map (SVG 2D representation) */}
      <View style={styles.mapContainer}>
        {/* Grid background */}
        <View style={styles.gridBg}>
          {Array.from({ length: 12 }).map((_, i) => (
            <View
              key={`h${i}`}
              style={[
                styles.gridLine,
                {
                  top: (i / 12) * MAP_HEIGHT,
                  width: '100%',
                  height: StyleSheet.hairlineWidth,
                },
              ]}
            />
          ))}
          {Array.from({ length: 8 }).map((_, i) => (
            <View
              key={`v${i}`}
              style={[
                styles.gridLine,
                {
                  left: (i / 8) * MAP_WIDTH,
                  height: '100%',
                  width: StyleSheet.hairlineWidth,
                },
              ]}
            />
          ))}
        </View>

        <Svg width={MAP_WIDTH} height={MAP_HEIGHT}>
          {/* Links */}
          {visibleLinks.map((link, i) => {
            const fromNode = nodes.find(n => n.id === link.from)!;
            const toNode = nodes.find(n => n.id === link.to)!;
            const fromX = fromNode.x * MAP_WIDTH;
            const fromY = fromNode.y * MAP_HEIGHT;
            const toX = toNode.x * MAP_WIDTH;
            const toY = toNode.y * MAP_HEIGHT;
            const isHighlighted =
              selectedNode === link.from || selectedNode === link.to;
            return (
              <Line
                key={`${link.from}-${link.to}`}
                x1={fromX}
                y1={fromY}
                x2={toX}
                y2={toY}
                stroke={isHighlighted ? Colors.primary : Colors.border}
                strokeWidth={isHighlighted ? 2 : 1}
                strokeDasharray={link.strength < 0.7 ? '4,4' : undefined}
                opacity={isHighlighted ? 1 : 0.5}
              />
            );
          })}

          {/* Nodes */}
          {visibleNodes.map((node) => {
            const cx = node.x * MAP_WIDTH;
            const cy = node.y * MAP_HEIGHT;
            const isSelected = selectedNode === node.id;
            const nodeColor = riskColors[node.risk];
            return (
              <G key={node.id} onPress={() => setSelectedNode(node.id === selectedNode ? null : node.id)}>
                {/* Outer ring */}
                <Circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? 24 : 18}
                  fill={Colors.background}
                  stroke={isSelected ? Colors.primary : nodeColor}
                  strokeWidth={isSelected ? 2 : 1}
                  opacity={0.9}
                />
                {/* Risk indicator dot */}
                <Circle
                  cx={cx}
                  cy={cy}
                  r={6}
                  fill={nodeColor}
                  opacity={0.8}
                />
                {/* Type label */}
                <SvgText
                  x={cx}
                  y={cy + (isSelected ? 36 : 30)}
                  textAnchor="middle"
                  fill={isSelected ? Colors.primary : Colors.textMuted}
                  fontSize={8}
                  fontFamily={Fonts.mono}
                >
                  {node.label}
                </SvgText>
                {/* Type code */}
                <SvgText
                  x={cx}
                  y={cy - (isSelected ? 28 : 22)}
                  textAnchor="middle"
                  fill={Colors.textMuted}
                  fontSize={7}
                  fontFamily={Fonts.mono}
                  opacity={0.6}
                >
                  [{typeLabels[node.type]}]
                </SvgText>
              </G>
            );
          })}
        </Svg>
      </View>

      {/* Selected node detail */}
      {selected && (
        <Animated.View
          entering={FadeInDown.delay(50).duration(300)}
          style={[styles.detailPanel, { paddingBottom: insets.bottom + Spacing.md }]}
        >
          <View style={styles.detailRow}>
            <View style={[styles.detailDot, { backgroundColor: riskColors[selected.risk] }]} />
            <View style={styles.detailInfo}>
              <Animated.Text style={styles.detailName}>{selected.label}</Animated.Text>
              <Animated.Text style={styles.detailType}>
                TYPE: {typeLabels[selected.type]} // ID: {selected.id.toUpperCase()}
              </Animated.Text>
            </View>
            <Badge label={selected.risk.toUpperCase()} riskLevel={selected.risk} />
          </View>

          <View style={styles.detailConnections}>
            <Animated.Text style={styles.detailConnLabel}>CONNECTIONS:</Animated.Text>
            {links
              .filter(l => l.from === selected.id || l.to === selected.id)
              .map(l => {
                const otherId = l.from === selected.id ? l.to : l.from;
                const other = nodes.find(n => n.id === otherId);
                return (
                  <Pressable
                    key={otherId}
                    onPress={() => setSelectedNode(otherId)}
                    style={styles.connChip}
                  >
                    <View style={[styles.connDot, { backgroundColor: riskColors[other?.risk || 'low'] }]} />
                    <Animated.Text style={styles.connText}>
                      {other?.label}
                    </Animated.Text>
                  </Pressable>
                );
              })}
          </View>
        </Animated.View>
      )}

      {/* Legend */}
      {!selected && (
        <Animated.View
          entering={FadeInDown.delay(200).duration(300)}
          style={[styles.legend, { paddingBottom: insets.bottom + Spacing.sm }]}
        >
          {['low', 'medium', 'high', 'critical'].map(level => (
            <View key={level} style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: riskColors[level] }]} />
              <Animated.Text style={styles.legendText}>{level.toUpperCase()}</Animated.Text>
            </View>
          ))}
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  statsBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
    gap: Spacing.lg,
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: FontSizes.lg,
    fontFamily: Fonts.mono,
    color: Colors.primary,
  },
  statLabel: {
    fontSize: 8,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 1,
  },
  statSep: {
    width: 1,
    height: 24,
    backgroundColor: Colors.border,
  },
  mapContainer: {
    flex: 1,
    marginHorizontal: Spacing.md,
    marginTop: Spacing.sm,
    position: 'relative',
  },
  gridBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  gridLine: {
    position: 'absolute',
    backgroundColor: Colors.border + '20',
  },
  detailPanel: {
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  detailDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  detailInfo: {
    flex: 1,
  },
  detailName: {
    fontSize: FontSizes.md,
    fontFamily: Fonts.mono,
    color: Colors.text,
    letterSpacing: 1,
  },
  detailType: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    marginTop: 2,
  },
  detailConnections: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.sm,
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  detailConnLabel: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 1,
    marginRight: Spacing.xs,
  },
  connChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: Colors.background,
  },
  connDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  connText: {
    fontSize: FontSizes.xxs,
    fontFamily: Fonts.mono,
    color: Colors.text,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 8,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 1,
  },
});
