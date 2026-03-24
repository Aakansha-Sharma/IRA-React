// Avatar metadata and configuration
export const AVATAR_BASES = [
    {
        id: 1,
        name: 'Warm Professional',
        gender: 'male',
        description: 'Professional, caring, trustworthy',
        baseImage: 'male_1',
    },
    {
        id: 2,
        name: 'Calm Friend',
        gender: 'male',
        description: 'Friendly, approachable, relaxed',
        baseImage: 'male_2',
    },
    {
        id: 3,
        name: 'Supportive Guide',
        gender: 'male',
        description: 'Kind, supportive, professional',
        baseImage: 'male_3',
    },
    {
        id: 4,
        name: 'Empathetic Professional',
        gender: 'female',
        description: 'Compassionate, warm, caring',
        baseImage: 'female_1',
    },
    {
        id: 5,
        name: 'Friendly Companion',
        gender: 'female',
        description: 'Welcoming, encouraging, warm',
        baseImage: 'female_2',
    },
    {
        id: 6,
        name: 'Calm Counselor',
        gender: 'female',
        description: 'Peaceful, serene, calming',
        baseImage: 'female_3',
    },
];

export const EXPRESSIONS = {
    NEUTRAL: 'neutral',
    HAPPY: 'happy',
    VERY_HAPPY: 'very_happy',
    CONCERNED: 'concerned',
    LISTENING: 'listening',
    THINKING: 'thinking',
    ENCOURAGING: 'encouraging',
    CELEBRATING: 'celebrating',
};

export const CUSTOMIZATION_OPTIONS = {
    skinTones: [
        { id: 1, name: 'Very Fair', filter: 'brightness(1.15)' },
        { id: 2, name: 'Fair', filter: 'brightness(1.08)' },
        { id: 3, name: 'Light-Medium', filter: 'brightness(1.0)' },
        { id: 4, name: 'Medium', filter: 'brightness(0.92)' },
        { id: 5, name: 'Medium-Deep', filter: 'brightness(0.85)' },
        { id: 6, name: 'Deep', filter: 'brightness(0.78)' },
    ],

    hairColors: [
        { id: 1, name: 'Black', color: '#1a1a1a' },
        { id: 2, name: 'Dark Brown', color: '#3d2817' },
        { id: 3, name: 'Light Brown', color: '#6f4e37' },
        { id: 4, name: 'Blonde', color: '#daa520' },
        { id: 5, name: 'Gray', color: '#808080' },
    ],

    eyeColors: [
        { id: 1, name: 'Dark Brown', color: '#3d2817' },
        { id: 2, name: 'Light Brown', color: '#8b6914' },
        { id: 3, name: 'Blue', color: '#4682b4' },
        { id: 4, name: 'Green', color: '#2e8b57' },
        { id: 5, name: 'Hazel', color: '#8e7618' },
    ],

    outfitColors: [
        { id: 1, name: 'Blue', color: '#6B9BD1' },
        { id: 2, name: 'Green', color: '#81C784' },
        { id: 3, name: 'Purple', color: '#9575CD' },
        { id: 4, name: 'Pink', color: '#FFB3BA' },
        { id: 5, name: 'Gray', color: '#B0B0B0' },
        { id: 6, name: 'White', color: '#F5F5F5' },
    ],

    glasses: [
        { id: 1, name: 'None', image: null },
        { id: 2, name: 'Black Frames', image: 'glasses_black' },
        { id: 3, name: 'Brown Frames', image: 'glasses_brown' },
        { id: 4, name: 'Round Frames', image: 'glasses_round' },
    ],
};

// Helper function to get avatar image path
export const getAvatarImagePath = (baseImage, expression) => {
    return `../../assets/avatars/${baseImage}_${expression}.png`;
};

// Default customization
export const DEFAULT_CUSTOMIZATION = {
    skinTone: 3,
    hairColor: 2,
    eyeColor: 1,
    outfitColor: 1,
    glasses: 1,
};
