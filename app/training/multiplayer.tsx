import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Pressable,
  Dimensions,
  TextInput,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  FadeIn,
  FadeInDown,
  FadeInRight,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Colors,
  Fonts,
  FontSizes,
  Spacing,
} from '../../src/constants/theme';
import {
  Header,
  Card,
  Badge,
  GlowText,
  Button,
  ScanlineEffect,
} from '../../src/components/ui';
import {
  ChevronLeft,
  ShieldCheck,
  ShieldAlert,
  Warning,
  Target,
  Radar,
  Signal,
  Check,
} from '../../src/assets/svg/icons';

const { width } = Dimensions.get('window');

type GameMode = 'red_vs_blue' | 'scavenger_hunt' | 'escape_room' | 'ctf';
type LobbyState = 'menu' | 'create' | 'join' | 'lobby' | 'active' | 'results';

interface Player {
  id: string;
  name: string;
  team: 'red' | 'blue' | 'none';
  score: number;
  isReady: boolean;
}

interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  team: 'red' | 'blue' | 'none';
}

const GAME_MODES: {
  id: GameMode;
  title: string;
  description: string;
  icon: React.ReactNode;
  minPlayers: number;
  maxPlayers: number;
  duration: string;
}[] = [
  {
    id: 'red_vs_blue',
    title: 'Red Team / Blue Team',
    description: 'One team plants vulnerabilities, the other finds them. Attack vs defense in real-time.',
    icon: <ShieldAlert size={24} color={Colors.danger} />,
    minPlayers: 4,
    maxPlayers: 12,
    duration: '30 min',
  },
  {
    id: 'scavenger_hunt',
    title: 'Security Scavenger Hunt',
    description: 'Race to find security items in the AR space. First to complete the list wins.',
    icon: <Target size={24} color={Colors.primary} />,
    minPlayers: 2,
    maxPlayers: 8,
    duration: '20 min',
  },
  {
    id: 'escape_room',
    title: 'Escape Room: Security',
    description: 'Solve security puzzles to "escape" the room. Collaborative team challenge.',
    icon: <Radar size={24} color={Colors.accent} />,
    minPlayers: 2,
    maxPlayers: 6,
    duration: '25 min',
  },
  {
    id: 'ctf',
    title: 'Capture The Flag',
    description: 'Physical + digital challenges. Capture flags planted in the real environment.',
    icon: <Signal size={24} color={Colors.success} />,
    minPlayers: 4,
    maxPlayers: 16,
    duration: '45 min',
  },
];

/** Simulated players for demo */
const MOCK_PLAYERS: Player[] = [
  { id: 'p1', name: 'You', team: 'blue', score: 0, isReady: true },
  { id: 'p2', name: 'Hacker42', team: 'red', score: 0, isReady: true },
  { id: 'p3', name: 'CyberNinja', team: 'blue', score: 0, isReady: false },
  { id: 'p4', name: 'PenTestPro', team: 'red', score: 0, isReady: true },
];

export default function MultiplayerScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [lobbyState, setLobbyState] = useState<LobbyState>('menu');
  const [selectedMode, setSelectedMode] = useState<GameMode | null>(null);
  const [lobbyCode, setLobbyCode] = useState('');
  const [joinCode, setJoinCode] = useState('');
  const [players, setPlayers] = useState<Player[]>([]);
  const [chatMessages, setChatMessages] = useState<{ sender: string; text: string }[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  const pulse = useSharedValue(0.6);

  useEffect(() => {
    pulse.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1000 }),
        withTiming(0.6, { duration: 1000 }),
      ),
      -1,
    );
  }, [pulse]);

  const pulseStyle = useAnimatedStyle(() => ({
    opacity: pulse.value,
  }));

  const handleCreateLobby = (mode: GameMode) => {
    setSelectedMode(mode);
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setLobbyCode(code);
    setPlayers(MOCK_PLAYERS);
    setLobbyState('lobby');
  };

  const handleJoinLobby = () => {
    if (joinCode.length < 4) return;
    setSelectedMode('red_vs_blue');
    setLobbyCode(joinCode.toUpperCase());
    setPlayers(MOCK_PLAYERS);
    setLobbyState('lobby');
  };

  const handleStartGame = () => {
    setLobbyState('active');
    // Simulate game progress
    setTimeout(() => {
      setLeaderboard([
        { rank: 1, name: 'You', score: 450, team: 'blue' },
        { rank: 2, name: 'Hacker42', score: 380, team: 'red' },
        { rank: 3, name: 'PenTestPro', score: 320, team: 'red' },
        { rank: 4, name: 'CyberNinja', score: 280, team: 'blue' },
      ]);
      setLobbyState('results');
    }, 3000);
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    setChatMessages((prev) => [...prev, { sender: 'You', text: chatInput.trim() }]);
    setChatInput('');
  };

  const renderMenu = () => (
    <>
      <Animated.View entering={FadeInDown.delay(100).duration(400)}>
        <GlowText
          text="GAME MODES"
          style={styles.sectionLabel}
          glowColor={Colors.primary}
        />
      </Animated.View>

      {GAME_MODES.map((mode, i) => (
        <Animated.View
          key={mode.id}
          entering={FadeInDown.delay(150 + i * 80).duration(400)}
        >
          <Pressable onPress={() => handleCreateLobby(mode.id)}>
            <Card style={styles.modeCard}>
              <View style={styles.modeHeader}>
                {mode.icon}
                <View style={styles.modeInfo}>
                  <Animated.Text style={styles.modeTitle}>
                    {mode.title}
                  </Animated.Text>
                  <View style={styles.modeMeta}>
                    <Badge label={`${mode.minPlayers}-${mode.maxPlayers} players`} riskLevel="info" />
                    <Badge label={mode.duration} riskLevel="low" />
                  </View>
                </View>
              </View>
              <Animated.Text style={styles.modeDesc}>
                {mode.description}
              </Animated.Text>
            </Card>
          </Pressable>
        </Animated.View>
      ))}

      {/* Join existing lobby */}
      <Animated.View entering={FadeInDown.delay(500).duration(400)}>
        <GlowText text="JOIN LOBBY" style={styles.sectionLabel} glowColor={Colors.primary} />
        <Card style={styles.joinCard}>
          <View style={styles.joinRow}>
            <TextInput
              style={styles.codeInput}
              placeholder="LOBBY CODE"
              placeholderTextColor={Colors.textMuted}
              value={joinCode}
              onChangeText={setJoinCode}
              autoCapitalize="characters"
              maxLength={6}
            />
            <Button title="JOIN" variant="primary" onPress={handleJoinLobby} />
          </View>
        </Card>
      </Animated.View>
    </>
  );

  const renderLobby = () => {
    const mode = GAME_MODES.find((m) => m.id === selectedMode);
    return (
      <>
        <Animated.View entering={FadeIn.duration(300)}>
          <Card style={styles.lobbyHeader}>
            <Animated.Text style={styles.lobbyTitle}>
              {mode?.title}
            </Animated.Text>
            <View style={styles.codeDisplay}>
              <Animated.Text style={styles.codeLabel}>LOBBY CODE</Animated.Text>
              <Animated.Text style={[styles.codeValue, pulseStyle]}>
                {lobbyCode}
              </Animated.Text>
            </View>
          </Card>
        </Animated.View>

        {/* Players */}
        <GlowText text="PLAYERS" style={styles.sectionLabel} glowColor={Colors.primary} />
        {players.map((player, i) => (
          <Animated.View
            key={player.id}
            entering={FadeInRight.delay(i * 60).duration(300)}
          >
            <View style={styles.playerRow}>
              <View
                style={[
                  styles.teamDot,
                  {
                    backgroundColor:
                      player.team === 'red'
                        ? Colors.danger
                        : player.team === 'blue'
                          ? Colors.info
                          : Colors.textMuted,
                  },
                ]}
              />
              <Animated.Text style={styles.playerName}>{player.name}</Animated.Text>
              {player.isReady && <Check size={14} color={Colors.success} />}
              {!player.isReady && (
                <Animated.Text style={styles.waitingText}>waiting...</Animated.Text>
              )}
            </View>
          </Animated.View>
        ))}

        {/* Chat */}
        <GlowText text="TEAM CHAT" style={styles.sectionLabel} glowColor={Colors.primary} />
        <Card style={styles.chatCard}>
          <ScrollView style={styles.chatScroll}>
            {chatMessages.length === 0 && (
              <Animated.Text style={styles.chatEmpty}>No messages yet</Animated.Text>
            )}
            {chatMessages.map((msg, i) => (
              <View key={i} style={styles.chatMsg}>
                <Animated.Text style={styles.chatSender}>{msg.sender}:</Animated.Text>
                <Animated.Text style={styles.chatText}>{msg.text}</Animated.Text>
              </View>
            ))}
          </ScrollView>
          <View style={styles.chatInputRow}>
            <TextInput
              style={styles.chatInputField}
              placeholder="Type message..."
              placeholderTextColor={Colors.textMuted}
              value={chatInput}
              onChangeText={setChatInput}
              onSubmitEditing={handleSendChat}
            />
            <Pressable onPress={handleSendChat} style={styles.chatSendBtn}>
              <Animated.Text style={styles.chatSendText}>SEND</Animated.Text>
            </Pressable>
          </View>
        </Card>

        <View style={styles.lobbyActions}>
          <Button title="START GAME" variant="primary" onPress={handleStartGame} />
          <Button
            title="LEAVE"
            variant="outline"
            onPress={() => setLobbyState('menu')}
          />
        </View>
      </>
    );
  };

  const renderActive = () => (
    <Animated.View entering={FadeIn.duration(300)} style={styles.activeContainer}>
      <Animated.Text style={[styles.activeText, pulseStyle]}>
        EXERCISE IN PROGRESS
      </Animated.Text>
      <Animated.Text style={styles.activeSubtext}>
        Find vulnerabilities before the red team!
      </Animated.Text>
      <View style={styles.activeTimer}>
        <Animated.Text style={styles.timerText}>02:47</Animated.Text>
      </View>
    </Animated.View>
  );

  const renderResults = () => (
    <>
      <Animated.View entering={FadeInDown.delay(100).duration(400)}>
        <GlowText text="RESULTS" style={styles.sectionLabel} glowColor={Colors.primary} />
      </Animated.View>
      {leaderboard.map((entry, i) => (
        <Animated.View
          key={entry.name}
          entering={FadeInRight.delay(i * 100).duration(300)}
        >
          <Card style={styles.resultRow}>
            <View style={styles.resultRank}>
              <Animated.Text style={styles.rankText}>#{entry.rank}</Animated.Text>
            </View>
            <View
              style={[
                styles.teamDot,
                {
                  backgroundColor:
                    entry.team === 'red' ? Colors.danger : entry.team === 'blue' ? Colors.info : Colors.textMuted,
                },
              ]}
            />
            <Animated.Text style={styles.resultName}>{entry.name}</Animated.Text>
            <Animated.Text style={styles.resultScore}>{entry.score} pts</Animated.Text>
          </Card>
        </Animated.View>
      ))}
      <View style={{ marginTop: Spacing.lg }}>
        <Button title="BACK TO MENU" variant="primary" onPress={() => setLobbyState('menu')} />
      </View>
    </>
  );

  return (
    <View style={styles.container}>
      <ScanlineEffect />
      <Header
        title="MULTIPLAYER"
        leftElement={
          <Pressable onPress={() => {
            if (lobbyState === 'menu') router.back();
            else setLobbyState('menu');
          }}>
            <ChevronLeft size={22} color={Colors.text} />
          </Pressable>
        }
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {lobbyState === 'menu' && renderMenu()}
        {lobbyState === 'lobby' && renderLobby()}
        {lobbyState === 'active' && renderActive()}
        {lobbyState === 'results' && renderResults()}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: Spacing.md, paddingTop: Spacing.sm },
  sectionLabel: {
    fontSize: FontSizes.xs,
    fontFamily: Fonts.mono,
    color: Colors.textMuted,
    letterSpacing: 3,
    marginBottom: Spacing.sm,
    marginTop: Spacing.lg,
  },
  // Mode cards
  modeCard: { marginBottom: Spacing.sm, padding: Spacing.md },
  modeHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginBottom: 8 },
  modeInfo: { flex: 1 },
  modeTitle: { fontSize: FontSizes.md, fontFamily: Fonts.headingSemiBold, color: Colors.text },
  modeMeta: { flexDirection: 'row', gap: Spacing.xs, marginTop: 4 },
  modeDesc: { fontSize: FontSizes.xs, fontFamily: Fonts.body, color: Colors.textSecondary, lineHeight: 18 },
  // Join
  joinCard: { padding: Spacing.md },
  joinRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  codeInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
    color: Colors.text,
    fontFamily: Fonts.mono,
    fontSize: FontSizes.md,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.sm,
    letterSpacing: 4,
    textAlign: 'center',
  },
  // Lobby
  lobbyHeader: { padding: Spacing.md, alignItems: 'center' },
  lobbyTitle: { fontSize: FontSizes.lg, fontFamily: Fonts.headingSemiBold, color: Colors.text, marginBottom: 8 },
  codeDisplay: { alignItems: 'center' },
  codeLabel: { fontSize: FontSizes.xxs, fontFamily: Fonts.mono, color: Colors.textMuted, letterSpacing: 2 },
  codeValue: { fontSize: FontSizes.xxl, fontFamily: Fonts.mono, color: Colors.primary, letterSpacing: 6 },
  playerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderBottomWidth: 1,
    borderColor: Colors.border,
  },
  teamDot: { width: 10, height: 10, borderRadius: 5 },
  playerName: { flex: 1, fontSize: FontSizes.sm, fontFamily: Fonts.mono, color: Colors.text },
  waitingText: { fontSize: FontSizes.xxs, fontFamily: Fonts.mono, color: Colors.textMuted },
  lobbyActions: { marginTop: Spacing.lg, gap: Spacing.sm },
  // Chat
  chatCard: { padding: Spacing.sm, maxHeight: 200 },
  chatScroll: { maxHeight: 120, marginBottom: Spacing.xs },
  chatEmpty: { fontSize: FontSizes.xs, fontFamily: Fonts.mono, color: Colors.textMuted, textAlign: 'center', paddingVertical: Spacing.md },
  chatMsg: { flexDirection: 'row', gap: 4, marginBottom: 4 },
  chatSender: { fontSize: FontSizes.xs, fontFamily: Fonts.headingSemiBold, color: Colors.primary },
  chatText: { fontSize: FontSizes.xs, fontFamily: Fonts.body, color: Colors.text, flex: 1 },
  chatInputRow: { flexDirection: 'row', gap: Spacing.xs },
  chatInputField: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
    color: Colors.text,
    fontFamily: Fonts.mono,
    fontSize: FontSizes.xs,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 6,
  },
  chatSendBtn: {
    backgroundColor: Colors.primary + '20',
    borderWidth: 1,
    borderColor: Colors.primary,
    paddingHorizontal: Spacing.md,
    justifyContent: 'center',
  },
  chatSendText: { fontSize: FontSizes.xxs, fontFamily: Fonts.mono, color: Colors.primary, letterSpacing: 1 },
  // Active game
  activeContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 80 },
  activeText: { fontSize: FontSizes.lg, fontFamily: Fonts.mono, color: Colors.primary, letterSpacing: 3 },
  activeSubtext: { fontSize: FontSizes.sm, fontFamily: Fonts.body, color: Colors.textSecondary, marginTop: Spacing.sm },
  activeTimer: {
    marginTop: Spacing.xl,
    borderWidth: 2,
    borderColor: Colors.primary,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  timerText: { fontSize: 36, fontFamily: Fonts.mono, color: Colors.primary, letterSpacing: 4 },
  // Results
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    marginBottom: Spacing.xs,
    gap: Spacing.sm,
  },
  resultRank: {
    width: 30,
    height: 30,
    borderWidth: 1,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankText: { fontSize: FontSizes.xs, fontFamily: Fonts.mono, color: Colors.primary },
  resultName: { flex: 1, fontSize: FontSizes.sm, fontFamily: Fonts.mono, color: Colors.text },
  resultScore: { fontSize: FontSizes.sm, fontFamily: Fonts.mono, color: Colors.primary },
});
