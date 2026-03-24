import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import AvatarRenderer from '../components/Avatar/AvatarRenderer';
import { useExpressionManager } from '../components/Avatar/ExpressionManager';
import { getUserProfile } from '../services/DataManager';
import { getConversationFlow, getResponse } from '../services/ResponseGenerator';
import { theme } from '../styles/theme';

const ChatTab = () => {
    const [userName, setUserName] = useState('there');
    const [messages, setMessages] = useState([]);
    const [inputText, setInputText] = useState('');
    const { currentExpression, changeExpression } = useExpressionManager();

    useEffect(() => {
        loadUserData();
        // Initial greeting
        addIRAMessage("Hi! How can I support you today?", 'happy');
    }, []);

    const loadUserData = async () => {
        const profile = await getUserProfile();
        if (profile) {
            setUserName(profile.name);
        }
    };

    const addIRAMessage = (text, expression = 'neutral') => {
        setMessages(prev => [...prev, {
            id: Date.now(),
            text,
            sender: 'ira',
            expression,
            timestamp: new Date(),
        }]);
        changeExpression(expression);
    };

    const addUserMessage = (text) => {
        setMessages(prev => [...prev, {
            id: Date.now(),
            text,
            sender: 'user',
            timestamp: new Date(),
        }]);
    };

    const handleQuickReply = (replyType) => {
        changeExpression('listening');

        switch (replyType) {
            case 'stressed':
                addUserMessage("I'm feeling stressed");
                setTimeout(() => {
                    const flow = getConversationFlow('stressed', userName);
                    flow.forEach((msg, index) => {
                        setTimeout(() => {
                            addIRAMessage(msg.text, msg.expression);
                        }, index * 2000);
                    });
                }, 500);
                break;

            case 'good':
                addUserMessage("I'm feeling good!");
                setTimeout(() => {
                    const flow = getConversationFlow('good', userName);
                    flow.forEach((msg, index) => {
                        setTimeout(() => {
                            addIRAMessage(msg.text, msg.expression);
                        }, index * 1500);
                    });
                }, 500);
                break;

            case 'help':
                addUserMessage("I need help");
                setTimeout(() => {
                    const flow = getConversationFlow('needHelp', userName);
                    flow.forEach((msg, index) => {
                        setTimeout(() => {
                            addIRAMessage(msg.text, msg.expression);
                        }, index * 1500);
                    });
                }, 500);
                break;

            case 'tip':
                addUserMessage("Give me a tip");
                setTimeout(() => {
                    changeExpression('thinking');
                    setTimeout(() => {
                        const response = getResponse('tips', userName);
                        addIRAMessage(response.text, response.expression);
                    }, 1500);
                }, 500);
                break;

            case 'breathing':
                addUserMessage("Breathing exercise");
                setTimeout(() => {
                    addIRAMessage("Let's do this together", 'neutral');
                    setTimeout(() => {
                        addIRAMessage("Breathe in... 2... 3... 4... Hold... 2... 3... 4... Breathe out...", 'neutral');
                        setTimeout(() => {
                            addIRAMessage("Well done! How do you feel?", 'happy');
                        }, 5000);
                    }, 1500);
                }, 500);
                break;
        }
    };

    const handleSendMessage = () => {
        if (inputText.trim()) {
            addUserMessage(inputText);
            setInputText('');

            // Simple response logic
            setTimeout(() => {
                changeExpression('thinking');
                setTimeout(() => {
                    const response = getResponse('supportive', userName);
                    addIRAMessage(response.text, response.expression);
                }, 1000);
            }, 500);
        }
    };

    return (
        <View style={styles.container}>
            {/* Avatar Header */}
            <View style={styles.avatarHeader}>
                <AvatarRenderer
                    avatarId="male_1"
                    expression={currentExpression}
                    size="medium"
                />
            </View>

            {/* Messages */}
            <ScrollView
                style={styles.messagesContainer}
                contentContainerStyle={styles.messagesContent}
                ref={ref => {
                    if (ref) {
                        ref.scrollToEnd({ animated: true });
                    }
                }}
            >
                {messages.map((message) => (
                    <View
                        key={message.id}
                        style={[
                            styles.messageBubble,
                            message.sender === 'user' ? styles.userBubble : styles.iraBubble,
                        ]}
                    >
                        <Text
                            style={[
                                styles.messageText,
                                message.sender === 'user' ? styles.userText : styles.iraText,
                            ]}
                        >
                            {message.text}
                        </Text>
                    </View>
                ))}
            </ScrollView>

            {/* Quick Replies */}
            <View style={styles.quickRepliesContainer}>
                <Text style={styles.quickRepliesTitle}>Quick Replies:</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    <TouchableOpacity
                        style={styles.quickReplyButton}
                        onPress={() => handleQuickReply('stressed')}
                    >
                        <Text style={styles.quickReplyText}>I'm feeling stressed</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.quickReplyButton}
                        onPress={() => handleQuickReply('good')}
                    >
                        <Text style={styles.quickReplyText}>I'm feeling good!</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.quickReplyButton}
                        onPress={() => handleQuickReply('help')}
                    >
                        <Text style={styles.quickReplyText}>I need help</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.quickReplyButton}
                        onPress={() => handleQuickReply('tip')}
                    >
                        <Text style={styles.quickReplyText}>Give me a tip</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.quickReplyButton}
                        onPress={() => handleQuickReply('breathing')}
                    >
                        <Text style={styles.quickReplyText}>Breathing exercise</Text>
                    </TouchableOpacity>
                </ScrollView>
            </View>

            {/* Input */}
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Type a message..."
                    value={inputText}
                    onChangeText={setInputText}
                    placeholderTextColor={theme.colors.textSecondary}
                />
                <TouchableOpacity style={styles.sendButton} onPress={handleSendMessage}>
                    <Text style={styles.sendButtonText}>Send</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    avatarHeader: {
        alignItems: 'center',
        paddingVertical: theme.spacing.lg,
        backgroundColor: theme.colors.cardBackground,
        ...theme.shadows.card,
    },
    messagesContainer: {
        flex: 1,
    },
    messagesContent: {
        padding: theme.spacing.md,
    },
    messageBubble: {
        maxWidth: '75%',
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.card,
        marginBottom: theme.spacing.sm,
    },
    userBubble: {
        alignSelf: 'flex-end',
        backgroundColor: theme.colors.primary,
    },
    iraBubble: {
        alignSelf: 'flex-start',
        backgroundColor: theme.colors.cardBackground,
        ...theme.shadows.card,
    },
    messageText: {
        fontSize: theme.typography.bodySize,
    },
    userText: {
        color: '#FFFFFF',
    },
    iraText: {
        color: theme.colors.textPrimary,
    },
    quickRepliesContainer: {
        padding: theme.spacing.md,
        backgroundColor: theme.colors.cardBackground,
        borderTopWidth: 1,
        borderTopColor: '#E0E0E0',
    },
    quickRepliesTitle: {
        fontSize: theme.typography.smallSize,
        color: theme.colors.textSecondary,
        marginBottom: theme.spacing.sm,
    },
    quickReplyButton: {
        backgroundColor: theme.colors.background,
        borderRadius: theme.borderRadius.pill,
        paddingVertical: theme.spacing.sm,
        paddingHorizontal: theme.spacing.md,
        marginRight: theme.spacing.sm,
        borderWidth: 1,
        borderColor: theme.colors.primary,
    },
    quickReplyText: {
        fontSize: theme.typography.bodySize,
        color: theme.colors.primary,
    },
    inputContainer: {
        flexDirection: 'row',
        padding: theme.spacing.md,
        backgroundColor: theme.colors.cardBackground,
        borderTopWidth: 1,
        borderTopColor: '#E0E0E0',
    },
    input: {
        flex: 1,
        backgroundColor: theme.colors.background,
        borderRadius: theme.borderRadius.button,
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm,
        fontSize: theme.typography.bodySize,
        color: theme.colors.textPrimary,
        marginRight: theme.spacing.sm,
    },
    sendButton: {
        backgroundColor: theme.colors.primary,
        borderRadius: theme.borderRadius.button,
        paddingHorizontal: theme.spacing.lg,
        justifyContent: 'center',
    },
    sendButtonText: {
        fontSize: theme.typography.buttonSize,
        fontWeight: '600',
        color: '#FFFFFF',
    },
});

export default ChatTab;
