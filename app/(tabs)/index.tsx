import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RileyAvatar, RileyEmotion } from '../../components/RileyAvatar';
import { SpeechBubble } from '../../components/SpeechBubble';
import { getTimeBasedGreeting } from '../../constants/RileyResponses';
import { useSession } from '../../ctx/ctx';

const { height } = Dimensions.get('window');

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { mascot } = useSession();
  const [userName, setUserName] = useState('');
  const [streak, setStreak] = useState(0);
  const [greeting, setGreeting] = useState('');
  const [avatarEmotion, setAvatarEmotion] = useState<RileyEmotion>('wave');
  const [buddyText, setBuddyText] = useState("I'm here for you today! 💙");
  const [latestCheckIn, setLatestCheckIn] = useState<any>(null);

  useFocusEffect(
    useCallback(() => {
      loadUserData();
    }, [])
  );

  const loadUserData = async () => {
    try {
      const profileStr = await AsyncStorage.getItem('userProfile');
      if (profileStr) {
        const profile = JSON.parse(profileStr);
        setUserName(profile.name || 'Friend');
      }

      const historyStr = await AsyncStorage.getItem('checkInHistory');
      const history = historyStr ? JSON.parse(historyStr) : [];

      let streakCount = 0;
      let todaysEntry = null;

      if (history.length > 0) {
        const uniqueDates = new Set<string>();
        history.forEach((entry: any) => {
          uniqueDates.add(new Date(entry.date).toDateString());
        });

        const sortedDates = Array.from(uniqueDates).sort((a, b) =>
          new Date(b).getTime() - new Date(a).getTime()
        );

        const today = new Date().toDateString();
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toDateString();

        let currentDate = new Date();
        if (sortedDates[0] === today) {
          streakCount = 1;
          currentDate.setDate(currentDate.getDate() - 1);
          todaysEntry = history[0];
        } else if (sortedDates[0] === yesterdayStr) {
          streakCount = 1;
          currentDate = yesterday;
          currentDate.setDate(currentDate.getDate() - 1);
        }

        if (streakCount > 0) {
          for (let i = 1; i < sortedDates.length; i++) {
            const expectedDateStr = currentDate.toDateString();
            if (sortedDates[i] === expectedDateStr) {
              streakCount++;
              currentDate.setDate(currentDate.getDate() - 1);
            } else {
              break;
            }
          }
        }
      }
      setStreak(streakCount);
      setGreeting(getTimeBasedGreeting());

      if (todaysEntry) {
        setLatestCheckIn(todaysEntry);
        setBuddyText("Good to see you again!");
        setAvatarEmotion(todaysEntry.mood as RileyEmotion || 'happy');
      } else {
        setLatestCheckIn(null);
        if (streakCount >= 7) {
          setBuddyText(`Wow! ${streakCount} day streak! You're on fire! 🔥`);
          setAvatarEmotion('excited');
        } else if (streakCount > 0) {
          setBuddyText("You're doing great! Keep it up! 🌟");
          setAvatarEmotion('happy');
        } else {
          setBuddyText("Ready to start your journey? I'm here to help! 💙");
          setAvatarEmotion('wave');
        }
      }

    } catch (error) {
      console.error('Failed to load user data', error);
    }
  };

  const handleCheckIn = () => {
    router.push('/checkin');
  };

  const handleRileyTap = () => {
    setAvatarEmotion('happy');
    setBuddyText("You've got this! ✨");
    setTimeout(() => {
      loadUserData();
    }, 3000);
  };

  const handleMoodSelect = async (emotion: RileyEmotion) => {
    setAvatarEmotion(emotion);
    const isCasey = mascot === 'casey';

    if (emotion === 'sad') {
      setBuddyText(isCasey ? "Hey, I'm with you. Let it out." : "I'm here for you. Take your time. 💙");
    } else if (emotion === 'frustrated') {
      setBuddyText(isCasey ? "Ugh, I get it. Let's shake it off!" : "It's okay to feel stuck. Deep breath. 🍃");
    } else if (emotion === 'angry') {
      setBuddyText(isCasey ? "That sounds rough. Tell me about it?" : "It's okay to be mad. I'm here to listen. 🧡");
    } else if (emotion === 'crying') {
      setBuddyText(isCasey ? "I'm right here. 🫂" : "It's okay to cry. Let it all flow. 💧");
    } else if (emotion === 'happy') {
      setBuddyText(isCasey ? "Awesome!! Keep shining! ✨" : "Yay! Love that energy! ✨");
    }

    try {
      const checkIn = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        mood: emotion,
        note: '',
        intention: '',
        type: 'quick'
      };

      const historyStr = await AsyncStorage.getItem('checkInHistory');
      const history = historyStr ? JSON.parse(historyStr) : [];
      history.unshift(checkIn);

      await AsyncStorage.setItem('checkInHistory', JSON.stringify(history));
      setLatestCheckIn(checkIn);
    } catch (e) {
      console.error("Failed to save quick check-in", e);
    }
  };

  const handleSettingsPress = () => {
    router.push('/settings');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>Welcome,</Text>
          <Text style={styles.nameText}>{userName || 'Friend'}!</Text>
        </View>
        <TouchableOpacity onPress={handleSettingsPress} style={styles.settingsButton}>
          <Ionicons name="settings-outline" size={28} color="#1A1C24" />
        </TouchableOpacity>
      </View>
      <Text style={styles.subtitleText}>{greeting || 'Stay fresh, stay mindful.'}</Text>

      <View style={styles.mainCard}>
        <View style={styles.bubbleContainer}>
          <SpeechBubble
            text={buddyText}
            position="top"
            style={{ marginBottom: -10, zIndex: 10 }}
          />
        </View>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={handleRileyTap}
          style={styles.avatarContainer}
        >
          <RileyAvatar
            mascot={mascot}
            emotion={avatarEmotion}
            size={240}
            animate={true}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>How's your mood?</Text>
        <View style={styles.moodScaleContainer}>
          <TouchableOpacity onPress={() => handleMoodSelect('sad')} style={styles.moodButton}>
            <Text style={styles.moodEmoji}>😔</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleMoodSelect('frustrated')} style={styles.moodButton}>
            <Text style={styles.moodEmoji}>😤</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleMoodSelect('angry')} style={styles.moodButton}>
            <Text style={styles.moodEmoji}>😡</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleMoodSelect('crying')} style={styles.moodButton}>
            <Text style={styles.moodEmoji}>😭</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleMoodSelect('happy')} style={styles.moodButton}>
            <Text style={styles.moodEmoji}>😊</Text>
          </TouchableOpacity>
        </View>
      </View>

      {!latestCheckIn && (
        <TouchableOpacity
          style={styles.actionButton}
          onPress={handleCheckIn}
          activeOpacity={0.8}
        >
          <Text style={styles.actionButtonText}>Express yourself! ✨</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/chat')}
        activeOpacity={0.8}
      >
        <Ionicons name="chatbubble-ellipses" size={28} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 24,
  },
  header: {
    marginTop: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  welcomeText: {
    fontSize: 32,
    fontWeight: '800',
    color: '#111827',
    letterSpacing: -0.5,
  },
  nameText: {
    fontSize: 32,
    fontWeight: '800',
    color: '#111827',
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  settingsButton: {
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2,
  },
  subtitleText: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '500',
    marginBottom: 16,
    letterSpacing: 0.2,
  },
  mainCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 40,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    minHeight: 300,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 8,
  },
  bubbleContainer: {
    position: 'absolute',
    top: 24,
    zIndex: 10,
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  avatarContainer: {
    marginTop: 40,
    marginBottom: 10,
  },
  statsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 32,
    padding: 20,
    marginBottom: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 3,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 20,
    textAlign: 'center',
    letterSpacing: -0.3,
  },
  moodScaleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  moodButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  moodEmoji: {
    fontSize: 26,
  },
  actionButton: {
    backgroundColor: '#4A4E69',
    borderRadius: 24,
    paddingVertical: 20,
    alignItems: 'center',
    marginBottom: 100,
    shadowColor: '#4A4E69',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 6,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  fab: {
    position: 'absolute',
    bottom: 110,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#4A4E69',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4A4E69',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
    zIndex: 100,
  },
  recommendationCard: {},
  recommendationHeader: {},
  recommendationTitle: {},
  recommendationText: {},
  secondaryButton: {},
  secondaryButtonText: {}
});
