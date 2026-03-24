import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

const TUTORIAL_SLIDES = [
    {
        id: 1,
        emoji: '✍️',
        title: 'Track Your Mood Daily',
        description: 'Check in every day to track how you\'re feeling and what activities you\'re doing.',
    },
    {
        id: 2,
        emoji: '💬',
        title: 'Chat With IRA Anytime',
        description: 'I\'m here whenever you need support, encouragement, or just someone to talk to.',
    },
    {
        id: 3,
        emoji: '📊',
        title: 'Discover Patterns',
        description: 'I\'ll help you understand what activities and habits improve your wellbeing.',
    },
    {
        id: 4,
        emoji: '🔒',
        title: '100% Private',
        description: 'All your data stays on your device. No cloud storage, no tracking, completely private.',
    },
];

export default function TutorialScreen() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const scrollViewRef = useRef<ScrollView>(null);
    const router = useRouter();

    const handleNext = () => {
        if (currentSlide < TUTORIAL_SLIDES.length - 1) {
            const nextSlide = currentSlide + 1;
            setCurrentSlide(nextSlide);
            scrollViewRef.current?.scrollTo({ x: nextSlide * width, animated: true });
        } else {
            handleComplete();
        }
    };

    const handleSkip = () => {
        handleComplete();
    };

    const handleComplete = async () => {
        // Mark onboarding as complete
        const userName = await AsyncStorage.getItem('userName');
        const selectedAvatarId = await AsyncStorage.getItem('selectedAvatarId');
        const customization = await AsyncStorage.getItem('avatarCustomization');

        const userProfile = {
            name: userName || 'there',
            selectedAvatarId: selectedAvatarId || '1',
            customization: customization ? JSON.parse(customization) : {},
            onboardingComplete: true,
            createdDate: new Date().toISOString(),
        };

        await AsyncStorage.setItem('userProfile', JSON.stringify(userProfile));

        // Navigate to main app
        router.replace('/(tabs)');
    };

    const handleScroll = (event: any) => {
        const slideIndex = Math.round(event.nativeEvent.contentOffset.x / width);
        setCurrentSlide(slideIndex);
    };

    return (
        <View style={styles.container}>
            {/* Skip Button */}
            <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
                <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>

            {/* Slides */}
            <ScrollView
                ref={scrollViewRef}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={handleScroll}
                scrollEventThrottle={16}
            >
                {TUTORIAL_SLIDES.map((slide) => (
                    <View key={slide.id} style={styles.slide}>
                        <View style={styles.emojiContainer}>
                            <Text style={styles.emoji}>{slide.emoji}</Text>
                        </View>
                        <Text style={styles.title}>{slide.title}</Text>
                        <Text style={styles.description}>{slide.description}</Text>
                    </View>
                ))}
            </ScrollView>

            {/* Pagination Dots */}
            <View style={styles.pagination}>
                {TUTORIAL_SLIDES.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            currentSlide === index && styles.dotActive,
                        ]}
                    />
                ))}
            </View>

            {/* Next/Complete Button */}
            <View style={styles.footer}>
                <TouchableOpacity style={styles.button} onPress={handleNext}>
                    <Text style={styles.buttonText}>
                        {currentSlide === TUTORIAL_SLIDES.length - 1 ? "Let's Begin!" : 'Next'}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F8F6',
    },
    skipButton: {
        position: 'absolute',
        top: 60,
        right: 24,
        zIndex: 10,
        paddingVertical: 8,
        paddingHorizontal: 16,
    },
    skipText: {
        fontSize: 16,
        color: '#6B9BD1',
        fontWeight: '600',
    },
    slide: {
        width: width,
        paddingHorizontal: 40,
        paddingTop: 120,
        alignItems: 'center',
    },
    emojiContainer: {
        width: 140,
        height: 140,
        borderRadius: 70,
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
    emoji: {
        fontSize: 70,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#2C2C2C',
        marginBottom: 20,
        textAlign: 'center',
    },
    description: {
        fontSize: 16,
        color: '#757575',
        textAlign: 'center',
        lineHeight: 24,
        paddingHorizontal: 20,
    },
    pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 32,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#E0E0E0',
        marginHorizontal: 4,
    },
    dotActive: {
        width: 24,
        backgroundColor: '#6B9BD1',
    },
    footer: {
        padding: 24,
        paddingBottom: 40,
    },
    button: {
        backgroundColor: '#6B9BD1',
        borderRadius: 28,
        paddingVertical: 18,
        alignItems: 'center',
        shadowColor: '#6B9BD1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    buttonText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#FFFFFF',
    },
});
