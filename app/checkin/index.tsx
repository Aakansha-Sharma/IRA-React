import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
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
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSequence,
    withSpring,
    withTiming
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RileyAvatar, RileyEmotion } from '../../components/RileyAvatar';

const { width } = Dimensions.get('window');

const MOOD_OPTIONS = [
    { id: 'happy', label: 'Happy', color: '#FFD54F', textColor: '#5D4037', assetEmotion: 'happy' },
    { id: 'neutral', label: 'Neutral', color: '#E0E0E0', textColor: '#424242', assetEmotion: 'neutral' },
    { id: 'sad', label: 'Sad', color: '#90CAF9', textColor: '#0D47A1', assetEmotion: 'sad' },
    { id: 'excited', label: 'Excited', color: '#FFAB91', textColor: '#BF360C', assetEmotion: 'surprised' },
];

export default function CheckInScreen() {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const [selectedMood, setSelectedMood] = useState<string | null>(null);
    const [note, setNote] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [alreadyCheckedIn, setAlreadyCheckedIn] = useState(false);
    const [existingCheckInData, setExistingCheckInData] = useState<any>(null);

    // Animations
    const bgOpacity = useSharedValue(0);
    const avatarScale = useSharedValue(1);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            // Check logic: "Disable it for the day if user has already chkd in"
            const lastDateStr = await AsyncStorage.getItem('lastCheckInDate');
            if (lastDateStr) {
                const lastDate = new Date(lastDateStr);
                const isToday = new Date().toDateString() === lastDate.toDateString();

                if (isToday) {
                    setAlreadyCheckedIn(true);

                    // Retrieve the actual data to display
                    const historyStr = await AsyncStorage.getItem('checkInHistory');
                    const history = historyStr ? JSON.parse(historyStr) : [];
                    if (history.length > 0 && new Date(history[0].date).toDateString() === new Date().toDateString()) {
                        const todaysEntry = history[0];
                        setExistingCheckInData(todaysEntry);
                        setSelectedMood(todaysEntry.mood);
                        setNote(todaysEntry.note);

                        // Set background immediately for read-only view
                        bgOpacity.value = 1;
                    }
                }
            }

        } catch (e) {
            console.error(e);
        }
    };

    const handleMoodSelect = (moodId: string) => {
        if (alreadyCheckedIn) return; // Disable interaction if checked in

        setSelectedMood(moodId);
        bgOpacity.value = withTiming(1, { duration: 500 });
        avatarScale.value = withSequence(
            withSpring(1.1),
            withSpring(1)
        );
    };

    const handleSave = async () => {
        if (!selectedMood) {
            Alert.alert('Please select a mood', 'How are you feeling right now?');
            return;
        }

        setIsSaving(true);
        try {
            const checkIn = {
                id: Date.now().toString(),
                date: new Date().toISOString(),
                mood: selectedMood,
                note: note.trim(),
            };

            // Get existing history
            const historyStr = await AsyncStorage.getItem('checkInHistory');
            const history = historyStr ? JSON.parse(historyStr) : [];

            // Add new check-in
            history.unshift(checkIn);

            // Save back
            await AsyncStorage.setItem('checkInHistory', JSON.stringify(history));

            // Also update 'lastCheckIn' for streaks logic
            await AsyncStorage.setItem('lastCheckInDate', new Date().toISOString());

            // Update local state to reflect "Checked In" mode immediately
            setAlreadyCheckedIn(true);
            setExistingCheckInData(checkIn);

            Alert.alert('Check-in Saved', 'Thanks for sharing! See you tomorrow.');

            // Optional: Auto-close or stay to show summary? 
            // User requirement: "display that data" -> implies staying on screen or showing it next time.
            // I'll stay on screen to show the "Already checked in" state.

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

    const currentMoodColor = selectedMood
        ? MOOD_OPTIONS.find(m => m.id === selectedMood)?.color
        : '#F8F8F6';

    const bgStyle = useAnimatedStyle(() => ({
        backgroundColor: currentMoodColor,
    }));

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <Animated.View style={[styles.container, bgStyle, { paddingTop: insets.top }]}>
                <ScrollView contentContainerStyle={styles.scrollContent}>

                    {/* Header */}
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
                            <Ionicons name="close" size={28} color="#2D3142" />
                        </TouchableOpacity>
                        <Text style={styles.title}>
                            {alreadyCheckedIn ? "Today's Check-in" : "Daily Check-in"}
                        </Text>
                        <View style={{ width: 28 }} />
                    </View>

                    {/* Avatar Display */}
                    <View style={styles.avatarSection}>
                        <RileyAvatar
                            emotion={getAssetEmotion(selectedMood) as RileyEmotion}
                            size={200}
                            animate={true}
                        />
                        <View style={styles.questionBubble}>
                            <Text style={styles.questionText}>
                                {alreadyCheckedIn
                                    ? `You are feeling ${MOOD_OPTIONS.find(m => m.id === selectedMood)?.label || '...'}`
                                    : "How are you feeling?"}
                            </Text>
                        </View>
                    </View>

                    {/* Mood Selection List */}
                    <View style={styles.moodListContainer}>
                        {MOOD_OPTIONS.map((mood) => {
                            const isSelected = selectedMood === mood.id;

                            // If already checked in, maybe only show the selected one?
                            // Or show all but disabled? User said "display that data".
                            // I'll show all but disabled, highlighting the selected one.

                            return (
                                <TouchableOpacity
                                    key={mood.id}
                                    style={[
                                        styles.moodListButton,
                                        isSelected && styles.moodListButtonSelected,
                                        {
                                            backgroundColor: isSelected ? '#FFFFFF' : 'rgba(255,255,255,0.5)',
                                            opacity: alreadyCheckedIn && !isSelected ? 0.5 : 1
                                        }
                                    ]}
                                    onPress={() => handleMoodSelect(mood.id)}
                                    disabled={alreadyCheckedIn}
                                >
                                    <View style={[styles.moodColorDot, { backgroundColor: mood.id === 'excited' ? '#FF5722' : mood.color }]} />
                                    <Text style={[
                                        styles.moodListLabel,
                                        { fontWeight: isSelected ? 'bold' : '600', color: '#2D3142' }
                                    ]}>
                                        {mood.label}
                                    </Text>
                                    {isSelected && <Ionicons name="checkmark-circle" size={24} color="#2D3142" />}
                                </TouchableOpacity>
                            );
                        })}
                    </View>

                    {/* Note Display / Input */}
                    <View style={styles.noteSection}>
                        <Text style={styles.noteLabel}>
                            {alreadyCheckedIn ? "Your Note:" : "Add a note (optional)"}
                        </Text>
                        <TextInput
                            style={[
                                styles.noteInput,
                                alreadyCheckedIn && styles.noteInputDisabled
                            ]}
                            placeholder="Why do you feel this way?"
                            placeholderTextColor="rgba(0,0,0,0.4)"
                            multiline
                            maxLength={200}
                            value={note}
                            onChangeText={setNote}
                            editable={!alreadyCheckedIn}
                        />
                    </View>

                    <View style={{ height: 100 }} />
                </ScrollView>

                {/* Save Button (Hide if already checked in, or show disabled 'Saved') */}
                {!alreadyCheckedIn && (
                    <View style={[styles.footer, { paddingBottom: insets.bottom + 20 }]}>
                        <TouchableOpacity
                            style={[styles.saveButton, { opacity: selectedMood ? 1 : 0.5 }]}
                            onPress={handleSave}
                            disabled={!selectedMood || isSaving}
                        >
                            {isSaving ? (
                                <ActivityIndicator color="#FFF" />
                            ) : (
                                <Text style={styles.saveButtonText}>Save Check-in</Text>
                            )}
                        </TouchableOpacity>
                    </View>
                )}

                {alreadyCheckedIn && (
                    <View style={[styles.footer, { paddingBottom: insets.bottom + 20 }]}>
                        <View style={styles.savedBanner}>
                            <Ionicons name="checkmark-circle" size={20} color="#388E3C" />
                            <Text style={styles.savedBannerText}>Check-in complete for today</Text>
                        </View>
                    </View>
                )}

            </Animated.View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F8F6',
    },
    scrollContent: {
        padding: 24,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 32,
    },
    closeButton: {
        padding: 8,
        backgroundColor: 'rgba(255,255,255,0.5)',
        borderRadius: 20,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#2D3142',
    },
    avatarSection: {
        alignItems: 'center',
        marginBottom: 32,
    },
    questionBubble: {
        marginTop: 16,
        backgroundColor: 'rgba(255,255,255,0.9)',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    questionText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#2D3142',
    },
    moodListContainer: {
        marginBottom: 32,
        gap: 12,
    },
    moodListButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    moodListButtonSelected: {
        borderWidth: 2,
        borderColor: '#2D3142',
        transform: [{ scale: 1.02 }],
    },
    moodColorDot: {
        width: 16,
        height: 16,
        borderRadius: 8,
        marginRight: 16,
    },
    moodListLabel: {
        fontSize: 18,
        flex: 1,
    },
    noteSection: {
        marginBottom: 24,
    },
    noteLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2D3142',
        marginBottom: 12,
        marginLeft: 4,
    },
    noteInput: {
        backgroundColor: 'rgba(255,255,255,0.8)',
        borderRadius: 16,
        padding: 16,
        fontSize: 16,
        minHeight: 100,
        textAlignVertical: 'top',
        color: '#2D3142',
    },
    noteInputDisabled: {
        opacity: 0.8,
        color: '#555',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: 24,
        paddingTop: 20,
        backgroundColor: 'transparent',
    },
    saveButton: {
        backgroundColor: '#2D3142',
        borderRadius: 16,
        paddingVertical: 18,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 6,
    },
    saveButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    savedBanner: {
        backgroundColor: '#E8F5E9', // Green-ish
        borderRadius: 16,
        paddingVertical: 16,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    savedBannerText: {
        color: '#2E7D32',
        fontSize: 16,
        fontWeight: 'bold',
    }
});
