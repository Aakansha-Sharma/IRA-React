import { useCallback, useState } from 'react';
import { EXPRESSIONS } from '../../utils/avatarConfig';

// Expression Manager Hook
export const useExpressionManager = (initialExpression = EXPRESSIONS.NEUTRAL) => {
    const [currentExpression, setCurrentExpression] = useState(initialExpression);
    const [expressionHistory, setExpressionHistory] = useState([initialExpression]);

    const changeExpression = useCallback((newExpression, duration = null) => {
        setCurrentExpression(newExpression);
        setExpressionHistory(prev => [...prev, newExpression]);

        // Auto-return to neutral after duration if specified
        if (duration) {
            setTimeout(() => {
                setCurrentExpression(EXPRESSIONS.NEUTRAL);
            }, duration);
        }
    }, []);

    const resetToNeutral = useCallback(() => {
        setCurrentExpression(EXPRESSIONS.NEUTRAL);
    }, []);

    return {
        currentExpression,
        changeExpression,
        resetToNeutral,
        expressionHistory,
    };
};

// Map context to appropriate expression
export const getExpressionForContext = (context, data = {}) => {
    switch (context) {
        case 'greeting':
            return EXPRESSIONS.HAPPY;

        case 'mood_low':
            return EXPRESSIONS.CONCERNED;

        case 'mood_high':
            return EXPRESSIONS.VERY_HAPPY;

        case 'mood_medium':
            return EXPRESSIONS.ENCOURAGING;

        case 'listening':
            return EXPRESSIONS.LISTENING;

        case 'thinking':
        case 'analyzing':
            return EXPRESSIONS.THINKING;

        case 'celebration':
        case 'streak':
            return EXPRESSIONS.CELEBRATING;

        case 'encouraging':
        case 'supportive':
            return EXPRESSIONS.ENCOURAGING;

        case 'concerned':
        case 'stressed':
            return EXPRESSIONS.CONCERNED;

        case 'speaking':
        case 'responding':
            // Determine based on response tone
            if (data.responseType === 'celebration') return EXPRESSIONS.CELEBRATING;
            if (data.responseType === 'supportive') return EXPRESSIONS.CONCERNED;
            if (data.responseType === 'encouraging') return EXPRESSIONS.ENCOURAGING;
            return EXPRESSIONS.HAPPY;

        default:
            return EXPRESSIONS.NEUTRAL;
    }
};

// Get expression for mood score
export const getExpressionForMood = (moodScore) => {
    if (moodScore >= 8) return EXPRESSIONS.VERY_HAPPY;
    if (moodScore >= 6) return EXPRESSIONS.HAPPY;
    if (moodScore >= 4) return EXPRESSIONS.NEUTRAL;
    return EXPRESSIONS.CONCERNED;
};

// Get expression for response
export const getExpressionForResponse = (responseExpression) => {
    const expressionMap = {
        'neutral': EXPRESSIONS.NEUTRAL,
        'happy': EXPRESSIONS.HAPPY,
        'very_happy': EXPRESSIONS.VERY_HAPPY,
        'concerned': EXPRESSIONS.CONCERNED,
        'listening': EXPRESSIONS.LISTENING,
        'thinking': EXPRESSIONS.THINKING,
        'encouraging': EXPRESSIONS.ENCOURAGING,
        'celebrating': EXPRESSIONS.CELEBRATING,
    };

    return expressionMap[responseExpression] || EXPRESSIONS.NEUTRAL;
};
