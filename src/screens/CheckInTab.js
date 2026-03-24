import Slider from '@react-native-community/slider';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import AvatarRenderer from '../components/Avatar/AvatarRenderer';
import { getExpressionForMood, useExpressionManager } from '../components/Avatar/ExpressionManager';
import { getRecentCheckIns, saveCheckIn } from '../services/DataManager';
import { theme } from '../styles/theme';
import { ACTIVITY_OPTIONS, STRESS_LEVELS } from '../utils/sampleData';

const CheckInTab = ({ navigation }) => {
    const [moodScore, setMoodScore] = useState(5);
    const [selectedActivities, setSelectedActivities] = useState([]);
    const [stressLevel, setStressLevel] = useState('Medium');
    const [notes, setNotes] = useState('');
    const [recentMoods, setRecentMoods] = useState([]);
    const { currentExpression, changeExpression } = useExpressionManager('listening');

    useEffect(() => {
        loadRecentCheckIns();
    }, []);

    useEffect(() => {
        // Update avatar expression based on mood
        const expression = getExpressionForMood(moodScore);
        changeExpression(expression);
    }, [moodScore]);

    const loadRecentCheckIns = async () => {
        const checkIns = await getRecentCheckIns(7);
        const moods = checkIns.map(c => getMoodEmoji(c.moodScore));
        setRecentMoods(moods);
    };

    const getMoodEmoji = (score) => {
        if (score >= 8) return '😊';
        if (score >= 6) return '🙂';
        if (score >= 4) return '😐';
        if (score >= 2) return '😟';
        return '😢';
    };

    const toggleActivity = (activity) => {
        if (selectedActivities.includes(activity)) {
            setSelectedActivities(selectedActivities.filter(a => a !== activity));
        } else {
            setSelectedActivities([...selectedActivities, activity]);
            changeExpression('encouraging', 1000);
        }
    };

    const handleSaveCheckIn = async () => {
        const checkIn = {
            date: new Date().toISOString(),
            moodScore,
            activities: selectedActivities,
            stressLevel,
            notes,
        };

        const success = await saveCheckIn(checkIn);

        if (success) {
            changeExpression('very_happy');
            // Show success message
            setTimeout(() => {
                navigation.navigate('Home');
            }, 1500);
        }
    };

    return (
        <View style={styles.container}>
            {/* Header with Avatar */}
            <View style={styles.header}>
                <AvatarRenderer
                    avatarId="male_1"
                    expression={currentExpression}
                    size="small"
                />
                <Text style={styles.headerTitle}>Today</Text>
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}
            >
                {/* Mood Slider */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>How's your mood?</Text>
                    <Slider
                        style={styles.slider}
                        minimumValue={1}
                        maximumValue={10}
                        step={1}
                        value={moodScore}
                        onValueChange={setMoodScore}
                        minimumTrackTintColor={theme.colors.primary}
                        maximumTrackTintColor={theme.colors.textSecondary}
                        thumbTintColor={theme.colors.primary}
                    />
                    <Text style={styles.moodDisplay}>
                        {getMoodEmoji(moodScore)} ({moodScore}/10)
                    </Text>
                </View>

                {/* Activities */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>What did you do today?</Text>
                    <View style={styles.activitiesGrid}>
                        {ACTIVITY_OPTIONS.map((activity) => (
                            <TouchableOpacity
                                key={activity}
                                style={[
                                    styles.activityChip,
                                    selectedActivities.includes(activity) && styles.activityChipSelected,
                                ]}
                                onPress={() => toggleActivity(activity)}
                            >
                                <Text
                                    style={[
                                        styles.activityChipText,
                                        selectedActivities.includes(activity) && styles.activityChipTextSelected,
                                    ]}
                                >
                                    {selectedActivities.includes(activity) ? '✓ ' : ''}{activity}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Stress Level */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Stress Level?</Text>
                    <View style={styles.stressButtons}>
                        {STRESS_LEVELS.map((level) => (
                            <TouchableOpacity
                                key={level}
                                style={[
                                    styles.stressButton,
                                    stressLevel === level && styles.stressButtonSelected,
                                ]}
                                onPress={() => setStressLevel(level)}
                            >
                                <Text
                                    style={[
                                        styles.stressButtonText,
                                        stressLevel === level && styles.stressButtonTextSelected,
                                    ]}
                                >
                                    {level}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Notes */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Any thoughts?</Text>
                    <TextInput
                        style={styles.notesInput}
                        multiline
                        numberOfLines={4}
                        placeholder="How are you feeling today?"
                        value={notes}
                        onChangeText={setNotes}
                        placeholderTextColor={theme.colors.textSecondary}
                    />
                </View>

                {/* Save Button */}
                <TouchableOpacity style={styles.saveButton} onPress={handleSaveCheckIn}>
                    <Text style={styles.saveButtonText}>Save Check-In</Text>
                </TouchableOpacity>

                {/* Recent Moods */}
                {recentMoods.length > 0 && (
                    <View style={styles.recentMoodsSection}>
                        <Text style={styles.recentMoodsTitle}>Last 7 Days:</Text>
                        <View style={styles.recentMoods}>
                            {recentMoods.map((emoji, index) => (
                                <Text key={index} style={styles.recentMoodEmoji}>{emoji}</Text>
                            ))}
                        </View>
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
        fontSize: theme.typography.bodySize,
        fontWeight: '600',
        color: theme.colors.textPrimary,
        marginBottom: theme.spacing.md,
    },
    slider: {
        width: '100%',
        height: 40,
    },
    moodDisplay: {
        fontSize: theme.typography.headerSize,
        textAlign: 'center',
        color: theme.colors.textPrimary,
        marginTop: theme.spacing.sm,
    },
    activitiesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: theme.spacing.sm,
    },
    activityChip: {
        backgroundColor: theme.colors.cardBackground,
        borderRadius: theme.borderRadius.pill,
        paddingVertical: theme.spacing.sm,
        paddingHorizontal: theme.spacing.md,
        marginRight: theme.spacing.sm,
        marginBottom: theme.spacing.sm,
        borderWidth: 1,
        borderColor: theme.colors.textSecondary,
    },
    activityChipSelected: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
    },
    activityChipText: {
        fontSize: theme.typography.bodySize,
        color: theme.colors.textPrimary,
    },
    activityChipTextSelected: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
    stressButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    stressButton: {
        flex: 1,
        backgroundColor: theme.colors.cardBackground,
        borderRadius: theme.borderRadius.button,
        padding: theme.spacing.md,
        marginHorizontal: theme.spacing.xs / 2,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    stressButtonSelected: {
        borderColor: theme.colors.primary,
        backgroundColor: theme.colors.primary,
    },
    stressButtonText: {
        fontSize: theme.typography.bodySize,
        color: theme.colors.textPrimary,
        textAlign: 'center',
    },
    stressButtonTextSelected: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
    notesInput: {
        backgroundColor: theme.colors.cardBackground,
        borderRadius: theme.borderRadius.card,
        padding: theme.spacing.md,
        fontSize: theme.typography.bodySize,
        color: theme.colors.textPrimary,
        textAlignVertical: 'top',
        minHeight: 100,
    },
    saveButton: {
        backgroundColor: theme.colors.primary,
        borderRadius: theme.borderRadius.button,
        padding: theme.spacing.md,
        alignItems: 'center',
        marginBottom: theme.spacing.lg,
    },
    saveButtonText: {
        fontSize: theme.typography.buttonSize,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    recentMoodsSection: {
        alignItems: 'center',
    },
    recentMoodsTitle: {
        fontSize: theme.typography.smallSize,
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.sm,
    },
    recentMoods: {
        flexDirection: 'row',
        gap: theme.spacing.sm,
    },
    recentMoodEmoji: {
        fontSize: 24,
    },
});

export default CheckInTab;
