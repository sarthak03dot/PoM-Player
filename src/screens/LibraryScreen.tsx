import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LibraryOption } from '../components/LibraryOption';
import { LibraryIcon } from '../components/icons/LibraryIcon';
import { getSearchHistory } from '../utils/StorageUtils'; // Re-using history logic for demo or create new video history later

// Mock Data for "Recents"
const RECENT_VIDEOS = [
    { id: '1', title: 'Relaxing Rain', thumb: 'https://img.youtube.com/vi/q76bMs-NwRk/hqdefault.jpg' },
    { id: '2', title: 'Lofi Hip Hop', thumb: 'https://img.youtube.com/vi/5qap5aO4i9A/hqdefault.jpg' },
    { id: '3', title: 'Coding Music', thumb: 'https://img.youtube.com/vi/_4kLioMoMrk/hqdefault.jpg' },
];

const LibraryScreen = () => {
    const insets = useSafeAreaInsets();

    const renderRecentItem = ({ item }: { item: any }) => (
        <TouchableOpacity style={styles.recentItem}>
            <Image source={{ uri: item.thumb }} style={styles.recentThumb} />
            <View style={styles.recentInfo}>
                <Text style={styles.recentTitle} numberOfLines={2}>{item.title}</Text>
                <Text style={styles.recentMeta}>Continue watching</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <ScrollView style={[styles.container, { paddingTop: insets.top }]} contentContainerStyle={{ paddingBottom: 100 }}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Library</Text>
            </View>

            {/* Recent Section */}
            <View style={styles.section}>
                <Text style={styles.sectionHeader}>Recent</Text>
                <FlatList
                    data={RECENT_VIDEOS}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={item => item.id}
                    renderItem={renderRecentItem}
                    contentContainerStyle={styles.recentList}
                />
            </View>

            {/* Menu Options */}
            <View style={styles.menuContainer}>
                <LibraryOption
                    icon={<Text style={{ fontSize: 20 }}>🕒</Text>}
                    title="History"
                    subtitle="View your watch history"
                />
                <LibraryOption
                    icon={<Text style={{ fontSize: 20 }}>📺</Text>}
                    title="Your Videos"
                />
                <LibraryOption
                    icon={<Text style={{ fontSize: 20 }}>⬇️</Text>}
                    title="Downloads"
                    subtitle="2 videos recommended"
                />
                <LibraryOption
                    icon={<Text style={{ fontSize: 20 }}>🎬</Text>}
                    title="Movies"
                />
                <LibraryOption
                    icon={<Text style={{ fontSize: 20 }}>⏱️</Text>}
                    title="Watch Later"
                    subtitle="Video selection (Unwatched)"
                />
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionHeader}>Playlists</Text>
                <LibraryOption
                    icon={<Text style={{ fontSize: 20 }}>👍</Text>}
                    title="Liked Videos"
                    subtitle="Auto-generated playlist"
                />
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f0f0f',
    },
    header: {
        paddingHorizontal: 16,
        paddingVertical: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerTitle: {
        color: '#fff',
        fontSize: 28,
        fontWeight: 'bold',
    },
    section: {
        marginTop: 20,
    },
    sectionHeader: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        marginLeft: 16,
        marginBottom: 12,
    },
    recentList: {
        paddingHorizontal: 16,
    },
    recentItem: {
        marginRight: 16,
        width: 140,
    },
    recentThumb: {
        width: 140,
        height: 80,
        borderRadius: 8,
        backgroundColor: '#333',
    },
    recentInfo: {
        marginTop: 8,
    },
    recentTitle: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '500',
    },
    recentMeta: {
        color: '#aaa',
        fontSize: 12,
        marginTop: 2,
    },
    menuContainer: {
        marginTop: 20,
        borderTopWidth: 1,
        borderTopColor: '#222',
        borderBottomWidth: 1,
        borderBottomColor: '#222',
    },
});

export default LibraryScreen;
