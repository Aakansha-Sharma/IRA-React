import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import AvatarRenderer from '../components/Avatar/AvatarRenderer';
import { useExpressionManager } from '../components/Avatar/ExpressionManager';
import { theme } from '../styles/theme';
import { AVATAR_BASES, DEFAULT_CUSTOMIZATION } from '../utils/avatarConfig';

const AvatarSelectionScreen = ({ navigation }) => {
    const [selectedAvatarId, setSelectedAvatarId] = useState(null);
    const { currentExpression, changeExpression } = useExpressionManager();

    const handleSelectAvatar = (avatarId) => {
        setSelectedAvatarId(avatarId);
        changeExpression('happy', 1000);
    };

    const handleContinue = () => {
        if (selectedAvatarId) {
            navigation.navigate('Customization', {
                avatarId: selectedAvatarId,
            });
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Choose Your IRA</Text>
            <Text style={styles.subtitle}>Select the avatar that resonates with you</Text>

            <ScrollView
                contentContainerStyle={styles.gridContainer}
                showsVerticalScrollIndicator={false}
            >
                {AVATAR_BASES.map((avatar) => (
                    <TouchableOpacity
                        key={avatar.id}
                        style={[
                            styles.avatarCard,
                            selectedAvatarId === avatar.id && styles.avatarCardSelected,
                        ]}
                        onPress={() => handleSelectAvatar(avatar.id)}
                        activeOpacity={0.8}
                    >
                        <View style={styles.avatarPreview}>
                            <AvatarRenderer
                                avatarId={avatar.baseImage}
                                expression={selectedAvatarId === avatar.id ? 'happy' : 'neutral'}
                                size="thumbnail"
                                customization={DEFAULT_CUSTOMIZATION}
                            />
                        </View>
                        <Text style={styles.avatarName}>{avatar.name}</Text>
                        <Text style={styles.avatarDescription}>{avatar.description}</Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            <TouchableOpacity
                style={[
                    styles.continueButton,
                    !selectedAvatarId && styles.continueButtonDisabled,
                ]}
                onPress={handleContinue}
                disabled={!selectedAvatarId}
            >
                <Text style={styles.continueButtonText}>Customize Your IRA</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        padding: theme.spacing.lg,
    },
    title: {
        fontSize: theme.typography.headerSize,
        fontWeight: 'bold',
        color: theme.colors.textPrimary,
        textAlign: 'center',
        marginTop: theme.spacing.xl,
        marginBottom: theme.spacing.sm,
    },
    subtitle: {
        fontSize: theme.typography.bodySize,
        color: theme.colors.textSecondary,
        textAlign: 'center',
        marginBottom: theme.spacing.xl,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingBottom: theme.spacing.xl,
    },
    avatarCard: {
        width: '48%',
        backgroundColor: theme.colors.cardBackground,
        borderRadius: theme.borderRadius.card,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.md,
        alignItems: 'center',
        ...theme.shadows.card,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    avatarCardSelected: {
        borderColor: theme.colors.primary,
        ...theme.shadows.card,
        shadowOpacity: 0.15,
    },
    avatarPreview: {
        marginBottom: theme.spacing.sm,
    },
    avatarName: {
        fontSize: theme.typography.bodySize,
        fontWeight: '600',
        color: theme.colors.textPrimary,
        textAlign: 'center',
        marginBottom: theme.spacing.xs / 2,
    },
    avatarDescription: {
        fontSize: theme.typography.smallSize,
        color: theme.colors.textSecondary,
        textAlign: 'center',
    },
    continueButton: {
        backgroundColor: theme.colors.primary,
        borderRadius: theme.borderRadius.button,
        padding: theme.spacing.md,
        alignItems: 'center',
        marginTop: theme.spacing.md,
    },
    continueButtonDisabled: {
        backgroundColor: theme.colors.textSecondary,
        opacity: 0.5,
    },
    continueButtonText: {
        fontSize: theme.typography.buttonSize,
        fontWeight: '600',
        color: '#FFFFFF',
    },
});

export default AvatarSelectionScreen;
