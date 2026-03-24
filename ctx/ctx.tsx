import React from 'react';
import { useStorageState } from './useStorageState';

const AuthContext = React.createContext<{
    signIn: () => void;
    signOut: () => void;
    completeOnboarding: () => void;
    session?: string | null;
    isLoading: boolean;
    onboardingComplete: boolean;
    mascot: 'riley' | 'casey';
    setMascot: (mascot: 'riley' | 'casey') => void;
}>({
    signIn: () => null,
    signOut: () => null,
    completeOnboarding: () => null,
    session: null,
    isLoading: false,
    onboardingComplete: false,
    mascot: 'riley',
    setMascot: () => null,
});

// This hook can be used to access the user info.
export function useSession() {
    const value = React.useContext(AuthContext);
    if (process.env.NODE_ENV !== 'production') {
        if (!value) {
            throw new Error('useSession must be wrapped in a <SessionProvider />');
        }
    }

    return value;
}

export function SessionProvider(props: React.PropsWithChildren) {
    const [[isLoading, session], setSession] = useStorageState('userToken');
    const [[isLoadingProfile, userProfile], setUserProfile] = useStorageState('userProfile');
    const [[isLoadingMascot, mascot], setMascot] = useStorageState('mascot');

    let onboardingComplete = false;
    try {
        if (userProfile) {
            const profile = JSON.parse(userProfile);
            onboardingComplete = !!profile.onboardingComplete;
        }
    } catch (e) {
        // ignore
    }

    return (
        <AuthContext.Provider
            value={{
                signIn: () => {
                    // Perform sign-in logic here
                    setSession('dummy-auth-token');
                },
                signOut: () => {
                    setSession(null);
                    setUserProfile(null);
                },
                completeOnboarding: () => {
                    if (userProfile) {
                        try {
                            const profile = JSON.parse(userProfile);
                            profile.onboardingComplete = true;
                            setUserProfile(JSON.stringify(profile));
                        } catch (e) {
                            setUserProfile(JSON.stringify({ onboardingComplete: true }));
                        }
                    } else {
                        setUserProfile(JSON.stringify({ onboardingComplete: true }));
                    }
                },
                session,
                isLoading: isLoading || isLoadingProfile,
                onboardingComplete,
                mascot: (mascot as 'riley' | 'casey') || 'riley',
                setMascot: (m) => setMascot(m),
            }}>
            {props.children}
        </AuthContext.Provider>
    );
}
