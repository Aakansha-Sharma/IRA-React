import React, { useEffect } from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import Animated, {
    FadeInDown,
    FadeOutUp,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming
} from 'react-native-reanimated';

interface SpeechBubbleProps {
    text: string;
    style?: ViewStyle;
    position?: 'top' | 'bottom';
}

export const SpeechBubble: React.FC<SpeechBubbleProps> = ({
    text,
    style,
    position = 'top'
}) => {
    const scale = useSharedValue(1);

    useEffect(() => {
        // Subtle pulse animation
        scale.value = withRepeat(
            withSequence(
                withTiming(1.05, { duration: 2000 }),
                withTiming(1, { duration: 2000 })
            ),
            -1,
            true
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }]
    }));

    return (
        <Animated.View
            entering={FadeInDown.delay(300).springify()}
            exiting={FadeOutUp}
            style={[
                styles.container,
                position === 'top' ? styles.positionTop : styles.positionBottom,
                style,
                animatedStyle
            ]}
        >
            <Text style={styles.text}>{text}</Text>
            <View style={[
                styles.arrow,
                position === 'top' ? styles.arrowTop : styles.arrowBottom
            ]} />
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FFFFFF',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 20,
        maxWidth: 260,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 6,
        alignSelf: 'center',
        zIndex: 10,
    },
    text: {
        color: '#2D3142',
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'center',
        lineHeight: 22,
    },
    positionTop: {
        marginBottom: 16,
    },
    positionBottom: {
        marginTop: 16,
    },
    arrow: {
        position: 'absolute',
        width: 0,
        height: 0,
        backgroundColor: 'transparent',
        borderStyle: 'solid',
        borderLeftWidth: 10,
        borderRightWidth: 10,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
    },
    arrowTop: {
        bottom: -10,
        left: '50%',
        marginLeft: -10,
        borderTopWidth: 10,
        borderTopColor: '#FFFFFF',
    },
    arrowBottom: {
        top: -10,
        left: '50%',
        marginLeft: -10,
        borderBottomWidth: 10,
        borderBottomColor: '#FFFFFF',
    },
});
