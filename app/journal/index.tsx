import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    FlatList,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function JournalScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const [entries, setEntries] = useState<any[]>([]);
    const [newEntry, setNewEntry] = useState('');
    const [isInputVisible, setIsInputVisible] = useState(false);

    useEffect(() => {
        loadEntries();
    }, []);

    const loadEntries = async () => {
        try {
            const data = await AsyncStorage.getItem('journalEntries');
            if (data) {
                setEntries(JSON.parse(data));
            }
        } catch (e) {
            console.error(e);
        }
    };

    const handleSave = async () => {
        if (!newEntry.trim()) return;

        const entry = {
            id: Date.now().toString(),
            date: new Date().toISOString(),
            text: newEntry.trim(),
        };

        const updatedEntries = [entry, ...entries];
        setEntries(updatedEntries);
        await AsyncStorage.setItem('journalEntries', JSON.stringify(updatedEntries));
        setNewEntry('');
        setIsInputVisible(false);
    };

    const renderItem = ({ item }: { item: any }) => (
        <View style={styles.card}>
            <Text style={styles.entryDate}>
                {new Date(item.date).toLocaleDateString()} • {new Date(item.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
            <Text style={styles.entryText}>{item.text}</Text>
        </View>
    );

    return (
        <KeyboardAvoidingView
            style={[styles.container, { paddingTop: insets.top }]}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#2D3142" />
                </TouchableOpacity>
                <Text style={styles.title}>Journal</Text>
                <View style={{ width: 40 }} />
            </View>

            <FlatList
                data={entries}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Ionicons name="journal-outline" size={64} color="#DDD" />
                        <Text style={styles.emptyText}>No entries yet. Start writing!</Text>
                    </View>
                }
            />

            {isInputVisible ? (
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Write your thoughts..."
                        multiline
                        value={newEntry}
                        onChangeText={setNewEntry}
                        autoFocus
                    />
                    <View style={styles.inputActions}>
                        <TouchableOpacity onPress={() => setIsInputVisible(false)} style={styles.cancelButton}>
                            <Text style={styles.cancelText}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={handleSave} style={styles.saveButton}>
                            <Text style={styles.saveText}>Save</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            ) : (
                <TouchableOpacity
                    style={[styles.fab, { bottom: insets.bottom + 20 }]}
                    onPress={() => setIsInputVisible(true)}
                >
                    <Ionicons name="add" size={32} color="#FFF" />
                </TouchableOpacity>
            )}
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F8F6',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    backButton: {
        padding: 8,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#2D3142',
    },
    listContent: {
        padding: 20,
        paddingBottom: 100,
    },
    card: {
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    entryDate: {
        fontSize: 12,
        color: '#999',
        marginBottom: 8,
    },
    entryText: {
        fontSize: 16,
        color: '#2D3142',
        lineHeight: 24,
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 100,
    },
    emptyText: {
        marginTop: 16,
        color: '#999',
        fontSize: 16,
    },
    fab: {
        position: 'absolute',
        right: 24,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#EF6C00',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    inputContainer: {
        backgroundColor: '#FFF',
        padding: 16,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 16,
    },
    input: {
        fontSize: 16,
        minHeight: 100,
        textAlignVertical: 'top',
        marginBottom: 16,
    },
    inputActions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 16,
    },
    cancelButton: {
        padding: 12,
    },
    cancelText: {
        color: '#757575',
        fontWeight: '600',
    },
    saveButton: {
        backgroundColor: '#2D3142',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 24,
    },
    saveText: {
        color: '#FFF',
        fontWeight: 'bold',
    },
});
