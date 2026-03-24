import { getChatHistory, getUserProfile, saveChatMessage } from '@/src/services/DataManager';
import { getPersonalizedResponse } from '@/src/services/ResponseGenerator';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RileyAvatar } from '../../components/RileyAvatar';
import { useSession } from '../../ctx/ctx';

type Message = {
    id: number;
    text: string;
    sender: 'user' | 'ira';
    timestamp: string;
};

export default function ChatScreen() {
    const insets = useSafeAreaInsets();
    const { mascot } = useSession();
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputText, setInputText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [userName, setUserName] = useState('there');
    const scrollViewRef = useRef<ScrollView>(null);

    useEffect(() => {
        loadChatHistory();
        loadUserName();
    }, []);

    useEffect(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
    }, [messages]);

    const loadUserName = async () => {
        const profile = await getUserProfile();
        if (profile) {
            setUserName(profile.name || 'there');
        }
    };

    const loadChatHistory = async () => {
        const history = await getChatHistory();
        if (history.length === 0) {
            const welcomeMessage: Message = {
                id: Date.now(),
                text: `Hi ${userName}! How can I support you today?`,
                sender: 'ira',
                timestamp: new Date().toISOString(),
            };
            setMessages([welcomeMessage]);
        } else {
            setMessages(history);
        }
    };

    const addMessage = async (text: string, sender: 'user' | 'ira') => {
        const newMessage: Message = {
            id: Date.now(),
            text,
            sender,
            timestamp: new Date().toISOString(),
        };

        setMessages(prev => [...prev, newMessage]);
        await saveChatMessage(newMessage);
    };

    const handleSendMessage = async () => {
        if (inputText.trim()) {
            const userMessage = inputText.trim();
            setInputText('');
            await addMessage(userMessage, 'user');

            setIsTyping(true);
            setTimeout(async () => {
                const response = getPersonalizedResponse(userMessage, userName);
                await addMessage(response, 'ira');
                setIsTyping(false);
            }, 1000);
        }
    };

    const mascotName = mascot === 'casey' ? 'Casey' : 'Riley';

    return (
        <KeyboardAvoidingView
            style={[styles.container, { paddingTop: insets.top }]}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={0}
        >
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.avatarContainer}>
                    <RileyAvatar
                        mascot={mascot}
                        emotion="happy"
                        size={48}
                        animate={true}
                    />
                </View>
                <View style={styles.headerTextContainer}>
                    <Text style={styles.headerTitle}>{mascotName}</Text>
                    <Text style={styles.headerSubtitle}>Your AI companion</Text>
                </View>
            </View>

            {/* Messages */}
            <ScrollView
                ref={scrollViewRef}
                style={styles.messagesContainer}
                contentContainerStyle={styles.messagesContent}
                onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
                showsVerticalScrollIndicator={false}
            >
                {messages.map((message) => (
                    <View
                        key={message.id}
                        style={[
                            styles.messageWrapper,
                            message.sender === 'user' ? styles.userMessageWrapper : styles.iraMessageWrapper,
                        ]}
                    >
                        <View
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
                    </View>
                ))}

                {isTyping && (
                    <View style={[styles.messageWrapper, styles.iraMessageWrapper]}>
                        <View style={[styles.messageBubble, styles.iraBubble]}>
                            <View style={styles.typingIndicator}>
                                <View style={[styles.typingDot, styles.typingDot1]} />
                                <View style={[styles.typingDot, styles.typingDot2]} />
                                <View style={[styles.typingDot, styles.typingDot3]} />
                            </View>
                        </View>
                    </View>
                )}
            </ScrollView>

            {/* Input */}
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Message..."
                    value={inputText}
                    onChangeText={setInputText}
                    placeholderTextColor="#9CA3AF"
                    onSubmitEditing={handleSendMessage}
                    multiline
                    maxLength={500}
                />
                <TouchableOpacity
                    style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
                    onPress={handleSendMessage}
                    disabled={!inputText.trim()}
                >
                    <Ionicons
                        name="send"
                        size={20}
                        color={inputText.trim() ? '#FFFFFF' : '#9CA3AF'}
                    />
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    avatarContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#F9FAFB',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    headerTextContainer: {
        flex: 1,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111827',
        letterSpacing: -0.3,
    },
    headerSubtitle: {
        fontSize: 13,
        color: '#6B7280',
        marginTop: 2,
    },
    messagesContainer: {
        flex: 1,
    },
    messagesContent: {
        padding: 16,
        paddingBottom: 8,
    },
    messageWrapper: {
        marginBottom: 12,
        flexDirection: 'row',
    },
    userMessageWrapper: {
        justifyContent: 'flex-end',
    },
    iraMessageWrapper: {
        justifyContent: 'flex-start',
    },
    messageBubble: {
        maxWidth: '80%',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 20,
    },
    userBubble: {
        backgroundColor: '#4A4E69',
        borderBottomRightRadius: 4,
    },
    iraBubble: {
        backgroundColor: '#FFFFFF',
        borderBottomLeftRadius: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    messageText: {
        fontSize: 15,
        lineHeight: 20,
    },
    userText: {
        color: '#FFFFFF',
    },
    iraText: {
        color: '#1F2937',
    },
    typingIndicator: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 4,
    },
    typingDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#9CA3AF',
        marginHorizontal: 2,
    },
    typingDot1: {
        opacity: 0.4,
    },
    typingDot2: {
        opacity: 0.6,
    },
    typingDot3: {
        opacity: 0.8,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        paddingHorizontal: 16,
        paddingVertical: 12,
        paddingBottom: 100,
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
    },
    input: {
        flex: 1,
        backgroundColor: '#F9FAFB',
        borderRadius: 24,
        paddingHorizontal: 16,
        paddingVertical: 10,
        fontSize: 15,
        color: '#111827',
        marginRight: 8,
        maxHeight: 100,
    },
    sendButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#4A4E69',
        justifyContent: 'center',
        alignItems: 'center',
    },
    sendButtonDisabled: {
        backgroundColor: '#F3F4F6',
    },
});
