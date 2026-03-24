import { useEffect, useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import AvatarRenderer from '../components/Avatar/AvatarRenderer';
import { getRecentCheckIns } from '../services/DataManager';
import { analyzePatterns, getMoodTrend } from '../services/PatternAnalyzer';
import { theme } from '../styles/theme';

const InsightsTab = () => {
    const [checkIns, setCheckIns] = useState([]);
    const [patterns, setPatterns] = useState([]);
    const [recommendations, setRecommendations] = useState([]);
    const [moodTrend, setMoodTrend] = useState('stable');

    useEffect(() => {
        loadInsights();
    }, []);

    const loadInsights = async () => {
        const recentCheckIns = await getRecentCheckIns(7);
        setCheckIns(recentCheckIns);

        const analysis = analyzePatterns(recentCheckIns);
        setPatterns(analysis.patterns);
        setRecommendations(analysis.recommendations);

        const trend = getMoodTrend(recentCheckIns);
        setMoodTrend(trend);
    };

    // Prepare chart data
    const getChartData = () => {
        if (checkIns.length === 0) {
            return {
                labels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
                datasets: [{ data: [5, 5, 5, 5, 5, 5, 5] }],
            };
        }

        const sortedCheckIns = [...checkIns].reverse();
        const labels = sortedCheckIns.map((_, index) => {
            const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
            const date = new Date(sortedCheckIns[index].date);
            return days[date.getDay()];
        });

        const data = sortedCheckIns.map(c => c.moodScore);

        return {
            labels,
            datasets: [{ data }],
        };
    };

    const screenWidth = Dimensions.get('window').width;

    return (
        <View style={styles.container}>
            {/* Header with Mini Avatar */}
            <View style={styles.header}>
                <AvatarRenderer
                    avatarId="male_1"
                    expression="encouraging"
                    size="small"
                />
                <Text style={styles.headerTitle}>Your Week</Text>
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}
            >
                {/* Mood Chart */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Mood Over Time</Text>
                    <LineChart
                        data={getChartData()}
                        width={screenWidth - (theme.spacing.lg * 2)}
                        height={220}
                        chartConfig={{
                            backgroundColor: theme.colors.cardBackground,
                            backgroundGradientFrom: theme.colors.cardBackground,
                            backgroundGradientTo: theme.colors.cardBackground,
                            decimalPlaces: 0,
                            color: (opacity = 1) => `rgba(107, 155, 209, ${opacity})`,
                            labelColor: (opacity = 1) => `rgba(44, 44, 44, ${opacity})`,
                            style: {
                                borderRadius: theme.borderRadius.card,
                            },
                            propsForDots: {
                                r: '6',
                                strokeWidth: '2',
                                stroke: theme.colors.primary,
                            },
                        }}
                        bezier
                        style={styles.chart}
                    />

                    {/* Trend Indicator */}
                    <View style={styles.trendContainer}>
                        <Text style={styles.trendText}>
                            {moodTrend === 'improving' && '📈 Your mood is improving!'}
                            {moodTrend === 'declining' && '📉 Your mood needs attention'}
                            {moodTrend === 'stable' && '➡️ Your mood is stable'}
                        </Text>
                    </View>
                </View>

                {/* Patterns Found */}
                {patterns.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>📊 Patterns Found:</Text>
                        {patterns.map((pattern) => (
                            <View key={pattern.id} style={styles.patternCard}>
                                <View style={styles.patternHeader}>
                                    <Text style={styles.patternIcon}>{pattern.icon}</Text>
                                    <Text style={styles.patternTitle}>{pattern.title}</Text>
                                </View>
                                <Text style={styles.patternDescription}>{pattern.description}</Text>
                            </View>
                        ))}
                    </View>
                )}

                {/* Recommendations */}
                {recommendations.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>⚡ Try This:</Text>
                        <View style={styles.recommendationsGrid}>
                            {recommendations.map((rec) => (
                                <TouchableOpacity key={rec.id} style={styles.recommendationChip}>
                                    <Text style={styles.recommendationIcon}>{rec.icon}</Text>
                                    <Text style={styles.recommendationText}>{rec.text}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                )}

                {/* Empty State */}
                {checkIns.length === 0 && (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyStateText}>
                            Check in for a few days to see your patterns and insights!
                        </Text>
                    </View>
                )}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: theme.spacing.md,
        backgroundColor: theme.colors.cardBackground,
        ...theme.shadows.card,
    },
    headerTitle: {
        fontSize: theme.typography.headerSize,
        fontWeight: 'bold',
        color: theme.colors.textPrimary,
        marginLeft: theme.spacing.md,
    },
    scrollView: {
        flex: 1,
    },
    contentContainer: {
        padding: theme.spacing.lg,
    },
    section: {
        marginBottom: theme.spacing.xl,
    },
    sectionTitle: {
        fontSize: theme.typography.bodySize + 2,
        fontWeight: '600',
        color: theme.colors.textPrimary,
        marginBottom: theme.spacing.md,
    },
    chart: {
        marginVertical: theme.spacing.sm,
        borderRadius: theme.borderRadius.card,
    },
    trendContainer: {
        alignItems: 'center',
        marginTop: theme.spacing.md,
    },
    trendText: {
        fontSize: theme.typography.bodySize,
        color: theme.colors.textSecondary,
        fontWeight: '500',
    },
    patternCard: {
        backgroundColor: theme.colors.cardBackground,
        borderRadius: theme.borderRadius.card,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.md,
        ...theme.shadows.card,
    },
    patternHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: theme.spacing.sm,
    },
    patternIcon: {
        fontSize: 24,
        marginRight: theme.spacing.sm,
    },
    patternTitle: {
        fontSize: theme.typography.bodySize,
        fontWeight: '600',
        color: theme.colors.textPrimary,
        flex: 1,
    },
    patternDescription: {
        fontSize: theme.typography.bodySize,
        color: theme.colors.textSecondary,
        lineHeight: 22,
    },
    recommendationsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: theme.spacing.sm,
    },
    recommendationChip: {
        backgroundColor: theme.colors.primary,
        borderRadius: theme.borderRadius.pill,
        paddingVertical: theme.spacing.sm,
        paddingHorizontal: theme.spacing.md,
        marginRight: theme.spacing.sm,
        marginBottom: theme.spacing.sm,
        flexDirection: 'row',
        alignItems: 'center',
    },
    recommendationIcon: {
        fontSize: 18,
        marginRight: theme.spacing.xs,
    },
    recommendationText: {
        fontSize: theme.typography.bodySize,
        color: '#FFFFFF',
        fontWeight: '500',
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: theme.spacing.xxl,
    },
    emptyStateText: {
        fontSize: theme.typography.bodySize,
        color: theme.colors.textSecondary,
        textAlign: 'center',
    },
});

export default InsightsTab;
