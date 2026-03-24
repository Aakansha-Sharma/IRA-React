import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage Keys
const KEYS = {
    USER_PROFILE: 'userProfile',
    CHECK_INS: 'checkIns',
    CHAT_HISTORY: 'chatHistory',
    PREFERENCES: 'preferences',
    APP_STATS: 'appStats',
};

// User Profile
export const getUserProfile = async () => {
    try {
        const data = await AsyncStorage.getItem(KEYS.USER_PROFILE);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Error getting user profile:', error);
        return null;
    }
};

export const saveUserProfile = async (profile: any) => {
    try {
        await AsyncStorage.setItem(KEYS.USER_PROFILE, JSON.stringify(profile));
    } catch (error) {
        console.error('Error saving user profile:', error);
    }
};

// Check-Ins
export const getCheckIns = async () => {
    try {
        const data = await AsyncStorage.getItem(KEYS.CHECK_INS);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Error getting check-ins:', error);
        return [];
    }
};

export const saveCheckIn = async (checkIn: any) => {
    try {
        const checkIns = await getCheckIns();
        const today = new Date().toISOString().split('T')[0];

        // Remove existing check-in for today if any
        const filtered = checkIns.filter((c: any) =>
            new Date(c.date).toISOString().split('T')[0] !== today
        );

        // Add new check-in
        filtered.push({
            ...checkIn,
            date: new Date().toISOString(),
            id: Date.now(),
        });

        await AsyncStorage.setItem(KEYS.CHECK_INS, JSON.stringify(filtered));

        // Update app stats
        await updateAppStats();

        return true;
    } catch (error) {
        console.error('Error saving check-in:', error);
        return false;
    }
};

export const getTodayCheckIn = async () => {
    try {
        const checkIns = await getCheckIns();
        const today = new Date().toISOString().split('T')[0];
        return checkIns.find((c: any) =>
            new Date(c.date).toISOString().split('T')[0] === today
        );
    } catch (error) {
        console.error('Error getting today check-in:', error);
        return null;
    }
};

export const getLastNCheckIns = async (n: number) => {
    try {
        const checkIns = await getCheckIns();
        return checkIns.slice(-n).reverse();
    } catch (error) {
        console.error('Error getting last N check-ins:', error);
        return [];
    }
};

// Chat History
export const getChatHistory = async () => {
    try {
        const data = await AsyncStorage.getItem(KEYS.CHAT_HISTORY);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Error getting chat history:', error);
        return [];
    }
};

export const saveChatMessage = async (message: any) => {
    try {
        const history = await getChatHistory();
        history.push({
            ...message,
            timestamp: new Date().toISOString(),
        });

        // Keep only last 100 messages
        const trimmed = history.slice(-100);
        await AsyncStorage.setItem(KEYS.CHAT_HISTORY, JSON.stringify(trimmed));
    } catch (error) {
        console.error('Error saving chat message:', error);
    }
};

// Preferences
export const getPreferences = async () => {
    try {
        const data = await AsyncStorage.getItem(KEYS.PREFERENCES);
        return data ? JSON.parse(data) : {
            notificationsEnabled: true,
            notificationTime: '09:00',
            darkMode: false,
        };
    } catch (error) {
        console.error('Error getting preferences:', error);
        return {
            notificationsEnabled: true,
            notificationTime: '09:00',
            darkMode: false,
        };
    }
};

export const savePreferences = async (preferences: any) => {
    try {
        await AsyncStorage.setItem(KEYS.PREFERENCES, JSON.stringify(preferences));
    } catch (error) {
        console.error('Error saving preferences:', error);
    }
};

// App Statistics
export const getAppStats = async () => {
    try {
        const data = await AsyncStorage.getItem(KEYS.APP_STATS);
        return data ? JSON.parse(data) : {
            totalCheckIns: 0,
            currentStreak: 0,
            longestStreak: 0,
            lastCheckInDate: null,
        };
    } catch (error) {
        console.error('Error getting app stats:', error);
        return {
            totalCheckIns: 0,
            currentStreak: 0,
            longestStreak: 0,
            lastCheckInDate: null,
        };
    }
};

export const updateAppStats = async () => {
    try {
        const checkIns = await getCheckIns();
        const stats = await getAppStats();

        stats.totalCheckIns = checkIns.length;

        // Calculate streak
        if (checkIns.length > 0) {
            const sortedCheckIns = checkIns.sort((a: any, b: any) =>
                new Date(b.date).getTime() - new Date(a.date).getTime()
            );

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            let currentStreak = 0;
            let longestStreak = 0;
            let tempStreak = 0;
            let lastDate: Date | null = null;

            for (const checkIn of sortedCheckIns) {
                const checkInDate = new Date(checkIn.date);
                checkInDate.setHours(0, 0, 0, 0);

                if (!lastDate) {
                    // First check-in
                    const daysDiff = Math.floor((today.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));
                    if (daysDiff <= 1) {
                        currentStreak = 1;
                        tempStreak = 1;
                    }
                    lastDate = checkInDate;
                } else {
                    const daysDiff = Math.floor((lastDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));
                    if (daysDiff === 1) {
                        tempStreak++;
                        if (currentStreak > 0) currentStreak++;
                    } else {
                        longestStreak = Math.max(longestStreak, tempStreak);
                        tempStreak = 1;
                        currentStreak = 0;
                    }
                    lastDate = checkInDate;
                }
            }

            longestStreak = Math.max(longestStreak, tempStreak, currentStreak);

            stats.currentStreak = currentStreak;
            stats.longestStreak = longestStreak;
            stats.lastCheckInDate = sortedCheckIns[0].date;
        }

        await AsyncStorage.setItem(KEYS.APP_STATS, JSON.stringify(stats));
        return stats;
    } catch (error) {
        console.error('Error updating app stats:', error);
        return null;
    }
};

// Data Export
export const exportData = async () => {
    try {
        const profile = await getUserProfile();
        const checkIns = await getCheckIns();
        const chatHistory = await getChatHistory();
        const preferences = await getPreferences();
        const stats = await getAppStats();

        return {
            profile,
            checkIns,
            chatHistory,
            preferences,
            stats,
            exportDate: new Date().toISOString(),
        };
    } catch (error) {
        console.error('Error exporting data:', error);
        return null;
    }
};

// Clear All Data
export const clearAllData = async () => {
    try {
        await AsyncStorage.multiRemove([
            KEYS.USER_PROFILE,
            KEYS.CHECK_INS,
            KEYS.CHAT_HISTORY,
            KEYS.PREFERENCES,
            KEYS.APP_STATS,
        ]);
        return true;
    } catch (error) {
        console.error('Error clearing data:', error);
        return false;
    }
};
