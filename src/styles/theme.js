export const theme = {
    colors: {
        primary: '#6B9BD1',
        calmGreen: '#81C784',
        warmPurple: '#9575CD',
        softCoral: '#FF8A80',
        background: '#F8F8F6',
        cardBackground: '#FFFFFF',
        textPrimary: '#2C2C2C',
        textSecondary: '#757575',
    },

    typography: {
        headerSize: 26,
        bodySize: 16,
        avatarSpeechSize: 18,
        buttonSize: 16,
        smallSize: 14,
        fontFamily: 'System',
        fontFamilyBold: 'System',
    },

    spacing: {
        xs: 8,
        sm: 12,
        md: 16,
        lg: 24,
        xl: 32,
        xxl: 48,
    },

    borderRadius: {
        card: 16,
        button: 24,
        avatar: 999,
        pill: 999,
    },

    shadows: {
        card: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.08,
            shadowRadius: 8,
            elevation: 3,
        },
    },

    animations: {
        expressionChange: 400,
        screenTransition: 300,
        buttonPress: 150,
        breathing: 4000,
        blinkDuration: 200,
        blinkIntervalMin: 3000,
        blinkIntervalMax: 6000,
        confetti: 2000,
    },
};
