import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
    USER_PROFILE: '@ira_user_profile',
    CHECK_INS: '@ira_check_ins',
    PREFERENCES: '@ira_preferences',
    APP_STATS: '@ira_app_stats',
};

// User Profile Management
export const saveUserProfile = async (profile) => {
    try {
        await AsyncStorage.setItem(KEYS.USER_PROFILE, JSON.stringify(profile));
        return true;
    } catch (error) {
        console.error('Error saving user profile:', error);
        return false;
    }
};

export const getUserProfile = async () => {
    try {
        const data = await AsyncStorage.getItem(KEYS.USER_PROFILE);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Error getting user profile:', error);
        return null;
    }
};

// Check-ins Management
export const saveCheckIn = async (checkIn) => {
    try {
        const existingData = await AsyncStorage.getItem(KEYS.CHECK_INS);
        const checkIns = existingData ? JSON.parse(existingData) : [];

        // Add new check-in
        checkIns.push({
            ...checkIn,
            id: Date.now(),
            timestamp: new Date().toISOString(),
        });

        await AsyncStorage.setItem(KEYS.CHECK_INS, JSON.stringify(checkIns));

        // Update stats
        await updateAppStats();

        return true;
    } catch (error) {
        console.error('Error saving check-in:', error);
        return false;
    }
};

export const getCheckIns = async () => {
    try {
        const data = await AsyncStorage.getItem(KEYS.CHECK_INS);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Error getting check-ins:', error);
        return [];
    }
};

export const getRecentCheckIns = async (days = 7) => {
    try {
        const allCheckIns = await getCheckIns();
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - days);

        return allCheckIns.filter(checkIn =>
            new Date(checkIn.date) >= cutoffDate
        ).sort((a, b) => new Date(b.date) - new Date(a.date));
    } catch (error) {
        console.error('Error getting recent check-ins:', error);
        return [];
    }
};

// Preferences Management
export const savePreferences = async (preferences) => {
    try {
        await AsyncStorage.setItem(KEYS.PREFERENCES, JSON.stringify(preferences));
        return true;
    } catch (error) {
        console.error('Error saving preferences:', error);
        return false;
    }
};

export const getPreferences = async () => {
    try {
        const data = await AsyncStorage.getItem(KEYS.PREFERENCES);
        return data ? JSON.parse(data) : {
            notificationTime: '20:00',
            notificationsEnabled: true,
            darkModeEnabled: false,
            reduceAnimations: false,
        };
    } catch (error) {
        console.error('Error getting preferences:', error);
        return null;
    }
};

// App Statistics
export const updateAppStats = async () => {
    try {
        const checkIns = await getCheckIns();
        const stats = calculateStats(checkIns);
        await AsyncStorage.setItem(KEYS.APP_STATS, JSON.stringify(stats));
        return stats;
    } catch (error) {
        console.error('Error updating app stats:', error);
        return null;
    }
};

export const getAppStats = async () => {
    try {
        const data = await AsyncStorage.getItem(KEYS.APP_STATS);
        if (data) {
            return JSON.parse(data);
        }

        // Calculate if not exists
        return await updateAppStats();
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

// Helper function to calculate stats
const calculateStats = (checkIns) => {
    if (!checkIns || checkIns.length === 0) {
        return {
            totalCheckIns: 0,
            currentStreak: 0,
            longestStreak: 0,
            lastCheckInDate: null,
        };
    }

    const sortedCheckIns = [...checkIns].sort((a, b) =>
        new Date(b.date) - new Date(a.date)
    );

    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 1;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Calculate current streak
    for (let i = 0; i < sortedCheckIns.length; i++) {
        const checkInDate = new Date(sortedCheckIns[i].date);
        checkInDate.setHours(0, 0, 0, 0);

        const daysDiff = Math.floor((today - checkInDate) / (1000 * 60 * 60 * 24));

        if (i === 0 && daysDiff <= 1) {
            currentStreak = 1;
        } else if (currentStreak > 0) {
            const prevDate = new Date(sortedCheckIns[i - 1].date);
            prevDate.setHours(0, 0, 0, 0);
            const diff = Math.floor((prevDate - checkInDate) / (1000 * 60 * 60 * 24));

            if (diff === 1) {
                currentStreak++;
            } else {
                break;
            }
        }
    }

    // Calculate longest streak
    for (let i = 1; i < sortedCheckIns.length; i++) {
        const currentDate = new Date(sortedCheckIns[i - 1].date);
        const prevDate = new Date(sortedCheckIns[i].date);
        currentDate.setHours(0, 0, 0, 0);
        prevDate.setHours(0, 0, 0, 0);

        const diff = Math.floor((currentDate - prevDate) / (1000 * 60 * 60 * 24));

        if (diff === 1) {
            tempStreak++;
        } else {
            longestStreak = Math.max(longestStreak, tempStreak);
            tempStreak = 1;
        }
    }
    longestStreak = Math.max(longestStreak, tempStreak);

    return {
        totalCheckIns: checkIns.length,
        currentStreak,
        longestStreak,
        lastCheckInDate: sortedCheckIns[0].date,
    };
};

// Clear all data
export const clearAllData = async () => {
    try {
        await AsyncStorage.multiRemove([
            KEYS.USER_PROFILE,
            KEYS.CHECK_INS,
            KEYS.PREFERENCES,
            KEYS.APP_STATS,
        ]);
        return true;
    } catch (error) {
        console.error('Error clearing data:', error);
        return false;
    }
};

// Initialize with sample data (for demo)
export const initializeSampleData = async (sampleCheckIns) => {
    try {
        await AsyncStorage.setItem(KEYS.CHECK_INS, JSON.stringify(sampleCheckIns));
        await updateAppStats();
        return true;
    } catch (error) {
        console.error('Error initializing sample data:', error);
        return false;
    }
};
