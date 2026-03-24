import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RileyAvatar } from '../../components/RileyAvatar';
import { useSession } from '../../ctx/ctx';

const { width } = Dimensions.get('window');

const AVATARS = [
    { id: 'riley', name: 'Riley', color: '#E0E7FF' },
    { id: 'casey', name: 'Casey', color: '#F3E5F5' },
];

export default function AvatarSelectionScreen() {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const { completeOnboarding, setMascot } = useSession();
    const [selectedId, setSelectedId] = useState<'riley' | 'casey'>('riley');

    const handleContinue = async () => {
        // Save selected mascot
        setMascot(selectedId);
        // Mark onboarding as complete
        completeOnboarding();
        // Navigate directly to Home Dashboard
        router.replace('/(tabs)');
    };

    return (
        <LinearGradient
            colors={['#FFFFFF', '#F0F4FF', '#E6E6FA']} // Soft white to lavender gradient
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}
        >
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.pillContainer}>
                    <Text style={styles.pillText}>Select Your AI Listener</Text>
                </View>
            </View>

            {/* Main Content */}
            <View style={styles.mainContent}>
                {/* Large Avatar Display */}
                <View style={styles.largeAvatarContainer}>
                    <LinearGradient
                        colors={['rgba(255,255,255,0.8)', 'rgba(255,255,255,0.0)']}
                        style={styles.avatarBackdrop}
                    />
                    <RileyAvatar
                        mascot={selectedId}
                        emotion="wave"
                        size={280}
                        animate={true}
                    />
                </View>

                {/* Name & Title */}
                <View style={styles.infoContainer}>
                    <Text style={styles.title}>Meet {selectedId === 'riley' ? 'Riley' : 'Casey'}</Text>
                    <Text style={styles.subtitle}>Your Mental Health Companion</Text>
                </View>
            </View>

            {/* Carousel / Selection */}
            <View style={styles.bottomSection}>
                <View style={styles.carouselContainer}>
                    {AVATARS.map((avatar) => (
                        <TouchableOpacity
                            key={avatar.id}
                            onPress={() => setSelectedId(avatar.id as 'riley' | 'casey')}
                            activeOpacity={0.8}
                        >
                            <View style={[
                                styles.smallAvatar,
                                selectedId === avatar.id ? styles.activeAvatar : { opacity: 0.5 }
                            ]}>
                                <RileyAvatar mascot={avatar.id as 'riley' | 'casey'} emotion="neutral" size={selectedId === avatar.id ? 60 : 50} animate={false} />
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Slider Button */}
                <TouchableOpacity
                    style={styles.sliderButton}
                    onPress={handleContinue}
                    activeOpacity={0.8}
                >
                    <View style={styles.sliderIconContainer}>
                        <Ionicons name="chevron-forward" size={24} color="#4A4E69" />
                    </View>
                    <Text style={styles.sliderText}>Start with {selectedId === 'riley' ? 'Riley' : 'Casey'}</Text>
                </TouchableOpacity>
            </View>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        alignItems: 'center',
        marginTop: 20,
    },
    pillContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.5)',
    },
    pillText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#4A4E69',
    },
    mainContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    largeAvatarContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 30,
        position: 'relative',
    },
    avatarBackdrop: {
        position: 'absolute',
        width: 300,
        height: 300,
        borderRadius: 150,
        zIndex: -1,
    },
    infoContainer: {
        alignItems: 'center',
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: '#1A1C24',
        marginBottom: 8,
        letterSpacing: -0.5,
        textTransform: 'capitalize',
    },
    subtitle: {
        fontSize: 16,
        color: '#6B7280',
        fontWeight: '500',
        letterSpacing: 0.2,
    },
    bottomSection: {
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    carouselContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 30,
        marginBottom: 40,
    },
    smallAvatar: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    activeAvatar: {
        transform: [{ scale: 1.1 }],
        borderWidth: 2,
        borderColor: '#4A4E69',
        borderRadius: 40,
        padding: 2,
        backgroundColor: '#FFFFFF',
    },
    sliderButton: {
        backgroundColor: '#FFFFFF',
        height: 64,
        borderRadius: 32,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        shadowColor: 'rgba(74, 78, 105, 0.2)',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 1,
        shadowRadius: 24,
        elevation: 8,
    },
    sliderIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#F0F2F5',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    sliderText: {
        flex: 1,
        fontSize: 18,
        fontWeight: '600',
        color: '#1A1C24',
        textAlign: 'center',
        paddingRight: 56,
    },
});
