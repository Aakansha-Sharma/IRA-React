export type RileyMood = 'happy' | 'sad' | 'neutral' | 'excited' | 'surprised' | 'angry' | 'confused' | 'calm';

export const RILEY_RESPONSES = {
    // Check-in responses based on user's selected mood
    checkIn: {
        happy: [
            "That's wonderful! Your happiness brightens my day! 😊",
            "I love seeing you happy! Tell me more!",
            "Your positive energy is amazing! ✨",
            "This makes me so happy too! Keep shining!"
        ],
        sad: [
            "I'm here for you. Want to talk about it? 💙",
            "It's okay to feel this way. I'm listening.",
            "You're not alone. I'm right here with you.",
            "Take your time. I'm here whenever you need me."
        ],
        neutral: [
            "How's your day going so far?",
            "I'm here if you want to chat about anything.",
            "Just checking in... how are you feeling?",
            "Tell me what's on your mind."
        ],
        excited: [
            "Wow! What's got you so excited?! 🎉",
            "Your energy is contagious! Tell me everything!",
            "This is amazing! I'm excited too!",
            "I can feel your excitement from here! ⚡"
        ],
        surprised: [
            "Oh! What surprised you?",
            "Tell me what happened!",
            "I'm curious! What's going on?",
            "Surprise can be good or bad... which is it?"
        ],
        angry: [
            "I can see you're upset. Let's talk about it.",
            "It's okay to feel angry. I'm here to listen.",
            "Take a deep breath. I'm here for you.",
            "Want to tell me what's bothering you?"
        ],
        confused: [
            "Feeling confused? Let's figure this out together.",
            "It's okay to not have all the answers.",
            "Talk to me. Maybe I can help clarify things.",
            "Confusion is just clarity waiting to happen."
        ],
        calm: [
            "I love this peaceful energy! 🌸",
            "Feeling calm is so important. Enjoy this moment.",
            "Your calmness is beautiful.",
            "Peace looks good on you!"
        ]
    },

    // Time-based greetings
    greeting: {
        morning: [
            "Good morning! Ready for a great day? ☀️",
            "Morning! How are you feeling today?",
            "Rise and shine! Let's make today amazing!",
            "Good morning! I'm so glad to see you!"
        ],
        afternoon: [
            "Good afternoon! How's your day going?",
            "Hey there! Hope your day is treating you well!",
            "Afternoon check-in! How are you feeling?",
            "Hi! What's happening this afternoon?"
        ],
        evening: [
            "Good evening! How was your day?",
            "Evening! Time to unwind and reflect.",
            "Hey! Let's talk about your day.",
            "Good evening! Ready to relax?"
        ],
        night: [
            "Still up? How are you doing?",
            "Late night thoughts? I'm here to listen.",
            "Can't sleep? Let's chat.",
            "Night owl! What's on your mind?"
        ]
    },

    // Streak celebration messages
    streak: {
        milestone: [
            "🎉 {days} days streak! You're absolutely amazing!",
            "Wow! {days} days in a row! I'm so proud of you!",
            "Incredible! {days} days of consistency! 🌟",
            "{days} days! You're building such great habits!"
        ],
        encouragement: [
            "Keep it up! You're doing great! 💪",
            "I'm so proud of your consistency!",
            "Every day counts! You're amazing!",
            "Your dedication inspires me! ✨"
        ],
        broken: [
            "That's okay! Every day is a fresh start.",
            "Don't worry! What matters is that you're here now.",
            "No streak is ever truly broken. You're still growing!",
            "I'm just happy to see you! Let's start fresh! 💙"
        ]
    },

    // Random encouraging messages for home screen
    homeScreen: [
        "I'm here for you today. 💙",
        "You've got this!",
        "Remember, you're doing better than you think!",
        "I believe in you! ✨",
        "One step at a time. You're amazing!",
        "Your mental health matters. I'm proud of you!",
        "Taking care of yourself is brave. 💪",
        "You're stronger than you know!"
    ],

    // Chat screen presence
    chat: {
        listening: [
            "I'm here to listen... 👂",
            "Tell me everything.",
            "I'm all ears!",
            "What's on your mind?"
        ],
        thinking: [
            "Hmm, let me think about that...",
            "That's interesting...",
            "I hear you...",
            "Tell me more..."
        ]
    },

    // After check-in save
    checkInComplete: [
        "Thanks for sharing! See you tomorrow! 💙",
        "I appreciate you opening up to me!",
        "Your honesty means everything. Take care! ✨",
        "Thank you! I'll be here whenever you need me!"
    ],

    // Recommendations based on mood
    recommendations: {
        happy: {
            text: "That's awesome! Spread the joy—maybe text a friend you haven't spoken to in a while?",
            action: "Share the Love",
            route: null, // Could utilize system share or just be a tip
            icon: "heart"
        },
        excited: {
            text: "Ride this wave! It's a great time to tackle that project you've been putting off.",
            action: "Let's Go!",
            route: null,
            icon: "flash"
        },
        calm: {
            text: "This peace is precious. Why not capture your thoughts in the journal?",
            action: "Open Journal",
            route: "/journal",
            icon: "book"
        },
        neutral: {
            text: "A balanced day is a good day. Want to take a moment to breathe?",
            action: "Breathe",
            route: "/breathe",
            icon: "leaf"
        },
        sad: {
            text: "I'm sending you a big hug. Let's take a few deep breaths together.",
            action: "Start Breathing",
            route: "/breathe",
            icon: "rainy"
        },
        angry: {
            text: "It's okay to feel fire. Let's cool down with some 4-7-8 breathing.",
            action: "Cool Down",
            route: "/breathe",
            icon: "thermometer"
        },
        surprised: {
            text: "Life is full of surprises! Want to write down what happened?",
            action: "Journal It",
            route: "/journal",
            icon: "create"
        },
        confused: {
            text: "Clarity will come. A short meditation might help clear the fog.",
            action: "Breathe & Focus",
            route: "/breathe",
            icon: "compass"
        }
    }
};

// Helper function to get random response from array
export const getRandomResponse = (responses: string[]): string => {
    return responses[Math.floor(Math.random() * responses.length)];
};

// Helper function to get greeting based on time of day
export const getTimeBasedGreeting = (): string => {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 12) {
        return getRandomResponse(RILEY_RESPONSES.greeting.morning);
    } else if (hour >= 12 && hour < 17) {
        return getRandomResponse(RILEY_RESPONSES.greeting.afternoon);
    } else if (hour >= 17 && hour < 22) {
        return getRandomResponse(RILEY_RESPONSES.greeting.evening);
    } else {
        return getRandomResponse(RILEY_RESPONSES.greeting.night);
    }
};

// Helper function to get check-in response based on mood
export const getCheckInResponse = (mood: RileyMood): string => {
    return getRandomResponse(RILEY_RESPONSES.checkIn[mood]);
};

// Helper function to get streak message
export const getStreakMessage = (days: number): string => {
    if (days >= 7) {
        return getRandomResponse(RILEY_RESPONSES.streak.milestone).replace('{days}', days.toString());
    } else if (days > 0) {
        return getRandomResponse(RILEY_RESPONSES.streak.encouragement);
    } else {
        return getRandomResponse(RILEY_RESPONSES.streak.broken);
    }
};
