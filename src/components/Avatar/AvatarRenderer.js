import { useEffect, useRef, useState } from 'react';
import { Animated, Image, StyleSheet, View } from 'react-native';
import { theme } from '../../styles/theme';
import { getAvatarImagePath } from '../../utils/avatarConfig';

const AvatarRenderer = ({
    avatarId,
    expression = 'neutral',
    size = 'large',
    customization = {},
    animationState = 'idle', // idle, listening, speaking, reacting
}) => {
    const [currentExpression, setCurrentExpression] = useState(expression);
    const [isBlinking, setIsBlinking] = useState(false);

    // Animation values
    const breathingAnim = useRef(new Animated.Value(0)).current;
    const rotationAnim = useRef(new Animated.Value(0)).current;
    const expressionOpacity = useRef(new Animated.Value(1)).current;

    // Size configurations
    const sizes = {
        large: 400,
        medium: 300,
        small: 150,
        thumbnail: 200,
    };

    const avatarSize = sizes[size] || sizes.large;

    // Breathing animation
    useEffect(() => {
        const breathingLoop = Animated.loop(
            Animated.sequence([
                Animated.timing(breathingAnim, {
                    toValue: 1,
                    duration: theme.animations.breathing / 2,
                    useNativeDriver: true,
                }),
                Animated.timing(breathingAnim, {
                    toValue: 0,
                    duration: theme.animations.breathing / 2,
                    useNativeDriver: true,
                }),
            ])
        );

        breathingLoop.start();

        return () => breathingLoop.stop();
    }, []);

    // Random blinking
    useEffect(() => {
        const scheduleNextBlink = () => {
            const delay = Math.random() *
                (theme.animations.blinkIntervalMax - theme.animations.blinkIntervalMin) +
                theme.animations.blinkIntervalMin;

            setTimeout(() => {
                setIsBlinking(true);
                setTimeout(() => {
                    setIsBlinking(false);
                    scheduleNextBlink();
                }, theme.animations.blinkDuration);
            }, delay);
        };

        scheduleNextBlink();
    }, []);

    // Micro-movements (subtle head rotation)
    useEffect(() => {
        const microMovementLoop = Animated.loop(
            Animated.sequence([
                Animated.timing(rotationAnim, {
                    toValue: 1,
                    duration: 5000,
                    useNativeDriver: true,
                }),
                Animated.timing(rotationAnim, {
                    toValue: -1,
                    duration: 5000,
                    useNativeDriver: true,
                }),
                Animated.timing(rotationAnim, {
                    toValue: 0,
                    duration: 5000,
                    useNativeDriver: true,
                }),
            ])
        );

        microMovementLoop.start();

        return () => microMovementLoop.stop();
    }, []);

    // Expression change animation
    useEffect(() => {
        if (expression !== currentExpression) {
            Animated.sequence([
                Animated.timing(expressionOpacity, {
                    toValue: 0,
                    duration: theme.animations.expressionChange / 2,
                    useNativeDriver: true,
                }),
                Animated.timing(expressionOpacity, {
                    toValue: 1,
                    duration: theme.animations.expressionChange / 2,
                    useNativeDriver: true,
                }),
            ]).start();

            setTimeout(() => {
                setCurrentExpression(expression);
            }, theme.animations.expressionChange / 2);
        }
    }, [expression]);

    // Calculate transforms
    const breathingScale = breathingAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 1.005], // Very subtle breathing
    });

    const rotation = rotationAnim.interpolate({
        inputRange: [-1, 1],
        outputRange: ['-2deg', '2deg'],
    });

    const translateY = breathingAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0, -2],
    });

    // Get avatar image source
    const getImageSource = () => {
        // In a real app, this would load from assets
        // For now, we'll use placeholder logic
        const imagePath = getAvatarImagePath(avatarId, currentExpression);
        return { uri: imagePath }; // This will need actual image assets
    };

    return (
        <View style={[styles.container, { width: avatarSize, height: avatarSize }]}>
            <Animated.View
                style={[
                    styles.avatarWrapper,
                    {
                        transform: [
                            { scale: breathingScale },
                            { rotate: rotation },
                            { translateY },
                        ],
                        opacity: expressionOpacity,
                    },
                ]}
            >
                <Image
                    source={getImageSource()}
                    style={[
                        styles.avatarImage,
                        { width: avatarSize, height: avatarSize },
                    ]}
                    resizeMode="cover"
                />

                {/* Blink overlay */}
                {isBlinking && (
                    <View style={[styles.blinkOverlay, { width: avatarSize, height: avatarSize }]} />
                )}
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarWrapper: {
        borderRadius: 999,
        overflow: 'hidden',
    },
    avatarImage: {
        borderRadius: 999,
    },
    blinkOverlay: {
        position: 'absolute',
        top: '35%',
        left: 0,
        height: '8%',
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
    },
});

export default AvatarRenderer;
