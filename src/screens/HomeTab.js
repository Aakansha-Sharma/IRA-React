import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import AvatarRenderer from '../components/Avatar/AvatarRenderer';
import { useExpressionManager } from '../components/Avatar/ExpressionManager';
import { getAppStats, getUserProfile } from '../services/DataManager';
import { getGreeting } from '../services/ResponseGenerator';
import { theme } from '../styles/theme';
import { motivationalQuotes } from '../utils/sampleData';

const HomeTab = ({ navigation }) => {
    const [userName, setUserName] = useState('there');
    const [stats, setStats] = useState({ currentStreak: 0 });
    const [quote, setQuote] = useState('');
    const [selectedMood, setSelectedMood] = useState(null);
    const { currentExpression, changeExpression } = useExpressionManager();

    useEffect(() => {
        loadUserData();
        setRandomQuote();
    }, []);

    const loadUserData = async () => {
        const profile = await getUserProfile();
        const appStats = await getAppStats();

        if (profile) {
            setUserName(profile.name);
        }
        if (appStats) {
            setStats(appStats);
        }
    };

    const setRandomQuote = () => {
        const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
        setQuote(randomQuote);
    };

    const handleMoodSelect = (mood) => {
        setSelectedMood(mood);

        // Change avatar expression based on mood
        if (mood === '😢' || mood === '😟') {
            changeExpression('concerned');
        } else if (mood === '😐') {
            changeExpression('listening');
        } else if (mood === '🙂') {
            changeExpression('happy');
        } else if (mood === '😊') {
            changeExpression('very_happy');
        }
    };

    const handleCheckIn = () => {
        navigation.navigate('CheckIn');
    };

    const greeting = getGreeting(userName);

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            {/* Avatar Section */}
            <View style={styles.avatarSection}>
                <AvatarRenderer
                    avatarId="male_1"
                    expression={currentExpression}
                    size="large"
                />
            </View>

            {/* Greeting */}
            <Text style={styles.greeting}>{greeting.text}</Text>

            {/* Mood Selector */}
            <View style={styles.moodSection}>
                <Text style={styles.moodQuestion}>How are you feeling?</Text>
                <View style={styles.moodEmojis}>
                    {['😢', '😟', '😐', '🙂', '😊'].map((emoji) => (
                        <TouchableOpacity
                            key={emoji}
                            style={[
                                styles.moodEmoji,
                                selectedMood === emoji && styles.moodEmojiSelected,
                            ]}
                            onPress={() => handleMoodSelect(emoji)}
                        >
                            <Text style={styles.moodEmojiText}>{emoji}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            {/* Check-In Button */}
            <TouchableOpacity style={styles.checkInButton} onPress={handleCheckIn}>
                <Text style={styles.checkInButtonText}>Check In for Today</Text>
            </TouchableOpacity>

            {/* Streak Counter */}
            {stats.currentStreak > 0 && (
                <View style={styles.streakContainer}>
                    <Text style={styles.streakText}>
                        🔥 {stats.currentStreak} Day Streak!
                    </Text>
                </View>
            )}

            {/* Motivational Quote */}
            <View style={styles.quoteContainer}>
                <Text style={styles.quoteIcon}>💭</Text>
                <Text style={styles.quoteText}>"{quote}"</Text>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    contentContainer: {
        padding: theme.spacing.lg,
        alignItems: 'center',
    },
    avatarSection: {
        marginTop: theme.spacing.xl,
        marginBottom: theme.spacing.lg,
    },
    greeting: {
        fontSize: theme.typography.headerSize,
        fontWeight: 'bold',
        color: theme.colors.textPrimary,
        marginBottom: theme.spacing.xl,
    },
    moodSection: {
        width: '100%',
        marginBottom: theme.spacing.xl,
    },
    moodQuestion: {
        fontSize: theme.typography.bodySize,
        color: theme.colors.textPrimary,
        textAlign: 'center',
        marginBottom: theme.spacing.md,
    },
    moodEmojis: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
    },
    moodEmoji: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: theme.colors.cardBackground,
        justifyContent: 'center',
        alignItems: 'center',
        ...theme.shadows.card,
    },
    moodEmojiSelected: {
        backgroundColor: theme.colors.primary,
        transform: [{ scale: 1.1 }],
    },
    moodEmojiText: {
        fontSize: 28,
    },
    checkInButton: {
        width: '100%',
        backgroundColor: theme.colors.primary,
        borderRadius: theme.borderRadius.button,
        padding: theme.spacing.md,
        alignItems: 'center',
        marginBottom: theme.spacing.lg,
    },
    checkInButtonText: {
        fontSize: theme.typography.buttonSize,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    streakContainer: {
        backgroundColor: theme.colors.cardBackground,
        borderRadius: theme.borderRadius.card,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.lg,
        ...theme.shadows.card,
    },
    streakText: {
        fontSize: theme.typography.bodySize,
        fontWeight: '600',
        color: theme.colors.primary,
        textAlign: 'center',
    },
    quoteContainer: {
        backgroundColor: theme.colors.cardBackground,
        borderRadius: theme.borderRadius.card,
        padding: theme.spacing.lg,
        width: '100%',
        ...theme.shadows.card,
        flexDirection: 'row',
        alignItems: 'center',
    },
    quoteIcon: {
        fontSize: 24,
        marginRight: theme.spacing.sm,
    },
    quoteText: {
        fontSize: theme.typography.bodySize,
        color: theme.colors.textSecondary,
        fontStyle: 'italic',
        flex: 1,
    },
});

export default HomeTab;
