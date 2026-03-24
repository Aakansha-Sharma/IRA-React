import { clearAllData, exportData, getAppStats, getPreferences, getUserProfile, savePreferences } from '@/src/services/DataManager';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSession } from '../ctx/ctx';

export default function SettingsScreen() {
    const [userName, setUserName] = useState('');
    const [totalCheckIns, setTotalCheckIns] = useState(0);
    const [longestStreak, setLongestStreak] = useState(0);
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const router = useRouter();
    const { signOut } = useSession();

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        const profile = await getUserProfile();
        if (profile) {
            setUserName(profile.name || '');
        }

        const stats = await getAppStats();
        setTotalCheckIns(stats.totalCheckIns);
        setLongestStreak(stats.longestStreak);

        const prefs = await getPreferences();
        setNotificationsEnabled(prefs.notificationsEnabled);
    };

    const handleToggleNotifications = async () => {
        const newValue = !notificationsEnabled;
        setNotificationsEnabled(newValue);

        const prefs = await getPreferences();
        await savePreferences({ ...prefs, notificationsEnabled: newValue });
    };

    const handleExportData = async () => {
        const data = await exportData();
        if (data) {
            Alert.alert(
                'Data Export',
                `Your data has been prepared for export.\n\nTotal check-ins: ${data.checkIns.length}\nChat messages: ${data.chatHistory.length}`,
                [{ text: 'OK' }]
            );
        }
    };

    const handleLogout = () => {
        Alert.alert(
            'Log Out',
            'Are you sure you want to log out? This will reset your session.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Log Out',
                    style: 'destructive',
                    onPress: async () => {
                        signOut();
                        // Navigation handled by layout
                    },
                },
            ]
        );
    };

    const handleClearData = () => {
        Alert.alert(
            'Clear All Data',
            'This will delete all your check-ins, chat history, and settings. This action cannot be undone.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Clear All Data',
                    style: 'destructive',
                    onPress: async () => {
                        const success = await clearAllData();
                        if (success) {
                            Alert.alert(
                                'Data Cleared',
                                'All your data has been deleted. The app will now restart.',
                                [
                                    {
                                        text: 'OK',
                                        onPress: () => router.replace('/onboarding/welcome'),
                                    },
                                ]
                            );
                        }
                    },
                },
            ]
        );
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            {/* Profile Section */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Profile</Text>

                <View style={styles.profileCard}>
                    <View style={styles.avatarContainer}>
                        <Text style={styles.avatarEmoji}>😊</Text>
                    </View>
                    <Text style={styles.profileName}>{userName}</Text>
                    <TouchableOpacity style={styles.editButton}>
                        <Text style={styles.editButtonText}>Edit Profile</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Statistics */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Your Progress</Text>

                <View style={styles.statsGrid}>
                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>{totalCheckIns}</Text>
                        <Text style={styles.statLabel}>Total Check-Ins</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>{longestStreak}</Text>
                        <Text style={styles.statLabel}>Longest Streak</Text>
                    </View>
                </View>
            </View>

            {/* Preferences */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Preferences</Text>

                <View style={styles.settingCard}>
                    <View style={styles.settingRow}>
                        <View style={styles.settingInfo}>
                            <Text style={styles.settingLabel}>Daily Reminders</Text>
                            <Text style={styles.settingDescription}>Get reminded to check in</Text>
                        </View>
                        <TouchableOpacity
                            style={[styles.toggle, notificationsEnabled && styles.toggleActive]}
                            onPress={handleToggleNotifications}
                        >
                            <View style={[styles.toggleThumb, notificationsEnabled && styles.toggleThumbActive]} />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            {/* Data Management */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Data</Text>

                <TouchableOpacity style={styles.actionButton} onPress={handleExportData}>
                    <Text style={styles.actionButtonText}>📤 Export My Data</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.actionButton, styles.dangerButton]} onPress={handleClearData}>
                    <Text style={[styles.actionButtonText, styles.dangerButtonText]}>🗑️ Clear All Data</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.actionButton, styles.logoutButton]} onPress={handleLogout}>
                    <Text style={[styles.actionButtonText, styles.logoutButtonText]}>🚪 Log Out</Text>
                </TouchableOpacity>
            </View>

            {/* About */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>About</Text>

                <View style={styles.aboutCard}>
                    <Text style={styles.aboutText}>IRA - Intelligent Reflective Assistant</Text>
                    <Text style={styles.aboutVersion}>Version 1.0.0</Text>
                    <Text style={styles.aboutPrivacy}>
                        🔒 100% Private - All data stays on your device
                    </Text>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F8F6',
    },
    contentContainer: {
        padding: 24,
        paddingBottom: 40,
    },
    section: {
        marginBottom: 32,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#2C2C2C',
        marginBottom: 16,
    },
    profileCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 24,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    avatarContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#F8F8F6',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatarEmoji: {
        fontSize: 50,
    },
    profileName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2C2C2C',
        marginBottom: 16,
    },
    editButton: {
        paddingVertical: 8,
        paddingHorizontal: 20,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#6B9BD1',
    },
    editButtonText: {
        fontSize: 16,
        color: '#6B9BD1',
        fontWeight: '500',
    },
    statsGrid: {
        flexDirection: 'row',
        gap: 12,
    },
    statCard: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    statValue: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#6B9BD1',
        marginBottom: 8,
    },
    statLabel: {
        fontSize: 14,
        color: '#757575',
        textAlign: 'center',
    },
    settingCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    settingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    settingInfo: {
        flex: 1,
    },
    settingLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2C2C2C',
        marginBottom: 4,
    },
    settingDescription: {
        fontSize: 14,
        color: '#757575',
    },
    toggle: {
        width: 56,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#E0E0E0',
        padding: 4,
        justifyContent: 'center',
    },
    toggleActive: {
        backgroundColor: '#6B9BD1',
    },
    toggleThumb: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#FFFFFF',
    },
    toggleThumbActive: {
        alignSelf: 'flex-end',
    },
    actionButton: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 18,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    actionButtonText: {
        fontSize: 16,
        color: '#2C2C2C',
        fontWeight: '500',
        textAlign: 'center',
    },
    dangerButton: {
        borderWidth: 1,
        borderColor: '#FF8A80',
    },
    dangerButtonText: {
        color: '#FF8A80',
    },
    logoutButton: {
        backgroundColor: '#F5F5F5',
        marginTop: 8,
    },
    logoutButtonText: {
        color: '#757575',
    },
    aboutCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    aboutText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2C2C2C',
        marginBottom: 8,
    },
    aboutVersion: {
        fontSize: 14,
        color: '#757575',
        marginBottom: 16,
    },
    aboutPrivacy: {
        fontSize: 14,
        color: '#6B9BD1',
        textAlign: 'center',
    },
});
