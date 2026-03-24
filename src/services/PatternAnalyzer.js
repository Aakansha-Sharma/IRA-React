// Pattern Analyzer - Detects correlations and generates insights

export const analyzePatterns = (checkIns) => {
    if (!checkIns || checkIns.length < 3) {
        return {
            patterns: [],
            recommendations: [],
        };
    }

    const patterns = [];
    const recommendations = [];

    // Analyze activity correlations
    const activityCorrelations = analyzeActivityMoodCorrelation(checkIns);

    // Exercise correlation
    if (activityCorrelations.exercise.count >= 2 && activityCorrelations.exercise.avgMood > 6.5) {
        patterns.push({
            id: 'exercise_mood',
            title: 'Exercise boosts your mood',
            description: `You feel better on days you exercise (avg mood: ${activityCorrelations.exercise.avgMood.toFixed(1)}/10)`,
            icon: '💪',
            type: 'positive',
        });
    }

    // Social correlation
    if (activityCorrelations.social.count >= 2 && activityCorrelations.social.avgMood > 6.5) {
        patterns.push({
            id: 'social_mood',
            title: 'Social time improves your wellbeing',
            description: `Your mood improves after spending time with friends/family (avg: ${activityCorrelations.social.avgMood.toFixed(1)}/10)`,
            icon: '👥',
            type: 'positive',
        });
    }

    // Sleep correlation
    if (activityCorrelations.sleep.count >= 2 && activityCorrelations.sleep.avgMood > 6.5) {
        patterns.push({
            id: 'sleep_mood',
            title: 'Good sleep helps your mood',
            description: `Better sleep is connected to better mood for you (avg: ${activityCorrelations.sleep.avgMood.toFixed(1)}/10)`,
            icon: '😴',
            type: 'positive',
        });
    }

    // Hobbies correlation
    if (activityCorrelations.hobbies.count >= 2 && activityCorrelations.hobbies.avgMood > 6.5) {
        patterns.push({
            id: 'hobbies_mood',
            title: 'Hobbies bring you joy',
            description: `Engaging in hobbies improves your mood (avg: ${activityCorrelations.hobbies.avgMood.toFixed(1)}/10)`,
            icon: '🎨',
            type: 'positive',
        });
    }

    // Stress analysis
    const stressAnalysis = analyzeStressImpact(checkIns);
    if (stressAnalysis.highStressCount >= 2) {
        patterns.push({
            id: 'stress_impact',
            title: 'High stress impacts your mood',
            description: `Your mood is lower on high-stress days (avg: ${stressAnalysis.highStressAvgMood.toFixed(1)}/10)`,
            icon: '⚠️',
            type: 'warning',
        });
    }

    // Generate recommendations
    recommendations.push(...generateRecommendations(checkIns, activityCorrelations));

    return {
        patterns,
        recommendations,
    };
};

// Analyze activity-mood correlations
const analyzeActivityMoodCorrelation = (checkIns) => {
    const correlations = {
        exercise: { count: 0, totalMood: 0, avgMood: 0 },
        social: { count: 0, totalMood: 0, avgMood: 0 },
        sleep: { count: 0, totalMood: 0, avgMood: 0 },
        hobbies: { count: 0, totalMood: 0, avgMood: 0 },
        work: { count: 0, totalMood: 0, avgMood: 0 },
    };

    checkIns.forEach(checkIn => {
        if (checkIn.activities.includes('Exercise')) {
            correlations.exercise.count++;
            correlations.exercise.totalMood += checkIn.moodScore;
        }
        if (checkIn.activities.includes('Friends/Family')) {
            correlations.social.count++;
            correlations.social.totalMood += checkIn.moodScore;
        }
        if (checkIn.activities.includes('Good Sleep')) {
            correlations.sleep.count++;
            correlations.sleep.totalMood += checkIn.moodScore;
        }
        if (checkIn.activities.includes('Hobbies')) {
            correlations.hobbies.count++;
            correlations.hobbies.totalMood += checkIn.moodScore;
        }
        if (checkIn.activities.includes('Work/Study')) {
            correlations.work.count++;
            correlations.work.totalMood += checkIn.moodScore;
        }
    });

    // Calculate averages
    Object.keys(correlations).forEach(key => {
        if (correlations[key].count > 0) {
            correlations[key].avgMood = correlations[key].totalMood / correlations[key].count;
        }
    });

    return correlations;
};

// Analyze stress impact
const analyzeStressImpact = (checkIns) => {
    const highStressCheckIns = checkIns.filter(c => c.stressLevel === 'High');
    const lowStressCheckIns = checkIns.filter(c => c.stressLevel === 'Low');

    const highStressAvgMood = highStressCheckIns.length > 0
        ? highStressCheckIns.reduce((sum, c) => sum + c.moodScore, 0) / highStressCheckIns.length
        : 0;

    const lowStressAvgMood = lowStressCheckIns.length > 0
        ? lowStressCheckIns.reduce((sum, c) => sum + c.moodScore, 0) / lowStressCheckIns.length
        : 0;

    return {
        highStressCount: highStressCheckIns.length,
        lowStressCount: lowStressCheckIns.length,
        highStressAvgMood,
        lowStressAvgMood,
    };
};

// Generate personalized recommendations
const generateRecommendations = (checkIns, correlations) => {
    const recommendations = [];
    const recentCheckIns = checkIns.slice(-3);

    // Check recent mood trend
    const recentAvgMood = recentCheckIns.reduce((sum, c) => sum + c.moodScore, 0) / recentCheckIns.length;

    if (recentAvgMood < 6) {
        // Suggest activities that historically help
        if (correlations.exercise.avgMood > 6.5) {
            recommendations.push({
                id: 'try_exercise',
                text: 'Try going for a walk',
                icon: '🚶',
                reason: 'Exercise usually helps your mood',
            });
        }

        if (correlations.social.avgMood > 6.5) {
            recommendations.push({
                id: 'reach_out',
                text: 'Reach out to someone',
                icon: '📞',
                reason: 'Social connection boosts your wellbeing',
            });
        }
    }

    // Check for missing beneficial activities
    const recentActivities = recentCheckIns.flatMap(c => c.activities);

    if (!recentActivities.includes('Exercise') && correlations.exercise.count > 0) {
        recommendations.push({
            id: 'exercise_reminder',
            text: 'Time for some movement?',
            icon: '💪',
            reason: 'You haven\'t exercised recently',
        });
    }

    if (!recentActivities.includes('Friends/Family') && correlations.social.count > 0) {
        recommendations.push({
            id: 'social_reminder',
            text: 'Connect with loved ones',
            icon: '❤️',
            reason: 'Social time helps you feel better',
        });
    }

    // Check stress levels
    const recentStress = recentCheckIns.filter(c => c.stressLevel === 'High');
    if (recentStress.length >= 2) {
        recommendations.push({
            id: 'breathing_exercise',
            text: 'Try a breathing exercise',
            icon: '🧘',
            reason: 'Your stress has been high lately',
        });
    }

    return recommendations;
};

// Get mood trend (improving, declining, stable)
export const getMoodTrend = (checkIns) => {
    if (checkIns.length < 3) return 'stable';

    const recent = checkIns.slice(-3);
    const older = checkIns.slice(-6, -3);

    if (older.length === 0) return 'stable';

    const recentAvg = recent.reduce((sum, c) => sum + c.moodScore, 0) / recent.length;
    const olderAvg = older.reduce((sum, c) => sum + c.moodScore, 0) / older.length;

    const diff = recentAvg - olderAvg;

    if (diff > 1) return 'improving';
    if (diff < -1) return 'declining';
    return 'stable';
};
