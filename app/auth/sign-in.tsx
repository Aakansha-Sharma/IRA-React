import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSession } from '../../ctx/ctx';

export default function SignInScreen() {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const { signIn } = useSession();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLogin, setIsLogin] = useState(true);

    const handleAuth = async () => {
        if (!email || !password || (!isLogin && !name)) {
            alert('Please fill in all fields');
            return;
        }

        // Mock Authentication
        try {
            // Save user session
            const userProfile = {
                name: name || 'Friend', // Use entered name or fallback
                email,
                id: 'user_' + Date.now(),
            };

            // Call context signIn
            signIn();

            // Save profile separately for now (context handles token)
            // Ideally context should handle profile too, but for speed we'll do hybrid
            const AsyncStorage = (await import('@react-native-async-storage/async-storage')).default;

            // Always save profile to ensure we have the name
            await AsyncStorage.setItem('userProfile', JSON.stringify(userProfile));

            // Navigate to next step
            // Login -> Home (if onboarding done) or Avatar? 
            // Signup -> Avatar Selection

            // For simplicity in this flow: Always go to Avatar Selection on Signup, Home on Login if ready
            if (isLogin) {
                const hasSelectedAvatar = await AsyncStorage.getItem('selectedAvatarId');
                if (hasSelectedAvatar) {
                    router.replace('/(tabs)');
                } else {
                    router.replace('/onboarding/avatar-selection');
                }
            } else {
                router.replace('/onboarding/avatar-selection');
            }

        } catch (error) {
            console.error('Auth error:', error);
        }
    };

    return (
        <KeyboardAvoidingView
            style={[styles.container, { paddingTop: insets.top }]}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.title}>IRA</Text>
                    <Text style={styles.subtitle}>Your Intelligent Reflective Assistant</Text>
                </View>

                <View style={styles.form}>
                    <Text style={styles.formTitle}>{isLogin ? 'Welcome Back' : 'Create Account'}</Text>

                    {/* Always show Name input for this local demo so we can capture it */}
                    <TextInput
                        style={styles.input}
                        placeholder="Your Name (what should I call you?)"
                        placeholderTextColor="#A0A0A0"
                        value={name}
                        onChangeText={setName}
                        returnKeyType="next"
                        onSubmitEditing={() => {
                            // Focus next input (email)
                        }}
                        blurOnSubmit={false}
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="Email Address"
                        placeholderTextColor="#A0A0A0"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        returnKeyType="next"
                        onSubmitEditing={() => {
                            // Focus next input (password)
                        }}
                        blurOnSubmit={false}
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="Password"
                        placeholderTextColor="#A0A0A0"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        returnKeyType="go"
                        onSubmitEditing={handleAuth}
                    />

                    <TouchableOpacity style={styles.button} onPress={handleAuth}>
                        <Text style={styles.buttonText}>{isLogin ? 'Enter' : 'Create Account'}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => setIsLogin(!isLogin)} style={styles.switchButton}>
                        <Text style={styles.switchText}>
                            {isLogin ? "New here? Create Account" : 'Have an account? Log In'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F8F6',
    },
    content: {
        flex: 1,
        padding: 24,
        justifyContent: 'center',
    },
    header: {
        alignItems: 'center',
        marginBottom: 48,
    },
    title: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#6B9BD1',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#757575',
        textAlign: 'center',
    },
    form: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
    },
    formTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2D3142',
        marginBottom: 24,
        textAlign: 'center',
    },
    input: {
        backgroundColor: '#F8F8F6',
        borderRadius: 12,
        padding: 16,
        fontSize: 16,
        color: '#2D3142',
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    button: {
        backgroundColor: '#6B9BD1',
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: 'center',
        marginTop: 8,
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
    switchButton: {
        marginTop: 24,
        alignItems: 'center',
    },
    switchText: {
        fontSize: 14,
        color: '#757575',
    },
});
