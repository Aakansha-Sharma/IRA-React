// Response library with 50+ preset responses
export const RESPONSES = {
    supportive: [
        "I'm here for you.",
        "You're doing great.",
        "It's okay to feel this way.",
        "Take your time.",
        "I believe in you.",
    ],
    encouraging: [
        "You've got this!",
        "Keep going, you're making progress!",
        "Every small step counts!",
        "I'm proud of you!",
        "You're stronger than you think!",
    ],
    celebration: [
        "That's wonderful! 🌟",
        "Amazing! I'm so happy for you!",
        "You should be proud!",
        "That's fantastic news!",
        "Celebrate this win!",
    ],
    tips: [
        "Try the 5-4-3-2-1 grounding technique: Name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, and 1 you taste.",
        "Take a 10-minute walk outside. Fresh air and movement can help shift your mood.",
        "Write down 3 things you're grateful for today, no matter how small.",
        "Practice deep breathing: Inhale for 4, hold for 4, exhale for 4.",
        "Reach out to someone you trust. Connection helps.",
        "Do something creative - draw, write, or make music.",
        "Set one small, achievable goal for today.",
        "Take a break from screens for 15 minutes.",
    ],
    greeting: [
        "Hi! How can I support you today?",
        "Hello! I'm here to listen.",
        "Hey there! What's on your mind?",
        "Hi! How are you feeling?",
    ],
};

// Conversation flows
export const CONVERSATION_FLOWS = {
    stressed: [
        "I hear you. Stress can feel overwhelming.",
        "Let's take a breath together. Ready?",
        "Breathe in... 2... 3... 4...",
        "Hold... 2... 3... 4...",
        "Breathe out... 2... 3... 4...",
        "How do you feel now?",
    ],
    good: [
        "That's wonderful! 🌟",
        "I'm so happy for you!",
        "What's going well today?",
    ],
    help: [
        "I'm here for you.",
        "Let me look at your recent check-ins...",
        "Based on your patterns, I have some suggestions.",
    ],
    tip: [
        "Here's something that might help:",
    ],
    breathing: [
        "Let's do a breathing exercise together.",
        "Find a comfortable position.",
        "Breathe in slowly... 2... 3... 4...",
        "Hold your breath... 2... 3... 4...",
        "Breathe out slowly... 2... 3... 4...",
        "Let's do that 2 more times.",
        "Great job! How do you feel?",
    ],
};

export const getRandomResponse = (category: keyof typeof RESPONSES) => {
    const responses = RESPONSES[category];
    return responses[Math.floor(Math.random() * responses.length)];
};

export const getGreeting = () => {
    return getRandomResponse('greeting');
};

export const getConversationFlow = (flowType: keyof typeof CONVERSATION_FLOWS) => {
    return CONVERSATION_FLOWS[flowType];
};

export const getPersonalizedResponse = (text: string, userName: string = 'there') => {
    const lowerText = text.toLowerCase();

    // CRISIS DETECTION - Immediate priority
    if (lowerText.match(/suicid|kill myself|end my life|want to die|hurt myself|self harm|cut myself|no reason to live/)) {
        return `${userName}, I'm really concerned about you. Please reach out to a crisis counselor immediately:\n\n🆘 National Suicide Prevention Lifeline: 988\n🆘 Crisis Text Line: Text HOME to 741741\n\nYou matter, and help is available 24/7.`;
    }

    // Greetings - Warm and inviting
    if (lowerText.match(/^(hi|hello|hey|sup|yo|greetings)$/)) {
        return `Hey ${userName}! I'm here to listen and support you. What's on your mind today?`;
    }

    // Stress/Anxiety/Overwhelm - CBT: Identify thoughts and feelings
    if (lowerText.match(/stress|anxious|anxiety|overwhelm|panic|worried|nervous/)) {
        const responses = [
            `That sounds really challenging, ${userName}. When you notice these feelings, what thoughts tend to come up for you?`,
            `I hear you, ${userName}. Stress can feel heavy. What specific situation is weighing on you most right now?`,
            `It makes sense you'd feel overwhelmed, ${userName}. Can you tell me what's triggering these feelings?`,
            `${userName}, anxiety can be tough. What do you notice happening in your body when you feel this way?`,
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    // Sadness/Depression - CBT: Explore patterns and validate
    if (lowerText.match(/sad|depressed|down|low|lonely|empty|hopeless|worthless/)) {
        const responses = [
            `I'm here with you, ${userName}. When did you first notice feeling this way? Has anything changed recently?`,
            `Your feelings are valid, ${userName}. What thoughts go through your mind when you feel low like this?`,
            `That sounds really hard, ${userName}. Have you noticed any patterns in when these feelings show up?`,
            `I hear you, ${userName}. What would you say to a friend who felt this way?`,
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    // Anger/Frustration - CBT: Identify triggers and thoughts
    if (lowerText.match(/angry|mad|frustrated|annoyed|irritated|furious|rage/)) {
        const responses = [
            `That frustration is real, ${userName}. What happened that made you feel this way?`,
            `I hear your anger, ${userName}. What thoughts are going through your mind about this situation?`,
            `It makes sense you'd feel frustrated, ${userName}. What do you think this situation says to you?`,
            `${userName}, anger often points to something important. What feels unfair or wrong about this?`,
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    // Positive emotions - Reinforce and explore
    if (lowerText.match(/good|great|happy|better|amazing|wonderful|fantastic|excited|proud/)) {
        const responses = [
            `That's wonderful, ${userName}! What contributed to you feeling this way?`,
            `I love hearing this, ${userName}! What made today different or special?`,
            `That's fantastic, ${userName}! How can you create more moments like this?`,
            `So glad to hear it, ${userName}! What are you most proud of right now?`,
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    // Asking for help/advice - CBT: Collaborative problem-solving
    if (lowerText.match(/help|advice|what should|suggest|don't know what to do|stuck/)) {
        const responses = [
            `I'm here to help, ${userName}. What have you already tried, and what happened?`,
            `Let's work through this together, ${userName}. What would your ideal outcome look like?`,
            `I'd like to understand more, ${userName}. What's making this situation difficult for you?`,
            `${userName}, you're not alone in this. What options have you considered so far?`,
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    // Gratitude - Acknowledge and encourage
    if (lowerText.match(/thank|thanks|appreciate|grateful|helped/)) {
        const responses = [
            `You're so welcome, ${userName}. I'm glad I could support you. How are you feeling now?`,
            `Anytime, ${userName}. Remember, you're doing the work—I'm just here to listen.`,
            `Of course, ${userName}. What's one thing you learned about yourself today?`,
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    // Tired/Exhausted - Explore self-care and boundaries
    if (lowerText.match(/tired|exhausted|drained|burnout|worn out|fatigue|can't sleep/)) {
        const responses = [
            `That sounds exhausting, ${userName}. What's been demanding most of your energy lately?`,
            `Burnout is real, ${userName}. When was the last time you did something just for yourself?`,
            `I hear you, ${userName}. What would rest look like for you right now?`,
            `${userName}, your body is telling you something. What boundaries might you need to set?`,
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    // Self-doubt/Negative self-talk - CBT: Challenge cognitive distortions
    if (lowerText.match(/not good enough|failure|can't do|always mess up|never work|stupid|useless/)) {
        const responses = [
            `${userName}, I notice you're being hard on yourself. What evidence do you have for and against that thought?`,
            `That's a tough thought, ${userName}. Is this how you'd talk to someone you care about?`,
            `I hear you, ${userName}. What would a more balanced way of looking at this be?`,
            `${userName}, our thoughts aren't always facts. What might be a different perspective here?`,
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    // Questions about the chatbot
    if (lowerText.match(/who are you|what are you|your name|are you real|are you a bot/)) {
        return `I'm your AI mental health companion, ${userName}. I use active listening and reflection to help you explore your thoughts and feelings. I'm not a therapist, but I'm here to support you.`;
    }

    // Default responses - Active listening and open-ended questions
    const defaultResponses = [
        `I'm listening, ${userName}. Can you tell me more about what you're experiencing?`,
        `That's important, ${userName}. How does that make you feel?`,
        `I hear you, ${userName}. What thoughts come up when you think about this?`,
        `${userName}, help me understand. What's the hardest part about this for you?`,
        `Thanks for sharing, ${userName}. What do you need most right now?`,
        `I'm here for you, ${userName}. What would help you feel even a little bit better?`,
    ];
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
};


