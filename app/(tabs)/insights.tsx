import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Dimensions, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getDailyQuote, MoodType } from '../../src/services/QuotesService';

const { width } = Dimensions.get('window');

type CheckIn = {
    id: string;
    date: string;
    mood: MoodType;
    note?: string;
};

type JournalEntry = {
    id: string;
    date: string;
    text: string;
    mood: MoodType;
    timestamp: number;
};

export default function InsightsScreen() {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const [checkIns, setCheckIns] = useState<CheckIn[]>([]);
    const [viewMode, setViewMode] = useState<'week' | 'month'>('week');
    const [journalModalVisible, setJournalModalVisible] = useState(false);
    const [journalText, setJournalText] = useState('');
    const [journalMood, setJournalMood] = useState<MoodType>('happy');
    const [dailyQuote, setDailyQuote] = useState<any>(null);

    useEffect(() => {
        loadInsights();
    }, [viewMode]);

    const loadInsights = async () => {
        try {
            const historyStr = await AsyncStorage.getItem('checkInHistory');
            let history: CheckIn[] = historyStr ? JSON.parse(historyStr) : [];

            // Generate sample data for testing if no history exists
            if (history.length === 0) {
                const moods: MoodType[] = ['sad', 'frustrated', 'angry', 'crying', 'happy'];
                const sampleData: CheckIn[] = [];
                const today = new Date();

                for (let i = 6; i >= 0; i--) {
                    const date = new Date(today);
                    date.setDate(date.getDate() - i);
                    sampleData.push({
                        id: `sample-${i}`,
                        date: date.toISOString(),
                        mood: moods[Math.floor(Math.random() * moods.length)],
                    });
                }

                history = sampleData;
                await AsyncStorage.setItem('checkInHistory', JSON.stringify(history));
            }

            const daysToShow = viewMode === 'week' ? 7 : 30;
            const recentCheckIns = history.slice(-daysToShow);
            setCheckIns(recentCheckIns);

            // Get daily quote based on most recent mood
            const recentMood = history.length > 0 ? history[history.length - 1].mood : undefined;
            const quote = getDailyQuote(recentMood);
            setDailyQuote(quote);
        } catch (error) {
            console.error('Failed to load insights', error);
        }
    };

    const getMoodColor = (mood: MoodType) => {
        switch (mood) {
            case 'sad': return '#6B9BD1';
            case 'frustrated': return '#F59E0B';
            case 'angry': return '#EF4444';
            case 'crying': return '#A78BFA';
            case 'happy': return '#10B981';
            default: return '#9CA3AF';
        }
    };

    const getMoodEmoji = (mood: MoodType) => {
        switch (mood) {
            case 'sad': return '😔';
            case 'frustrated': return '😤';
            case 'angry': return '😡';
            case 'crying': return '😭';
            case 'happy': return '😊';
            default: return '😐';
        }
    };

    const getStats = () => {
        const totalCheckIns = checkIns.length;
        const moodCounts: Record<MoodType, number> = {
            sad: 0,
            frustrated: 0,
            angry: 0,
            crying: 0,
            happy: 0,
        };

        checkIns.forEach(checkIn => {
            if (checkIn.mood in moodCounts) {
                moodCounts[checkIn.mood]++;
            }
        });

        const mostCommonMood = Object.entries(moodCounts).reduce((a, b) =>
            moodCounts[a[0] as MoodType] > moodCounts[b[0] as MoodType] ? a : b
        )[0] as MoodType;

        return {
            totalCheckIns,
            mostCommonMood,
            moodCounts,
        };
    };

    const handleSaveJournal = async () => {
        if (!journalText.trim()) return;

        const entry: JournalEntry = {
            id: Date.now().toString(),
            date: new Date().toISOString(),
            text: journalText.trim(),
            mood: journalMood,
            timestamp: Date.now(),
        };

        try {
            const journalStr = await AsyncStorage.getItem('journalEntries');
            const journal: JournalEntry[] = journalStr ? JSON.parse(journalStr) : [];
            journal.unshift(entry);
            await AsyncStorage.setItem('journalEntries', JSON.stringify(journal));

            setJournalText('');
            setJournalModalVisible(false);
        } catch (error) {
            console.error('Failed to save journal entry', error);
        }
    };

    const stats = getStats();

    if (checkIns.length === 0) {
        return (
            <View style={[styles.emptyContainer, { paddingTop: insets.top }]}>
                <Text style={styles.emptyEmoji}>📊</Text>
                <Text style={styles.emptyTitle}>No Insights Yet</Text>
                <Text style={styles.emptyText}>
                    Check in for a few days to see patterns and insights about your wellbeing.
                </Text>
            </View>
        );
    }

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Insights</Text>
                    <View style={styles.viewToggle}>
                        <TouchableOpacity
                            style={[styles.toggleButton, viewMode === 'week' && styles.toggleButtonActive]}
                            onPress={() => setViewMode('week')}
                        >
                            <Text style={[styles.toggleText, viewMode === 'week' && styles.toggleTextActive]}>Week</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.toggleButton, viewMode === 'month' && styles.toggleButtonActive]}
                            onPress={() => setViewMode('month')}
                        >
                            <Text style={[styles.toggleText, viewMode === 'month' && styles.toggleTextActive]}>Month</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Daily Quote */}
                {dailyQuote && (
                    <View style={styles.quoteCard}>
                        <Ionicons name="sparkles" size={24} color="#4A4E69" style={styles.quoteIcon} />
                        <Text style={styles.quoteText}>"{dailyQuote.text}"</Text>
                        <Text style={styles.quoteAuthor}>— {dailyQuote.author}</Text>
                    </View>
                )}

                {/* Behavior Stats */}
                <View style={styles.statsGrid}>
                    <View style={styles.statCard}>
                        <Text style={styles.statNumber}>{stats.totalCheckIns}</Text>
                        <Text style={styles.statLabel}>Check-ins</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Text style={styles.statEmoji}>{getMoodEmoji(stats.mostCommonMood)}</Text>
                        <Text style={styles.statLabel}>Most Common</Text>
                    </View>
                </View>

                {/* Mood Graph */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Mood Over Time</Text>
                    <View style={styles.chartContainer}>
                        <View style={styles.chartBars}>
                            {checkIns.slice(0, viewMode === 'week' ? 7 : 14).map((checkIn, index) => (
                                <View key={index} style={styles.barContainer}>
                                    <View
                                        style={[
                                            styles.bar,
                                            {
                                                height: 80,
                                                backgroundColor: getMoodColor(checkIn.mood)
                                            }
                                        ]}
                                    />
                                    <Text style={styles.barEmoji}>{getMoodEmoji(checkIn.mood)}</Text>
                                    <Text style={styles.barLabel}>
                                        {viewMode === 'week'
                                            ? new Date(checkIn.date).toLocaleDateString('en-US', { weekday: 'short' })
                                            : new Date(checkIn.date).getDate()
                                        }
                                    </Text>
                                </View>
                            ))}
                        </View>
                    </View>
                </View>

                {/* Quick Actions */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Wellness Tools</Text>
                    <View style={styles.actionsGrid}>
                        <TouchableOpacity
                            style={styles.actionCard}
                            onPress={() => router.push('/breathing-exercise' as any)}
                        >
                            <Ionicons name="leaf" size={32} color="#10B981" />
                            <Text style={styles.actionTitle}>Breathe</Text>
                            <Text style={styles.actionSubtitle}>Guided exercise</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.actionCard}
                            onPress={() => setJournalModalVisible(true)}
                        >
                            <Ionicons name="create" size={32} color="#6B9BD1" />
                            <Text style={styles.actionTitle}>Journal</Text>
                            <Text style={styles.actionSubtitle}>Express yourself</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>

            {/* Journal Modal */}
            <Modal
                visible={journalModalVisible}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setJournalModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Journal Entry</Text>
                            <TouchableOpacity onPress={() => setJournalModalVisible(false)}>
                                <Ionicons name="close" size={28} color="#111827" />
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.modalLabel}>How are you feeling?</Text>
                        <View style={styles.moodSelector}>
                            {(['sad', 'frustrated', 'angry', 'crying', 'happy'] as MoodType[]).map((mood) => (
                                <TouchableOpacity
                                    key={mood}
                                    style={[
                                        styles.moodButton,
                                        journalMood === mood && { backgroundColor: getMoodColor(mood) }
                                    ]}
                                    onPress={() => setJournalMood(mood)}
                                >
                                    <Text style={styles.moodButtonEmoji}>{getMoodEmoji(mood)}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        <Text style={styles.modalLabel}>What's on your mind?</Text>
                        <TextInput
                            style={styles.journalInput}
                            placeholder="Write your thoughts..."
                            value={journalText}
                            onChangeText={setJournalText}
                            multiline
                            numberOfLines={6}
                            textAlignVertical="top"
                        />

                        <TouchableOpacity
                            style={[styles.saveButton, !journalText.trim() && styles.saveButtonDisabled]}
                            onPress={handleSaveJournal}
                            disabled={!journalText.trim()}
                        >
                            <Text style={styles.saveButtonText}>Save Entry</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
    },
    scrollView: {
        flex: 1,
    },
    contentContainer: {
        padding: 20,
        paddingBottom: 120,
    },
    emptyContainer: {
        flex: 1,
        backgroundColor: '#F9FAFB',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
    },
    emptyEmoji: {
        fontSize: 80,
        marginBottom: 24,
    },
    emptyTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 16,
    },
    emptyText: {
        fontSize: 16,
        color: '#6B7280',
        textAlign: 'center',
        lineHeight: 24,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: '#111827',
        letterSpacing: -0.5,
    },
    viewToggle: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 4,
    },
    toggleButton: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
    },
    toggleButtonActive: {
        backgroundColor: '#4A4E69',
    },
    toggleText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#6B7280',
    },
    toggleTextActive: {
        color: '#FFFFFF',
    },
    quoteCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    quoteIcon: {
        marginBottom: 12,
    },
    quoteText: {
        fontSize: 16,
        lineHeight: 24,
        color: '#1F2937',
        fontStyle: 'italic',
        marginBottom: 8,
    },
    quoteAuthor: {
        fontSize: 14,
        color: '#6B7280',
        textAlign: 'right',
    },
    statsGrid: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 24,
    },
    statCard: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    statNumber: {
        fontSize: 32,
        fontWeight: '700',
        color: '#4A4E69',
        marginBottom: 4,
    },
    statEmoji: {
        fontSize: 32,
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 13,
        color: '#6B7280',
        fontWeight: '500',
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 16,
        letterSpacing: -0.3,
    },
    chartContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    chartBars: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'flex-end',
        height: 120,
    },
    barContainer: {
        alignItems: 'center',
        flex: 1,
    },
    bar: {
        width: 24,
        borderRadius: 12,
        marginBottom: 8,
    },
    barEmoji: {
        fontSize: 14,
        marginBottom: 4,
    },
    barLabel: {
        fontSize: 11,
        color: '#9CA3AF',
        fontWeight: '500',
    },
    actionsGrid: {
        flexDirection: 'row',
        gap: 12,
    },
    actionCard: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    actionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
        marginTop: 12,
        marginBottom: 4,
    },
    actionSubtitle: {
        fontSize: 13,
        color: '#6B7280',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        minHeight: 400,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#111827',
    },
    modalLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
        marginBottom: 12,
    },
    moodSelector: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    moodButton: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#F3F4F6',
        alignItems: 'center',
        justifyContent: 'center',
    },
    moodButtonEmoji: {
        fontSize: 28,
    },
    journalInput: {
        backgroundColor: '#F9FAFB',
        borderRadius: 16,
        padding: 16,
        fontSize: 15,
        color: '#111827',
        marginBottom: 20,
        minHeight: 120,
    },
    saveButton: {
        backgroundColor: '#4A4E69',
        borderRadius: 16,
        paddingVertical: 16,
        alignItems: 'center',
    },
    saveButtonDisabled: {
        backgroundColor: '#D1D5DB',
    },
    saveButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFFFFF',
    },
});
