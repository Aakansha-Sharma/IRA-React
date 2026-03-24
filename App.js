import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { getUserProfile, initializeSampleData } from './src/services/DataManager';
import { sampleCheckIns } from './src/utils/sampleData';

export default function App() {
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        initializeApp();
    }, []);

    const initializeApp = async () => {
        try {
            // Check if user profile exists
            const profile = await getUserProfile();

            // If no profile, initialize with sample data for demo
            if (!profile) {
                await initializeSampleData(sampleCheckIns);
            }

            setIsReady(true);
        } catch (error) {
            console.error('Error initializing app:', error);
            setIsReady(true);
        }
    };

    if (!isReady) {
        return null; // Could add a splash screen here
    }

    return (
        <SafeAreaProvider>
            <AppNavigator />
            <StatusBar style="auto" />
        </SafeAreaProvider>
    );
}
