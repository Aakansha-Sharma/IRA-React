import { Image } from 'expo-image';
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withSpring,
    withTiming
} from 'react-native-reanimated';

export type RileyEmotion = 'neutral' | 'happy' | 'sad' | 'surprised' | 'angry' | 'confused' | 'excited' | 'calm' | 'mascot' | 'frustrated' | 'crying' | 'wave';

// Asset Mapping
const AVATAR_ASSETS = {
    riley: {
        neutral: require('../assets/avatars/riley/wink.png'),
        happy: require('../assets/avatars/riley/happy.png'),
        sad: require('../assets/avatars/riley/cry.png'), // Mapped cry to sad if separate sad missing, or use existing logic
        surprised: require('../assets/avatars/riley/amazed.png'),
        angry: require('../assets/avatars/riley/angry.png'),
        confused: require('../assets/avatars/riley/thinking.png'),
        excited: require('../assets/avatars/riley/amazed.png'),
        calm: require('../assets/avatars/riley/happy.png'),
        mascot: require('../assets/avatars/riley/wave.png'),
        frustrated: require('../assets/avatars/riley/angry.png'), // Fallback
        crying: require('../assets/avatars/riley/Crying.png'), // Note Capital C in list? Check distinct file
        wave: require('../assets/avatars/riley/wave.png'),
    },
    casey: {
        neutral: require('../assets/avatars/Casey/happy.png'), // Default to happy? or wave?
        happy: require('../assets/avatars/Casey/happy.png'),
        sad: require('../assets/avatars/Casey/sad.png'),
        surprised: require('../assets/avatars/Casey/happy.png'), // Fallback
        angry: require('../assets/avatars/Casey/Angry.png'), // Capital A
        confused: require('../assets/avatars/Casey/frustrated.png'), // Fallback
        excited: require('../assets/avatars/Casey/happy.png'),
        calm: require('../assets/avatars/Casey/happy.png'),
        mascot: require('../assets/avatars/Casey/wave.png'),
        frustrated: require('../assets/avatars/Casey/frustrated.png'),
        crying: require('../assets/avatars/Casey/crying.png'),
        wave: require('../assets/avatars/Casey/wave.png'),
    }
};

interface RileyAvatarProps {
    emotion?: RileyEmotion;
    mascot?: 'riley' | 'casey';
    size?: number;
    animate?: boolean;
}

export const RileyAvatar: React.FC<RileyAvatarProps> = ({
    emotion = 'neutral',
    mascot = 'riley',
    size = 120,
    animate = true
}) => {
    const translateY = useSharedValue(0);
    const scale = useSharedValue(1);
    const rotate = useSharedValue(0);
    const breathe = useSharedValue(1);

    // Breathing animation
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

    useEffect(() => {
        switch (emotion) {
            case 'happy':
            case 'excited':
            case 'surprised':
                scale.value = withSequence(
                    withSpring(1.05),
                    withSpring(1)
                );
                break;
            case 'sad':
            case 'angry':
            case 'frustrated':
            case 'crying':
            case 'confused':
                scale.value = withTiming(0.98, { duration: 500 });
                break;
            case 'mascot':
            case 'wave':
                scale.value = withSpring(1.05);
                break;
            default:
                scale.value = withTiming(1, { duration: 500 });
                break;
        }
        rotate.value = withTiming(0);
        translateY.value = withTiming(0);
    }, [emotion]);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { translateY: translateY.value },
            { scale: scale.value * breathe.value },
            { rotate: `${rotate.value}rad` }
        ],
    }));

    // Safe fallback
    const source = AVATAR_ASSETS[mascot]?.[emotion] || AVATAR_ASSETS[mascot]?.['wave'] || AVATAR_ASSETS['riley']['wave'];

    return (
        <View style={[styles.container, { width: size, height: size }]}>
            <Animated.View style={[styles.innerContainer, animatedStyle]}>
                <Image
                    source={source}
                    style={{ width: size, height: size }}
                    contentFit="contain"
                    transition={200}
                />
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'transparent',
    },
    innerContainer: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'transparent',
    },
});
