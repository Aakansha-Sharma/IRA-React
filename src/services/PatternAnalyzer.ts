// Pattern detection and insights generation
export const analyzePatterns = (checkIns: any[]) => {
    if (checkIns.length < 3) {
        return {
            patterns: [],
            recommendations: [],
            trend: 'insufficient_data',
        };
    }

    const patterns: any[] = [];
    const recommendations: any[] = [];

    // Analyze activity correlations
    const activityImpact = analyzeActivityImpact(checkIns);
    patterns.push(...activityImpact.patterns);
    recommendations.push(...activityImpact.recommendations);

    // Analyze stress impact
    const stressImpact = analyzeStressImpact(checkIns);
    if (stressImpact) {
        patterns.push(stressImpact);
    }

    // Determine trend
    const trend = analyzeMoodTrend(checkIns);

    return {
        patterns,
        recommendations,
        trend,
    };
};

const analyzeActivityImpact = (checkIns: any[]) => {
    const patterns: any[] = [];
    const recommendations: any[] = [];

    const activities = ['Exercise', 'Friends/Family', 'Good Sleep', 'Hobbies', 'Relaxation'];

    activities.forEach(activity => {
        const withActivity = checkIns.filter(c => c.activities?.includes(activity));
        const withoutActivity = checkIns.filter(c => !c.activities?.includes(activity));

        if (withActivity.length >= 2 && withoutActivity.length >= 2) {
            const avgWith = withActivity.reduce((sum, c) => sum + c.moodScore, 0) / withActivity.length;
            const avgWithout = withoutActivity.reduce((sum, c) => sum + c.moodScore, 0) / withoutActivity.length;

            if (avgWith - avgWithout >= 1.5) {
                const icon = getActivityIcon(activity);
                patterns.push({
                    id: `activity_${activity}`,
                    icon,
                    title: `${activity} boosts your mood`,
                    description: `You feel better on days you ${activity.toLowerCase()} (avg mood: ${avgWith.toFixed(1)}/10)`,
                });

                if (!checkIns[0]?.activities?.includes(activity)) {
                    recommendations.push({
                        id: `rec_${activity}`,
                        icon,
                        text: activity === 'Exercise' ? 'Take a walk' :
                            activity === 'Friends/Family' ? 'Call a friend' :
                                activity === 'Good Sleep' ? 'Sleep earlier tonight' :
                                    activity === 'Hobbies' ? 'Do something you enjoy' :
                                        'Take time to relax',
                    });
                }
            }
        }
    });

    return { patterns, recommendations };
};

const analyzeStressImpact = (checkIns: any[]) => {
    const highStress = checkIns.filter(c => c.stressLevel === 'High');
    const lowStress = checkIns.filter(c => c.stressLevel === 'Low');

    if (highStress.length >= 2 && lowStress.length >= 2) {
        const avgHigh = highStress.reduce((sum, c) => sum + c.moodScore, 0) / highStress.length;
        const avgLow = lowStress.reduce((sum, c) => sum + c.moodScore, 0) / lowStress.length;

        if (avgLow - avgHigh >= 1.5) {
            return {
                id: 'stress_impact',
                icon: '😰',
                title: 'High stress impacts your mood',
                description: `Your mood is lower on high-stress days (avg: ${avgHigh.toFixed(1)}/10 vs ${avgLow.toFixed(1)}/10 on low-stress days)`,
            };
        }
    }

    return null;
};

const analyzeMoodTrend = (checkIns: any[]) => {
    if (checkIns.length < 3) return 'insufficient_data';

    const recent = checkIns.slice(-3);
    const older = checkIns.slice(-6, -3);

    if (older.length === 0) return 'stable';

    const recentAvg = recent.reduce((sum, c) => sum + c.moodScore, 0) / recent.length;
    const olderAvg = older.reduce((sum, c) => sum + c.moodScore, 0) / older.length;

    if (recentAvg - olderAvg >= 1) return 'improving';
    if (olderAvg - recentAvg >= 1) return 'declining';
    return 'stable';
};

const getActivityIcon = (activity: string) => {
    const icons: { [key: string]: string } = {
        'Exercise': '💪',
        'Friends/Family': '👥',
        'Good Sleep': '😴',
        'Hobbies': '🎨',
        'Relaxation': '🧘',
        'Work/Study': '📚',
    };
    return icons[activity] || '✨';
};

export const getTrendDisplay = (trend: string) => {
    switch (trend) {
        case 'improving':
            return { emoji: '📈', text: 'Your mood is improving!' };
        case 'declining':
            return { emoji: '📉', text: 'Your mood needs attention' };
        case 'stable':
            return { emoji: '➡️', text: 'Your mood is stable' };
        default:
            return { emoji: '📊', text: 'Check in more to see trends' };
    }
};
