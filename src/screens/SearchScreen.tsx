import React, { useState, useEffect } from 'react';
import { View, TextInput, FlatList, StyleSheet, TouchableOpacity, Text, Keyboard } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { searchVideos } from '../api/service';
import VideoCard from '../components/VideoCard';
import { SearchIcon } from '../components/icons/SearchIcon';
import { getSearchHistory, saveSearchHistory, clearHistory } from '../utils/StorageUtils';

const SearchScreen = () => {
    const insets = useSafeAreaInsets();
    const [query, setQuery] = useState('');
    const [videos, setVideos] = useState([]);
    const [history, setHistory] = useState<string[]>([]);
    const [showHistory, setShowHistory] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {
        const storedHistory = await getSearchHistory();
        setHistory(storedHistory);
    };

    const handleSearch = async (text: string = query) => {
        if (!text.trim()) return;
        setQuery(text);
        setShowHistory(false);
        setError(null); // Clear previous errors
        Keyboard.dismiss();

        try {
            await saveSearchHistory(text);
            loadHistory(); // Refresh history list
            const data = await searchVideos(text);
            setVideos(data);
        } catch (err: any) {
            console.error(err);
            if (err.response?.status === 403) {
                setError("YouTube API Quota Exceeded. Please update the API Key.");
            } else {
                setError("Failed to fetch results. Please try again.");
            }
        }
    };

    const handleHistoryItemPress = (item: string) => {
        handleSearch(item);
    };

    const clearAllHistory = async () => {
        await clearHistory();
        setHistory([]);
    };

    return (
        <View style={styles.container}>
            <View style={[styles.searchHeader, { paddingTop: insets.top + 10 }]}>
                <View style={styles.inputContainer}>
                    <SearchIcon size={18} color="#888" />
                    <TextInput
                        style={styles.input}
                        placeholder="Search PoM Player"
                        placeholderTextColor="#888"
                        value={query}
                        onChangeText={(text) => {
                            setQuery(text);
                            if (text.length === 0) setShowHistory(true);
                        }}
                        onSubmitEditing={() => handleSearch()}
                        returnKeyType="search"
                        autoFocus
                    />
                    {query.length > 0 && (
                        <TouchableOpacity onPress={() => {
                            setQuery('');
                            setShowHistory(true);
                        }}>
                            <Text style={{ color: '#fff', fontSize: 18, paddingHorizontal: 5 }}>×</Text>
                        </TouchableOpacity>
                    )}
                </View>
                <TouchableOpacity onPress={() => handleSearch()}>
                    <Text style={styles.cancelText}>Search</Text>
                </TouchableOpacity>
            </View>

            {showHistory && history.length > 0 ? (
                <View style={{ flex: 1 }}>
                    <View style={styles.historyHeader}>
                        <Text style={styles.historyTitle}>Recent Searches</Text>
                        <TouchableOpacity onPress={clearAllHistory}>
                            <Text style={styles.clearText}>Clear</Text>
                        </TouchableOpacity>
                    </View>
                    <FlatList
                        data={history}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({ item }) => (
                            <TouchableOpacity style={styles.historyItem} onPress={() => handleHistoryItemPress(item)}>
                                <Text style={{ marginRight: 15, fontSize: 16 }}>🕒</Text>
                                <Text style={styles.historyText}>{item}</Text>
                                <View style={{ flex: 1, alignItems: 'flex-end' }}>
                                    <Text style={{ color: '#aaa', fontSize: 20 }}>↖</Text>
                                </View>
                            </TouchableOpacity>
                        )}
                        keyboardShouldPersistTaps="handled"
                    />
                </View>
            ) : error ? (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
                    <Text style={{ color: '#ff4444', fontSize: 16, textAlign: 'center', marginBottom: 10 }}>
                        {error}
                    </Text>
                    <TouchableOpacity onPress={() => handleSearch(query)} style={{ padding: 10, backgroundColor: '#333', borderRadius: 5 }}>
                        <Text style={{ color: '#fff' }}>Retry</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <FlatList
                    data={videos}
                    keyboardShouldPersistTaps="handled"
                    keyExtractor={(item: any) => item.id.videoId}
                    renderItem={({ item }) => <VideoCard video={item} />}
                    contentContainerStyle={{ paddingBottom: 100 }}
                    initialNumToRender={5}
                    maxToRenderPerBatch={5}
                    windowSize={10}
                    removeClippedSubviews={true}
                    ListEmptyComponent={query.length > 0 && !showHistory ? <Text style={{ color: '#aaa', textAlign: 'center', marginTop: 20 }}>No results found.</Text> : null}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f0f0f',
    },
    searchHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingBottom: 12,
        backgroundColor: '#0f0f0f',
        borderBottomWidth: 1,
        borderBottomColor: '#222',
    },
    inputContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#222', // Darker input background
        borderRadius: 20, // Rounded Search Bar
        paddingHorizontal: 14,
        height: 44,
        marginRight: 10,
    },
    input: {
        flex: 1,
        color: '#fff',
        marginLeft: 10,
        fontSize: 16,
        paddingVertical: 0,
    },
    cancelText: {
        color: '#fff', // Use brand color or white
        fontSize: 16,
        fontWeight: '500',
    },
    historyContainer: {
        flex: 1,
        padding: 15,
    },
    historyHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
    },
    historyTitle: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    clearText: {
        color: '#aaa',
        fontSize: 14,
    },
    historyItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 16,
    },
    historyText: {
        color: '#eee',
        fontSize: 16,
        flex: 1,
    },
});

export default SearchScreen;
