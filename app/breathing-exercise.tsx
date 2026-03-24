import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSession } from '../ctx/ctx';

const { width } = Dimensions.get('window');

type BreathPhase = 'inhale' | 'hold' | 'exhale';

// Avatar assets mapping
const AVATAR_ASSETS: Record<string, any> = {
    riley: {
        calm: require('../assets/avatars/riley/wave.png'),
        happy: require('../assets/avatars/riley/happy.png'),
        // Using wave as fallback for breathing phases if specific images don't exist
        breatheIn: require('../assets/avatars/riley/wave.png'),
        hold: require('../assets/avatars/riley/wave.png'),
        breatheOut: require('../assets/avatars/riley/wave.png'),
    },
    casey: {
        calm: require('../assets/avatars/Casey/wave.png'),
        happy: require('../assets/avatars/Casey/happy.png'),
        breatheIn: require('../assets/avatars/Casey/Breathe-in.png'),
        hold: require('../assets/avatars/Casey/Hold.png'),
        breatheOut: require('../assets/avatars/Casey/Breath-out.png'),
    },
};

export default function BreatheScreen() {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const { mascot } = useSession();
    const [isActive, setIsActive] = useState(false);
    const [phase, setPhase] = useState<BreathPhase>('inhale');
    const [duration, setDuration] = useState(1); // minutes
    const [timeRemaining, setTimeRemaining] = useState(60); // seconds
    const [completed, setCompleted] = useState(false);

    const scaleAnim = useRef(new Animated.Value(0.6)).current;
    const opacityAnim = useRef(new Animated.Value(0.3)).current;
    const mascotScaleAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        if (isActive && !completed) {
            const breathingCycle = () => {
                // Inhale (4 seconds)
                setPhase('inhale');
                Animated.parallel([
                    Animated.timing(scaleAnim, {
                        toValue: 1,
                        duration: 4000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(opacityAnim, {
                        toValue: 0.8,
                        duration: 4000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(mascotScaleAnim, {
                        toValue: 1.15,
                        duration: 4000,
                        useNativeDriver: true,
                    }),
                ]).start(() => {
                    // Hold (4 seconds)
                    setPhase('hold');
                    setTimeout(() => {
                        // Exhale (4 seconds)
                        setPhase('exhale');
                        Animated.parallel([
                            Animated.timing(scaleAnim, {
                                toValue: 0.6,
                                duration: 4000,
                                useNativeDriver: true,
                            }),
                            Animated.timing(opacityAnim, {
                                toValue: 0.3,
                                duration: 4000,
                                useNativeDriver: true,
                            }),
                            Animated.timing(mascotScaleAnim, {
                                toValue: 1,
                                duration: 4000,
                                useNativeDriver: true,
                            }),
                        ]).start(() => {
                            // Cycle complete, repeat
                            if (isActive && !completed) {
                                breathingCycle();
                            }
                        });
                    }, 4000);
                });
            };

            breathingCycle();
        }
    }, [isActive, completed]);

    useEffect(() => {
        if (isActive && !completed) {
            const timer = setInterval(() => {
                setTimeRemaining(prev => {
                    if (prev <= 1) {
                        setCompleted(true);
                        setIsActive(false);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);

            return () => clearInterval(timer);
        }
    }, [isActive, completed]);

    const handleStart = () => {
        setTimeRemaining(duration * 60);
        setCompleted(false);
        setIsActive(true);
    };

    const handleStop = () => {
        setIsActive(false);
        setPhase('inhale');
        scaleAnim.setValue(0.6);
        opacityAnim.setValue(0.3);
        mascotScaleAnim.setValue(1);
    };

    const handleReset = () => {
        setCompleted(false);
        setIsActive(false);
        setTimeRemaining(duration * 60);
        setPhase('inhale');
        scaleAnim.setValue(0.6);
        opacityAnim.setValue(0.3);
        mascotScaleAnim.setValue(1);
    };

    const getPhaseText = () => {
        switch (phase) {
            case 'inhale': return 'Breathe In';
            case 'hold': return 'Hold';
            case 'exhale': return 'Breathe Out';
        }
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const getMascotName = () => {
        return mascot === 'casey' ? 'Casey' : 'Riley';
    };

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#111827" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Breathing Exercise</Text>
                <View style={{ width: 40 }} />
            </View>

            {/* Main Content */}
            <View style={styles.content}>
                {!completed ? (
                    <>
                        {/* Mascot Message */}
                        {!isActive && (
                            <View style={styles.mascotMessage}>
                                <Text style={styles.mascotMessageText}>
                                    Let's breathe together! 🌿
                                </Text>
                            </View>
                        )}

                        {/* Breathing Circle with Mascot */}
                        <View style={styles.circleContainer}>
                            <Animated.View
                                style={[
                                    styles.circle,
                                    {
                                        transform: [{ scale: scaleAnim }],
                                        opacity: opacityAnim,
                                    },
                                ]}
                            />
                            <Animated.View
                                style={[
                                    styles.mascotContainer,
                                    {
                                        transform: [{ scale: mascotScaleAnim }],
                                    },
                                ]}
                            >
                                <Image
                                    source={
                                        phase === 'inhale'
                                            ? AVATAR_ASSETS[mascot || 'riley'].breatheIn
                                            : phase === 'hold'
                                                ? AVATAR_ASSETS[mascot || 'riley'].hold
                                                : AVATAR_ASSETS[mascot || 'riley'].breatheOut
                                    }
                                    style={styles.mascotImage}
                                    resizeMode="contain"
                                />
                            </Animated.View>
                            <View style={styles.centerText}>
                                <Text style={styles.phaseText}>{getPhaseText()}</Text>
                                {isActive && (
                                    <Text style={styles.timerText}>{formatTime(timeRemaining)}</Text>
                                )}
                            </View>
                        </View>

                        {/* Instructions */}
                        {!isActive && (
                            <View style={styles.instructions}>
                                <Text style={styles.instructionTitle}>4-4-4 Breathing</Text>
                                <Text style={styles.instructionText}>
                                    {getMascotName()} will breathe with you!{'\n\n'}
                                    • Breathe in for 4 seconds{'\n'}
                                    • Hold for 4 seconds{'\n'}
                                    • Breathe out for 4 seconds
                                </Text>
                            </View>
                        )}

                        {/* Duration Selector */}
                        {!isActive && (
                            <View style={styles.durationSelector}>
                                <Text style={styles.durationLabel}>Duration</Text>
                                <View style={styles.durationButtons}>
                                    {[1, 3, 5].map((min) => (
                                        <TouchableOpacity
                                            key={min}
                                            style={[
                                                styles.durationButton,
                                                duration === min && styles.durationButtonActive
                                            ]}
                                            onPress={() => {
                                                setDuration(min);
                                                setTimeRemaining(min * 60);
                                            }}
                                        >
                                            <Text style={[
                                                styles.durationButtonText,
                                                duration === min && styles.durationButtonTextActive
                                            ]}>
                                                {min} min
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </View>
                        )}

                        {/* Control Buttons */}
                        <View style={styles.controls}>
                            {!isActive ? (
                                <TouchableOpacity style={styles.startButton} onPress={handleStart}>
                                    <Ionicons name="play" size={24} color="#FFFFFF" />
                                    <Text style={styles.startButtonText}>Start</Text>
                                </TouchableOpacity>
                            ) : (
                                <TouchableOpacity style={styles.stopButton} onPress={handleStop}>
                                    <Ionicons name="stop" size={24} color="#FFFFFF" />
                                    <Text style={styles.stopButtonText}>Stop</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    </>
                ) : (
                    <View style={styles.completionContainer}>
                        <Image
                            source={AVATAR_ASSETS[mascot || 'riley'].happy}
                            style={styles.completionMascot}
                            resizeMode="contain"
                        />
                        <Text style={styles.completionTitle}>Great Job!</Text>
                        <Text style={styles.completionText}>
                            You and {getMascotName()} completed {duration} minute{duration > 1 ? 's' : ''} of mindful breathing together!
                        </Text>
                        <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
                            <Text style={styles.resetButtonText}>Practice Again</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.doneButton} onPress={() => router.back()}>
                            <Text style={styles.doneButtonText}>Done</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111827',
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    circleContainer: {
        width: width * 0.7,
        height: width * 0.7,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 40,
    },
    circle: {
        position: 'absolute',
        width: width * 0.7,
        height: width * 0.7,
        borderRadius: width * 0.35,
        backgroundColor: '#10B981',
    },
    centerText: {
        alignItems: 'center',
    },
    phaseText: {
        fontSize: 28,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 8,
    },
    timerText: {
        fontSize: 20,
        fontWeight: '600',
        color: '#6B7280',
    },
    instructions: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 24,
        marginBottom: 24,
        width: '100%',
    },
    instructionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 12,
    },
    instructionText: {
        fontSize: 15,
        lineHeight: 24,
        color: '#6B7280',
    },
    durationSelector: {
        width: '100%',
        marginBottom: 24,
    },
    durationLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
        marginBottom: 12,
    },
    durationButtons: {
        flexDirection: 'row',
        gap: 12,
    },
    durationButton: {
        flex: 1,
        paddingVertical: 16,
        borderRadius: 16,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
    },
    durationButtonActive: {
        backgroundColor: '#10B981',
    },
    durationButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#6B7280',
    },
    durationButtonTextActive: {
        color: '#FFFFFF',
    },
    controls: {
        width: '100%',
    },
    startButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#10B981',
        borderRadius: 16,
        paddingVertical: 18,
        gap: 8,
    },
    startButtonText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    stopButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#EF4444',
        borderRadius: 16,
        paddingVertical: 18,
        gap: 8,
    },
    stopButtonText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    completionContainer: {
        alignItems: 'center',
        padding: 20,
    },
    completionEmoji: {
        fontSize: 80,
        marginBottom: 24,
    },
    completionTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: '#111827',
        marginBottom: 12,
    },
    completionText: {
        fontSize: 16,
        color: '#6B7280',
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 32,
    },
    resetButton: {
        backgroundColor: '#10B981',
        borderRadius: 16,
        paddingVertical: 16,
        paddingHorizontal: 32,
        marginBottom: 12,
        width: '100%',
        alignItems: 'center',
    },
    resetButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    doneButton: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        paddingVertical: 16,
        paddingHorizontal: 32,
        width: '100%',
        alignItems: 'center',
    },
    doneButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#4A4E69',
    },
    mascotMessage: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 16,
        marginBottom: 24,
        alignItems: 'center',
    },
    mascotMessageText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#4A4E69',
        textAlign: 'center',
    },
    mascotContainer: {
        position: 'absolute',
        width: 120,
        height: 120,
        top: -60,
        alignItems: 'center',
        justifyContent: 'center',
    },
    mascotImage: {
        width: 100,
        height: 100,
    },
    completionMascot: {
        width: 120,
        height: 120,
        marginBottom: 24,
    },
});
