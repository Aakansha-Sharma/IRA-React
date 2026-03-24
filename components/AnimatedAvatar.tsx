import { Image } from 'expo-image';
import React, { useEffect } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withSpring,
    withTiming
} from 'react-native-reanimated';

// Define the emotion types - expanded to 8 expressions
export type AvatarEmotion = 'neutral' | 'happy' | 'sad' | 'surprised' | 'angry' | 'confused' | 'excited' | 'calm';

interface AnimatedAvatarProps {
    source: any; // Base source (neutral)
    emotion?: AvatarEmotion;
    size?: number;
    style?: ViewStyle;
    animate?: boolean;
}

export const AnimatedAvatar: React.FC<AnimatedAvatarProps> = ({
    source,
    emotion = 'neutral',
    size = 120,
    style,
    animate = true
}) => {
    const translateY = useSharedValue(0);
    const scale = useSharedValue(1);
    const rotate = useSharedValue(0);
    const breathe = useSharedValue(1);

    // Breathing animation (subtle scale pulse)
    useEffect(() => {
        if (animate) {
            breathe.value = withRepeat(
                withSequence(
                    withTiming(1.02, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
                    withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) })
                ),
                -1,
                true
            );
        }
    }, [animate]);

    // Effect for ambient animation (breathing/floating)
    useEffect(() => {
        if (animate) {
            // Subtle floating effect
            translateY.value = withRepeat(
                withSequence(
                    withTiming(-6, { duration: 2500, easing: Easing.inOut(Easing.sin) }),
                    withTiming(0, { duration: 2500, easing: Easing.inOut(Easing.sin) })
                ),
                -1, // Infinite
                true // Reverse
            );
        } else {
            translateY.value = 0;
        }
    }, [animate]);

    // Effect for reactive emotions
    useEffect(() => {
        switch (emotion) {
            case 'happy':
                // Bounce!
                translateY.value = withSequence(
                    withSpring(-20, { damping: 5 }),
                    withSpring(0)
                );
                scale.value = withSequence(
                    withSpring(1.2),
                    withSpring(1)
                );
                rotate.value = withSpring(0);
                break;
            case 'sad':
                // Shrink and droop
                scale.value = withTiming(0.9, { duration: 1000 });
                translateY.value = withTiming(10, { duration: 1000 });
                rotate.value = withTiming(-0.05, { duration: 1000 }); // Slight tilt
                break;
            case 'surprised':
                // Shake/Vibrate
                rotate.value = withSequence(
                    withTiming(-0.1, { duration: 50 }),
                    withTiming(0.1, { duration: 50 }),
                    withTiming(-0.1, { duration: 50 }),
                    withTiming(0)
                );
                scale.value = withSpring(1.1);
                break;
            case 'excited':
                // Energetic bounce with rotation
                translateY.value = withRepeat(
                    withSequence(
                        withSpring(-15, { damping: 3 }),
                        withSpring(0, { damping: 3 })
                    ),
                    3,
                    false
                );
                scale.value = withSequence(
                    withSpring(1.15),
                    withSpring(1)
                );
                rotate.value = withSequence(
                    withTiming(0.1, { duration: 100 }),
                    withTiming(-0.1, { duration: 100 }),
                    withTiming(0, { duration: 100 })
                );
                break;
            case 'angry':
                // Shake with intensity
                rotate.value = withRepeat(
                    withSequence(
                        withTiming(-0.15, { duration: 80 }),
                        withTiming(0.15, { duration: 80 }),
                        withTiming(0, { duration: 80 })
                    ),
                    2,
                    false
                );
                scale.value = withSequence(
                    withSpring(1.1),
                    withSpring(1)
                );
                break;
            case 'confused':
                // Tilt side to side
                rotate.value = withSequence(
                    withTiming(0.15, { duration: 400 }),
                    withTiming(-0.15, { duration: 400 }),
                    withTiming(0, { duration: 400 })
                );
                scale.value = withTiming(0.95, { duration: 500 });
                break;
            case 'calm':
                // Gentle sway
                rotate.value = withRepeat(
                    withSequence(
                        withTiming(0.05, { duration: 3000, easing: Easing.inOut(Easing.ease) }),
                        withTiming(-0.05, { duration: 3000, easing: Easing.inOut(Easing.ease) })
                    ),
                    -1,
                    true
                );
                scale.value = withTiming(1, { duration: 800 });
                break;
            case 'neutral':
            default:
                // Reset
                scale.value = withTiming(1, { duration: 500 });
                rotate.value = withTiming(0, { duration: 500 });
                break;
        }
    }, [emotion]);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { translateY: translateY.value },
            { scale: scale.value * breathe.value },
            { rotate: `${rotate.value}rad` }
        ],
    }));

    // Reaction physics are handled by Animated.View above.
    // Image source changes are handled by the parent component passing the correct 'source' prop.
    const activeSource = source;

    return (
        <View style={[styles.container, { width: size, height: size }, style]}>
            <Animated.View style={[styles.innerContainer, animatedStyle]}>
                <Image
                    key={activeSource} // Force re-render on source change
                    source={activeSource}
                    style={{ width: size, height: size }}
                    contentFit="contain"
                    transition={200}
                    cachePolicy="none" // Ensure we don't use old cached versions
                />
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'transparent', // Explicitly transparent
    },
    innerContainer: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'transparent',
    },
});
