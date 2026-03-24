// Daily Inspiration Quotes categorized by mood
export type MoodType = 'sad' | 'frustrated' | 'angry' | 'crying' | 'happy';

export interface Quote {
    id: number;
    text: string;
    author: string;
    category: 'uplifting' | 'calming' | 'celebratory';
}

export const QUOTES: Quote[] = [
    // Uplifting quotes for sad/crying moods
    { id: 1, text: "Every storm runs out of rain. You're stronger than you know.", author: "Maya Angelou", category: 'uplifting' },
    { id: 2, text: "The sun will rise and we will try again.", author: "Twenty One Pilots", category: 'uplifting' },
    { id: 3, text: "You are braver than you believe, stronger than you seem, and smarter than you think.", author: "A.A. Milne", category: 'uplifting' },
    { id: 4, text: "This too shall pass. It might pass like a kidney stone, but it will pass.", author: "Unknown", category: 'uplifting' },
    { id: 5, text: "You've survived 100% of your worst days. You're doing great.", author: "Unknown", category: 'uplifting' },
    { id: 6, text: "Sometimes the bravest thing you can do is ask for help.", author: "Unknown", category: 'uplifting' },
    { id: 7, text: "Your feelings are valid. It's okay to not be okay.", author: "Unknown", category: 'uplifting' },
    { id: 8, text: "Healing is not linear. Be patient with yourself.", author: "Unknown", category: 'uplifting' },
    { id: 9, text: "You are not your thoughts. You are the observer of your thoughts.", author: "Unknown", category: 'uplifting' },
    { id: 10, text: "Even the darkest night will end and the sun will rise.", author: "Victor Hugo", category: 'uplifting' },
    { id: 11, text: "You don't have to be positive all the time. It's perfectly okay to feel sad, angry, annoyed, frustrated, scared and anxious.", author: "Lori Deschene", category: 'uplifting' },
    { id: 12, text: "Be gentle with yourself. You're doing the best you can.", author: "Unknown", category: 'uplifting' },
    { id: 13, text: "Your current situation is not your final destination.", author: "Unknown", category: 'uplifting' },
    { id: 14, text: "You are allowed to be both a masterpiece and a work in progress.", author: "Sophia Bush", category: 'uplifting' },
    { id: 15, text: "Small steps in the right direction can turn out to be the biggest step of your life.", author: "Unknown", category: 'uplifting' },
    { id: 16, text: "You matter. Your feelings matter. You are enough.", author: "Unknown", category: 'uplifting' },
    { id: 17, text: "It's okay to rest. You don't have to be productive every moment.", author: "Unknown", category: 'uplifting' },
    { id: 18, text: "Progress, not perfection.", author: "Unknown", category: 'uplifting' },

    // Calming quotes for frustrated/angry moods
    { id: 19, text: "Take a deep breath. This moment will pass.", author: "Unknown", category: 'calming' },
    { id: 20, text: "Between stimulus and response there is a space. In that space is our power to choose our response.", author: "Viktor Frankl", category: 'calming' },
    { id: 21, text: "You can't calm the storm, so stop trying. What you can do is calm yourself. The storm will pass.", author: "Timber Hawkeye", category: 'calming' },
    { id: 22, text: "Breathe. Let go. And remind yourself that this very moment is the only one you know you have for sure.", author: "Oprah Winfrey", category: 'calming' },
    { id: 23, text: "Peace comes from within. Do not seek it without.", author: "Buddha", category: 'calming' },
    { id: 24, text: "The greatest weapon against stress is our ability to choose one thought over another.", author: "William James", category: 'calming' },
    { id: 25, text: "Feelings are just visitors. Let them come and go.", author: "Mooji", category: 'calming' },
    { id: 26, text: "You don't have to control your thoughts. You just have to stop letting them control you.", author: "Dan Millman", category: 'calming' },
    { id: 27, text: "Pause. Breathe. Proceed.", author: "Unknown", category: 'calming' },
    { id: 28, text: "Respond, don't react.", author: "Unknown", category: 'calming' },
    { id: 29, text: "In the midst of movement and chaos, keep stillness inside of you.", author: "Deepak Chopra", category: 'calming' },
    { id: 30, text: "Let it go. Let it leave. Let it happen. Nothing in this world was promised or belonged to you anyway.", author: "Rupi Kaur", category: 'calming' },
    { id: 31, text: "Your calm mind is the ultimate weapon against your challenges.", author: "Bryant McGill", category: 'calming' },
    { id: 32, text: "Sometimes the most productive thing you can do is relax.", author: "Mark Black", category: 'calming' },
    { id: 33, text: "Don't let yesterday take up too much of today.", author: "Will Rogers", category: 'calming' },
    { id: 34, text: "You are the sky. Everything else is just the weather.", author: "Pema Chödrön", category: 'calming' },
    { id: 35, text: "Slow down and everything you are chasing will come around and catch you.", author: "John De Paola", category: 'calming' },
    { id: 36, text: "The present moment is filled with joy and happiness. If you are attentive, you will see it.", author: "Thich Nhat Hanh", category: 'calming' },

    // Celebratory quotes for happy moods
    { id: 37, text: "Your positive energy is contagious. Keep shining!", author: "Unknown", category: 'celebratory' },
    { id: 38, text: "Happiness is not by chance, but by choice. You chose well today!", author: "Jim Rohn", category: 'celebratory' },
    { id: 39, text: "Keep your face always toward the sunshine—and shadows will fall behind you.", author: "Walt Whitman", category: 'celebratory' },
    { id: 40, text: "The best is yet to come!", author: "Unknown", category: 'celebratory' },
    { id: 41, text: "Celebrate every tiny victory. They add up!", author: "Unknown", category: 'celebratory' },
    { id: 42, text: "Your smile is your superpower. Share it with the world!", author: "Unknown", category: 'celebratory' },
    { id: 43, text: "Joy is the simplest form of gratitude.", author: "Karl Barth", category: 'celebratory' },
    { id: 44, text: "Happiness looks gorgeous on you!", author: "Unknown", category: 'celebratory' },
    { id: 45, text: "You're doing amazing. Keep going!", author: "Unknown", category: 'celebratory' },
    { id: 46, text: "The energy you bring is the energy you attract. Keep radiating positivity!", author: "Unknown", category: 'celebratory' },
    { id: 47, text: "Life is beautiful. You're making it even better!", author: "Unknown", category: 'celebratory' },
    { id: 48, text: "Your happiness is a gift to those around you.", author: "Unknown", category: 'celebratory' },
    { id: 49, text: "Gratitude turns what we have into enough.", author: "Melody Beattie", category: 'celebratory' },
    { id: 50, text: "This is what joy feels like. Remember this moment.", author: "Unknown", category: 'celebratory' },
    { id: 51, text: "You are a ray of sunshine on a cloudy day!", author: "Unknown", category: 'celebratory' },
    { id: 52, text: "Keep spreading those good vibes!", author: "Unknown", category: 'celebratory' },
    { id: 53, text: "Your happiness is well-deserved. Enjoy every moment!", author: "Unknown", category: 'celebratory' },
    { id: 54, text: "Life is 10% what happens to you and 90% how you react to it. You're nailing it!", author: "Charles R. Swindoll", category: 'celebratory' },
];

export const getQuoteForMood = (mood: MoodType): Quote => {
    let category: 'uplifting' | 'calming' | 'celebratory';

    if (mood === 'sad' || mood === 'crying') {
        category = 'uplifting';
    } else if (mood === 'frustrated' || mood === 'angry') {
        category = 'calming';
    } else {
        category = 'celebratory';
    }

    const quotesInCategory = QUOTES.filter(q => q.category === category);
    const randomIndex = Math.floor(Math.random() * quotesInCategory.length);
    return quotesInCategory[randomIndex];
};

export const getDailyQuote = (recentMood?: MoodType): Quote => {
    if (recentMood) {
        return getQuoteForMood(recentMood);
    }

    // Default to a random uplifting quote if no mood data
    const uplifting = QUOTES.filter(q => q.category === 'uplifting');
    return uplifting[Math.floor(Math.random() * uplifting.length)];
};
