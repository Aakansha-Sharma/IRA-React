import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withSequence,
    withTiming
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function BreatheScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const scale = useSharedValue(1);
    const opacity = useSharedValue(0.5);
    const textOpacity = useSharedValue(1);
    const [instruction, setInstruction] = React.useState('Breathe In');

    useEffect(() => {
        const breatheLoop = () => {
            // Inhale (4s)
            setInstruction('Breathe In...');
            scale.value = withTiming(2, { duration: 4000, easing: Easing.inOut(Easing.ease) });
            opacity.value = withTiming(0.8, { duration: 4000 });

            setTimeout(() => {
                // Hold (7s)
                setInstruction('Hold...');
                // Slight pulse to show holding
                scale.value = withSequence(
                    withTiming(2.05, { duration: 3500 }),
                    withTiming(2.0, { duration: 3500 })
                );

                setTimeout(() => {
                    // Exhale (8s)
                    setInstruction('Breathe Out...');
                    scale.value = withTiming(1, { duration: 8000, easing: Easing.inOut(Easing.ease) });
                    opacity.value = withTiming(0.5, { duration: 8000 });

                    // Loop continues via recursion or separate effect, but simplest is useEffect with interval
                    // For now, let's just make it loop with animations
                }, 7000);
            }, 4000);
        };

        // Start loop
        breatheLoop();
        const interval = setInterval(breatheLoop, 19000); // 4 + 7 + 8 = 19s

        return () => clearInterval(interval);
    }, []);

    const circleStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
        opacity: opacity.value,
    }));

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
                    <Ionicons name="close" size={28} color="#FFF" />
                </TouchableOpacity>
            </View>

            <View style={styles.centerContent}>
                <Animated.View style={[styles.circle, circleStyle]} />
                <Text style={styles.instructionText}>{instruction}</Text>
            </View>

            <View style={styles.footer}>
                <Text style={styles.footerText}>4-7-8 Breathing Technique</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#2D3142',
    },
    header: {
        padding: 20,
        alignItems: 'flex-end',
    },
    closeButton: {
        padding: 8,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 20,
    },
    centerContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    circle: {
        width: 150,
        height: 150,
        borderRadius: 75,
        backgroundColor: '#81C784',
        position: 'absolute',
    },
    instructionText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFF',
        zIndex: 1,
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    footer: {
        padding: 40,
        alignItems: 'center',
    },
    footerText: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 16,
    },
});
