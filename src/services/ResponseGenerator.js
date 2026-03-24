// IRA Response Library - Context-aware responses with expression mapping

export const RESPONSE_CATEGORIES = {
    SUPPORTIVE: 'supportive',
    ENCOURAGING: 'encouraging',
    INFORMATIVE: 'informative',
    CELEBRATION: 'celebration',
    GREETING: 'greeting',
    BREATHING: 'breathing',
    TIPS: 'tips',
};

export const responses = {
    supportive: [
        { text: "I'm here for you, {name}.", expression: 'concerned' },
        { text: "That sounds really challenging.", expression: 'concerned' },
        { text: "Your feelings are completely valid.", expression: 'listening' },
        { text: "It's okay to have difficult days.", expression: 'concerned' },
        { text: "You're not alone in this.", expression: 'encouraging' },
        { text: "I understand. That must be tough.", expression: 'concerned' },
        { text: "Take all the time you need.", expression: 'listening' },
        { text: "I'm glad you're sharing this with me.", expression: 'listening' },
    ],

    encouraging: [
        { text: "You're doing better than you think!", expression: 'encouraging' },
        { text: "I'm proud of you for checking in.", expression: 'happy' },
        { text: "Small steps lead to big changes.", expression: 'encouraging' },
        { text: "You've got this, {name}!", expression: 'very_happy' },
        { text: "Look how far you've come!", expression: 'encouraging' },
        { text: "Every day is progress.", expression: 'happy' },
        { text: "You're stronger than you know.", expression: 'encouraging' },
        { text: "Keep going, you're doing great!", expression: 'very_happy' },
    ],

    informative: [
        { text: "I noticed a pattern in your check-ins...", expression: 'thinking' },
        { text: "Based on your data, exercise helps your mood.", expression: 'neutral' },
        { text: "Your stress is lower on weekends.", expression: 'thinking' },
        { text: "Social time consistently improves your wellbeing.", expression: 'neutral' },
        { text: "Good sleep is connected to better mood for you.", expression: 'thinking' },
        { text: "Let me show you what I've found.", expression: 'neutral' },
    ],

    celebration: [
        { text: "Amazing! 7 days in a row! 🎉", expression: 'celebrating' },
        { text: "You're on a roll, {name}!", expression: 'very_happy' },
        { text: "That's wonderful progress!", expression: 'celebrating' },
        { text: "I'm so happy for you! 🌟", expression: 'very_happy' },
        { text: "Keep up the great work!", expression: 'celebrating' },
        { text: "Incredible! You're crushing it!", expression: 'very_happy' },
        { text: "Two weeks strong! Keep going! ⭐", expression: 'celebrating' },
        { text: "One month! You're incredible! 🎉", expression: 'celebrating' },
    ],

    greeting: [
        { text: "Good morning, {name}!", expression: 'happy', timeOfDay: 'morning' },
        { text: "Good afternoon, {name}!", expression: 'happy', timeOfDay: 'afternoon' },
        { text: "Good evening, {name}!", expression: 'happy', timeOfDay: 'evening' },
        { text: "Hi {name}! How are you today?", expression: 'happy', timeOfDay: 'any' },
        { text: "Welcome back, {name}!", expression: 'very_happy', timeOfDay: 'any' },
    ],

    breathing: [
        { text: "Let's take a breath together. Ready?", expression: 'concerned' },
        { text: "I hear you, {name}. Let's take a breath together. Ready?", expression: 'concerned' },
        { text: "Let's do this together", expression: 'neutral' },
        { text: "Well done! How do you feel?", expression: 'happy' },
        { text: "Great job! Feeling better?", expression: 'encouraging' },
    ],

    tips: [
        { text: "Try the 5-4-3-2-1 grounding technique", expression: 'thinking' },
        { text: "Journal for 5 minutes about your day", expression: 'neutral' },
        { text: "Call or text someone you care about", expression: 'encouraging' },
        { text: "Take a 10-minute walk outside", expression: 'encouraging' },
        { text: "Do something creative for 15 minutes", expression: 'happy' },
        { text: "Practice gratitude - list 3 good things", expression: 'happy' },
        { text: "Listen to your favorite calming music", expression: 'neutral' },
        { text: "Try a short meditation or breathing exercise", expression: 'neutral' },
    ],
};

// Conversation flows for quick replies
export const conversationFlows = {
    stressed: [
        { text: "I hear you, {name}. Let's take a breath together. Ready?", expression: 'concerned', speaker: 'ira' },
        { text: "Breathe in... 2... 3... 4... Hold... 2... 3... 4... Breathe out...", expression: 'neutral', speaker: 'ira', action: 'breathing' },
        { text: "How do you feel now?", expression: 'encouraging', speaker: 'ira' },
    ],

    good: [
        { text: "That's wonderful, {name}! 🌟 I'm so happy for you!", expression: 'very_happy', speaker: 'ira' },
        { text: "What's going well today?", expression: 'happy', speaker: 'ira' },
    ],

    needHelp: [
        { text: "I'm here for you. Based on your check-ins, I noticed...", expression: 'concerned', speaker: 'ira' },
        { text: "Exercise usually helps your mood. Want to try a 10-minute walk?", expression: 'encouraging', speaker: 'ira' },
    ],
};

// Get random response from category
export const getResponse = (category, userName = 'there') => {
    const categoryResponses = responses[category];
    if (!categoryResponses || categoryResponses.length === 0) {
        return { text: "I'm here with you.", expression: 'neutral' };
    }

    const response = categoryResponses[Math.floor(Math.random() * categoryResponses.length)];
    return {
        ...response,
        text: response.text.replace('{name}', userName),
    };
};

// Get greeting based on time of day
export const getGreeting = (userName = 'there') => {
    const hour = new Date().getHours();
    let timeOfDay = 'morning';

    if (hour >= 12 && hour < 17) {
        timeOfDay = 'afternoon';
    } else if (hour >= 17) {
        timeOfDay = 'evening';
    }

    const greetings = responses.greeting.filter(g =>
        g.timeOfDay === timeOfDay || g.timeOfDay === 'any'
    );

    const greeting = greetings[Math.floor(Math.random() * greetings.length)];
    return {
        ...greeting,
        text: greeting.text.replace('{name}', userName),
    };
};

// Get response based on mood score
export const getMoodResponse = (moodScore, userName = 'there') => {
    if (moodScore >= 8) {
        return getResponse('celebration', userName);
    } else if (moodScore >= 6) {
        return getResponse('encouraging', userName);
    } else if (moodScore >= 4) {
        return getResponse('supportive', userName);
    } else {
        return {
            text: `I'm here for you, ${userName}. Would you like to talk about it?`,
            expression: 'concerned',
        };
    }
};

// Get conversation flow
export const getConversationFlow = (flowKey, userName = 'there') => {
    const flow = conversationFlows[flowKey];
    if (!flow) return [];

    return flow.map(message => ({
        ...message,
        text: message.text.replace('{name}', userName),
    }));
};
