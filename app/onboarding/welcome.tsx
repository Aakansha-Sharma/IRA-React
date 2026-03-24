import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { RileyAvatar } from '../../components/RileyAvatar';

export default function WelcomeScreen() {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(20)).current;
    const router = useRouter();

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 1000,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    const handleGetStarted = () => {
        router.push('/auth/sign-in');
    };

    return (
        <View style={styles.container}>
            <Animated.View
                style={[
                    styles.content,
                    {
                        opacity: fadeAnim,
                        transform: [{ translateY: slideAnim }]
                    }
                ]}
            >
                {/* Avatar Placeholder */}
                <View style={styles.avatarContainer}>
                    <RileyAvatar
                        emotion="mascot"
                        size={180}
                        animate={true}
                    />
                </View>

                {/* Welcome Text */}
                <Text style={styles.title}>Meet IRA</Text>
                <Text style={styles.subtitle}>Your Intelligent Reflective Assistant</Text>

                <Text style={styles.description}>
                    A safe space to explore your thoughts, manage stress, and grow your mental well-being.
                </Text>
            </Animated.View>

            {/* Bottom Section */}
            <View style={styles.bottomSection}>
                <TouchableOpacity
                    style={styles.button}
                    onPress={handleGetStarted}
                    activeOpacity={0.8}
                >
                    <Text style={styles.buttonText}>Get Started</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F8F6',
        justifyContent: 'space-between',
        paddingVertical: 60,
        paddingHorizontal: 24,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarContainer: {
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 40,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
    },
    welcomeImage: {
        width: 160,
        height: 160,
        borderRadius: 80,
    },
    title: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#2D3142',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 18,
        color: '#4F5D75',
        marginBottom: 24,
        fontWeight: '500',
    },
    description: {
        fontSize: 16,
        color: '#4F5D75',
        textAlign: 'center',
        lineHeight: 24,
        paddingHorizontal: 20,
    },
    bottomSection: {
        width: '100%',
    },
    button: {
        backgroundColor: '#2D3142',
        borderRadius: 16,
        paddingVertical: 18,
        paddingHorizontal: 32,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
