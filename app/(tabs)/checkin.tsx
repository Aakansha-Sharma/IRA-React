import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Dimensions,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import {
    useSharedValue,
    withSequence,
    withSpring
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RileyAvatar, RileyEmotion } from '../../components/RileyAvatar';
import { RILEY_RESPONSES } from '../../constants/RileyResponses';

const { width } = Dimensions.get('window');

const MOOD_OPTIONS = [
    { id: 'happy', label: 'Happy', emoji: '😊', color: '#FFD54F', textColor: '#1A1C24', assetEmotion: 'happy' },
    { id: 'calm', label: 'Calm', emoji: '😌', color: '#81C784', textColor: '#1A1C24', assetEmotion: 'calm' },
    { id: 'sad', label: 'Sad', emoji: '😢', color: '#90CAF9', textColor: '#1A1C24', assetEmotion: 'sad' },
    { id: 'angry', label: 'Angry', emoji: '😠', color: '#EF9A9A', textColor: '#1A1C24', assetEmotion: 'angry' },
];

export default function CheckInScreen() {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const [selectedMood, setSelectedMood] = useState<string | null>(null);
    const [note, setNote] = useState(''); // Journal
    const [intention, setIntention] = useState(''); // New Intention field
    const [isSaving, setIsSaving] = useState(false);
    const [todaysCheckIn, setTodaysCheckIn] = useState<any>(null);

    // Animations
    const avatarScale = useSharedValue(1);

    useFocusEffect(
        React.useCallback(() => {
            checkHistory();
        }, [])
    );

    const checkHistory = async () => {
        try {
            const historyStr = await AsyncStorage.getItem('checkInHistory');
            const history = historyStr ? JSON.parse(historyStr) : [];
            if (history.length > 0) {
                const lastEntry = history[0];
                const lastDate = new Date(lastEntry.date).toDateString();
                const today = new Date().toDateString();
                if (history.length > 0) {
                    const lastEntry = history[0];
                    const lastDate = new Date(lastEntry.date).toDateString();
                    const today = new Date().toDateString();
                    if (lastDate === today) {
                        // We know there's a check-in today, but we DON'T hide the form.
                        // We just log it or maybe use it to show a "Previous: Happy" indicator if we wanted.
                        // For now, we leave todaysCheckIn null so the form stays open.
                        // setTodaysCheckIn(lastEntry); REMOVED to allow multiple check-ins
                    }
                }
            }
        } catch (e) {
            console.error(e);
        }
    };

    const handleMoodSelect = (moodId: string) => {
        setSelectedMood(moodId);
        avatarScale.value = withSequence(
            withSpring(1.1),
            withSpring(1)
        );
    };

    const handleSave = async () => {
        if (!selectedMood) {
            Alert.alert('Mood Check', 'Please select how you are feeling first!');
            return;
        }

        setIsSaving(true);
        try {
            const checkIn = {
                id: Date.now().toString(),
                date: new Date().toISOString(),
                mood: selectedMood,
                note: note.trim(),
                intention: intention.trim(),
            };

            // Get existing history
            const historyStr = await AsyncStorage.getItem('checkInHistory');
            const history = historyStr ? JSON.parse(historyStr) : [];
            history.unshift(checkIn);

            await AsyncStorage.setItem('checkInHistory', JSON.stringify(history));
            await AsyncStorage.setItem('lastCheckInDate', new Date().toISOString());

            // Show recommendation immediately after save
            setTodaysCheckIn(checkIn);

            // Optional: reset form fields
            setNote('');
            setIntention('');

        } catch (error) {
            Alert.alert('Error', 'Failed to save check-in');
        } finally {
            setIsSaving(false);
        }
    };

    // Helper to get asset emotion from mood ID
    const getAssetEmotion = (moodId: string | null) => {
        const option = MOOD_OPTIONS.find(m => m.id === moodId);
        return option ? option.assetEmotion : 'neutral';
    };

    // Helper to get recommendation
    const getRecommendation = () => {
        if (!todaysCheckIn) return null;
        // @ts-ignore
        return RILEY_RESPONSES.recommendations[todaysCheckIn.mood];
    };

    const recommendation = getRecommendation();

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <View style={[styles.container, { paddingTop: insets.top }]}>
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={styles.title}>Express Yourself</Text>
                        <Text style={styles.subtitle}>Check in with your mind & body</Text>
                    </View>

                    {/* Integrated Avatar */}
                    <View style={styles.avatarSection}>
                        <RileyAvatar
                            emotion={getAssetEmotion(selectedMood || (todaysCheckIn ? todaysCheckIn.mood : null)) as RileyEmotion}
                            size={160}
                            animate={true}
                        />
                    </View>

                    {!todaysCheckIn ? (
                        <>
                            {/* Mood Grid */}
                            <Text style={styles.sectionTitle}>How are you feeling?</Text>
                            <View style={styles.moodGrid}>
                                {MOOD_OPTIONS.map((mood) => {
                                    const isSelected = selectedMood === mood.id;
                                    return (
                                        <TouchableOpacity
                                            key={mood.id}
                                            style={[
                                                styles.moodCard,
                                                isSelected && styles.moodCardSelected,
                                                { backgroundColor: isSelected ? mood.color : '#FFFFFF' }
                                            ]}
                                            onPress={() => handleMoodSelect(mood.id)}
                                            activeOpacity={0.8}
                                        >
                                            <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                                            <Text style={[
                                                styles.moodLabel,
                                                { color: isSelected ? mood.textColor : '#1A1C24' }
                                            ]}>
                                                {mood.label}
                                            </Text>
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>

                            {/* Intention Setting */}
                            <View style={styles.cardContainer}>
                                <Text style={styles.cardTitle}>Set an Intention</Text>
                                <TextInput
                                    style={styles.textInput}
                                    placeholder="What is your focus for today? (Optional)"
                                    placeholderTextColor="#9E9E9E"
                                    value={intention}
                                    onChangeText={setIntention}
                                    maxLength={80}
                                />
                            </View>

                            {/* Journaling */}
                            <View style={styles.cardContainer}>
                                <Text style={styles.cardTitle}>Journal (Optional)</Text>
                                <TextInput
                                    style={[styles.textInput, styles.textArea]}
                                    placeholder="What's on your mind?"
                                    placeholderTextColor="#9E9E9E"
                                    multiline
                                    textAlignVertical="top"
                                    value={note}
                                    onChangeText={setNote}
                                />
                            </View>

                            <View style={{ height: 100 }} />
                        </>
                    ) : (
                        recUI()
                    )}

                </ScrollView>

                {/* Save Button (Only show if not checked in) */}
                {!todaysCheckIn && (
                    <View style={[styles.footer, { paddingBottom: insets.bottom + 10 }]}>
                        <TouchableOpacity
                            style={[styles.saveButton, { opacity: selectedMood ? 1 : 0.6 }]}
                            onPress={handleSave}
                            disabled={!selectedMood || isSaving}
                        >
                            {isSaving ? (
                                <ActivityIndicator color="#FFF" />
                            ) : (
                                <Text style={styles.saveButtonText}>Save Reflection</Text>
                            )}
                        </TouchableOpacity>
                    </View>
                )}

            </View>
        </KeyboardAvoidingView>
    );

    function recUI() {
        if (!recommendation) return null;
        return (
            <View style={styles.cardContainer}>
                <View style={styles.recommendationHeader}>
                    <Ionicons name={recommendation.icon || "sparkles"} size={28} color="#4A4E69" />
                    <Text style={styles.cardTitle}>Suggested for You</Text>
                </View>
                <Text style={styles.recommendationText}>{recommendation.text}</Text>

                <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => {
                        if (recommendation.route) router.push(recommendation.route);
                    }}
                >
                    <Text style={styles.actionButtonText}>{recommendation.action}</Text>
                    {recommendation.route && <Ionicons name="arrow-forward" size={18} color="#FFF" style={{ marginLeft: 8 }} />}
                </TouchableOpacity>

                <TouchableOpacity
                    style={{ marginTop: 20, alignSelf: 'center' }}
                    onPress={() => setTodaysCheckIn(null)} // Allow re-check-in if desired, or just view
                >
                    <Text style={{ color: '#7B8194' }}>Check in again?</Text>
                </TouchableOpacity>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA', // Match Home Dashboard
    },
    scrollContent: {
        padding: 24,
    },
    header: {
        marginBottom: 20,
        alignItems: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: '#1A1C24', // Match Home
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#7B8194', // Match Home subtitle
        fontWeight: '500',
    },
    avatarSection: {
        alignItems: 'center',
        marginBottom: 30,
        height: 180,
        justifyContent: 'center',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1A1C24',
        marginBottom: 16,
        marginLeft: 4,
        textAlign: 'center', // Center align like Home stats title
    },
    moodGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 32,
        gap: 16,
    },
    moodCard: {
        width: '47%',
        aspectRatio: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 32, // Match Home Card Radius
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 15,
        elevation: 4,
    },
    moodCardSelected: {
        transform: [{ scale: 1.05 }],
        borderColor: '#1A1C24',
        borderWidth: 2,
    },
    moodEmoji: {
        fontSize: 32,
        marginBottom: 8,
    },
    moodLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1C24',
    },
    cardContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 32, // Match Home Card Radius
        padding: 24,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05, // Match Home Shadow
        shadowRadius: 15,
        elevation: 4,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1A1C24',
        marginBottom: 16,
    },
    textInput: {
        fontSize: 16,
        color: '#1A1C24',
        borderBottomWidth: 1,
        borderBottomColor: '#F0F2F5',
        paddingVertical: 8,
    },
    textArea: {
        minHeight: 80,
        borderBottomWidth: 0,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: 24,
        paddingTop: 20,
        backgroundColor: 'transparent',
        alignItems: 'center',
    },
    saveButton: {
        backgroundColor: '#1E2C3A', // Match Home Action Button (Dark Navy)
        borderRadius: 20,
        width: '100%',
        paddingVertical: 18,
        alignItems: 'center',
        shadowColor: '#1E2C3A',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    saveButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '700',
    },
    // Styles for Recommendation Card
    recommendationHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        gap: 12,
    },
    recommendationText: {
        fontSize: 18,
        color: '#1A1C24',
        lineHeight: 26,
        marginBottom: 24,
    },
    actionButton: {
        backgroundColor: '#4A4E69', // Deep Lavender
        borderRadius: 20,
        paddingVertical: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#4A4E69',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 6,
    },
    actionButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '700',
    },
});
