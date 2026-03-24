import { Ionicons } from '@expo/vector-icons';
import { Audio } from 'expo-av';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSession } from '../../ctx/ctx';

const { width } = Dimensions.get('window');

const INTENT_OPTIONS = [
    { id: 'anxiety', label: 'Anxiety', icon: 'cloud-outline' },
    { id: 'stress', label: 'Stress', icon: 'flash-outline' },
    { id: 'meditation', label: 'Meditation', icon: 'flower-outline' },
    { id: 'chat', label: 'Just need to talk', icon: 'chatbubbles-outline' },
];

export default function IntentSelectionScreen() {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const { completeOnboarding } = useSession();

    // State
    const [selectedIntent, setSelectedIntent] = useState<string | null>(null);
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [showNextButton, setShowNextButton] = useState(false);
    const [recording, setRecording] = useState<Audio.Recording | null>(null);
    const [permissionResponse, requestPermission] = Audio.usePermissions();

    // Animation
    const meteringAnim = useSharedValue(1);

    const startRecording = async () => {
        try {
            if (permissionResponse?.status !== 'granted') {
                console.log('Requesting permission..');
                await requestPermission();
            }

            await Audio.setAudioModeAsync({
                allowsRecordingIOS: true,
                playsInSilentModeIOS: true,
            });

            console.log('Starting recording..');
            const { recording } = await Audio.Recording.createAsync(
                Audio.RecordingOptionsPresets.HIGH_QUALITY,
                (status) => {
                    // Metering visual feedback
                    if (status.metering !== undefined) {
                        const db = status.metering;
                        // db is usually -160 to 0. Map to scale 1.0 to 1.5
                        // Simple mapping: 
                        const scale = 1 + Math.max(0, (db + 160) / 160) * 0.5; // very rough
                        meteringAnim.value = withTiming(scale, { duration: 100 });
                    }
                },
                100 // update every 100ms
            );

            setRecording(recording);
            setIsListening(true);
            setTranscript('');
        } catch (err) {
            console.error('Failed to start recording', err);
        }
    };

    const stopRecording = async () => {
        console.log('Stopping recording..');
        setRecording(undefined);
        setIsListening(false);
        meteringAnim.value = withTiming(1);

        if (recording) {
            await recording.stopAndUnloadAsync();
            const uri = recording.getURI();
            console.log('Recording stopped and stored at', uri);

            // Simulate Transcription
            setTimeout(() => {
                setTranscript("I've been feeling a bit overwhelmed lately...");
                setShowNextButton(true);
            }, 1000); // reduced delay
        }
    };

    // Toggle Mic
    const handleMicPress = async () => {
        if (!selectedIntent) return;

        if (recording) {
            await stopRecording();
        } else {
            await startRecording();
        }
    };

    // Actual Navigation (Arrow Button)
    const handleNext = () => {
        // Mark onboarding complete
        completeOnboarding();
        // Go to Home
        router.replace('/(tabs)');
    };

    const micAnimatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: meteringAnim.value }],
        };
    });

    return (
        <LinearGradient
            colors={['#FFFFFF', '#F0F4FF', '#E6E6FA']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}
        >
            {/* Header: Close Button (mock) */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.pillContainer} onPress={() => router.back()}>
                    <Text style={styles.pillText}>Close Entry</Text>
                    <Ionicons name="close" size={16} color="#4A4E69" style={{ marginLeft: 4 }} />
                </TouchableOpacity>
            </View>

            {/* Main Content */}
            <View style={styles.content}>
                <Text style={styles.greetingTitle}>Hi, I'm Riley</Text>
                <Text style={styles.mainTitle}>I can help you today</Text>

                <Text style={styles.subtitle}>
                    Take a deep breath. I'm ready when you are.
                    Choose what you'd like to work on:
                </Text>

                {/* Grid Options */}
                <View style={styles.gridContainer}>
                    {INTENT_OPTIONS.map((option) => (
                        <TouchableOpacity
                            key={option.id}
                            style={[
                                styles.optionCard,
                                selectedIntent === option.id && styles.activeOptionCard
                            ]}
                            onPress={() => {
                                setSelectedIntent(option.id);
                                setShowNextButton(true); // Allow skipping speech if they just select intent
                            }}
                            activeOpacity={0.8}
                        >
                            <LinearGradient
                                colors={selectedIntent === option.id ? ['#E0E7FF', '#F3E5F5'] : ['rgba(255,255,255,0.6)', 'rgba(255,255,255,0.3)']}
                                style={StyleSheet.absoluteFillObject}
                            />
                            <Text style={[
                                styles.optionText,
                                selectedIntent === option.id && styles.activeOptionText
                            ]}>
                                {option.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Transcript Display (if recorded) */}
                {transcript ? (
                    <View style={styles.transcriptContainer}>
                        <Text style={styles.transcriptText}>"{transcript}"</Text>
                    </View>
                ) : null}
            </View>

            {/* Footer: Mic Button */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={[
                        styles.actionButton,
                        !selectedIntent && { opacity: 0.5 },
                        isListening && styles.listeningButton
                    ]}
                    onPress={handleMicPress}
                    disabled={!selectedIntent}
                >
                    <Text style={[styles.actionButtonText, isListening && { color: '#FFFFFF' }]}>
                        {isListening ? "Listening..." : (transcript ? "Record again" : "Tap to talk with Riley")}
                    </Text>

                    <Animated.View style={[styles.micIconContainer, isListening && { backgroundColor: '#FFFFFF' }, micAnimatedStyle]}>
                        {isListening ? (
                            <Ionicons name="mic" size={24} color="#4A4E69" />
                        ) : (
                            <Ionicons name="mic" size={24} color="#FFFFFF" />
                        )}
                    </Animated.View>
                </TouchableOpacity>
            </View>

            {/* Next Arrow FAB (Only visible when ready) */}
            {showNextButton && (
                <TouchableOpacity
                    style={styles.nextFab}
                    onPress={handleNext}
                    activeOpacity={0.8}
                >
                    <Ionicons name="arrow-forward" size={28} color="#FFFFFF" />
                </TouchableOpacity>
            )}
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        alignItems: 'flex-end',
        paddingHorizontal: 24,
        marginTop: 20,
    },
    pillContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
    },
    pillText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#6B7280',
    },
    content: {
        flex: 1,
        paddingHorizontal: 32,
        justifyContent: 'center',
    },
    greetingTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: '#4A4E69',
        marginBottom: 8,
        letterSpacing: -0.5,
    },
    mainTitle: {
        fontSize: 32,
        fontWeight: '400',
        color: '#1A1C24',
        marginBottom: 24,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 16,
        color: '#6B7280',
        lineHeight: 24,
        marginBottom: 40,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 16,
        justifyContent: 'space-between',
    },
    optionCard: {
        width: '47%',
        height: 100,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.5)',
    },
    activeOptionCard: {
        borderColor: '#4A4E69',
        borderWidth: 1.5,
    },
    optionText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#4A4E69',
        textAlign: 'center',
        zIndex: 1,
    },
    activeOptionText: {
        color: '#1A1C24',
    },
    transcriptContainer: {
        marginTop: 24,
        padding: 16,
        backgroundColor: 'rgba(255,255,255,0.6)',
        borderRadius: 16,
    },
    transcriptText: {
        fontSize: 16,
        color: '#4A4E69',
        fontStyle: 'italic',
        textAlign: 'center',
    },
    footer: {
        paddingHorizontal: 24,
        paddingBottom: 40,
        alignItems: 'center',
    },
    actionButton: {
        backgroundColor: '#FFFFFF',
        borderRadius: 32,
        paddingVertical: 12,
        paddingHorizontal: 24,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        height: 64,
        shadowColor: 'rgba(74, 78, 105, 0.2)',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 1,
        shadowRadius: 24,
        elevation: 8,
    },
    listeningButton: {
        backgroundColor: '#4A4E69', // Active listening state
    },
    actionButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1C24',
        marginLeft: 16,
    },
    micIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#D1C4E9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    nextFab: {
        position: 'absolute',
        bottom: 40,
        right: 24,
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#4A4E69',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: 'rgba(74, 78, 105, 0.4)',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.5,
        shadowRadius: 16,
        elevation: 10,
    },
});
