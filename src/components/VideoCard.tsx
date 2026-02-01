import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions, Keyboard } from 'react-native';
import { usePlayer } from '../context/PlayerContext';
import LinearGradient from 'react-native-linear-gradient';

interface VideoCardProps {
    video: any;
    isFeatured?: boolean; // New prop for hero style
}

const VideoCard: React.FC<VideoCardProps> = ({ video, isFeatured = false }) => {
    const { playVideo } = usePlayer();
    const { id, snippet } = video;
    const videoId = id.videoId || id;

    const handlePress = () => {
        Keyboard.dismiss();
        playVideo({ ...video, id: { videoId } });
    };

    return (
        <TouchableOpacity
            style={[styles.container, isFeatured && styles.featuredContainer]}
            onPress={handlePress}
            activeOpacity={0.9}
        >
            <View style={styles.thumbnailContainer}>
                <Image
                    source={{ uri: snippet.thumbnails.high.url }}
                    style={styles.thumbnail}
                    resizeMode="cover"
                />
                {/* Gradient Overlay for text readability on featured/hero cards */}
                {isFeatured && (
                    <LinearGradient
                        colors={['transparent', 'rgba(0,0,0,0.8)']}
                        style={styles.gradient}
                    />
                )}
                <View style={styles.durationBadge}>
                    <Text style={styles.durationText}>12:34</Text>
                </View>
            </View>

            <View style={[styles.infoContainer, isFeatured && styles.featuredInfo]}>
                {!isFeatured && (
                    <Image
                        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/149/149071.png' }}
                        style={styles.avatar}
                    />
                )}
                <View style={styles.textContainer}>
                    <Text style={[styles.title, isFeatured && styles.featuredTitle]} numberOfLines={2}>
                        {snippet.title}
                    </Text>
                    <Text style={styles.channel}>
                        {snippet.channelTitle} • 1M views • 1 day ago
                    </Text>
                </View>
                {!isFeatured && (
                    <TouchableOpacity style={styles.menuButton}>
                        <Text style={{ color: '#aaa', fontSize: 16 }}>⋮</Text>
                    </TouchableOpacity>
                )}
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: 20,
        overflow: 'hidden',
        elevation: 5, // Android shadow
        shadowColor: "#000", // iOS shadow
        marginBottom: 24, // More breathing room between cards
        backgroundColor: '#0f0f0f',
    },
    featuredContainer: {
        // Feature card styles if needed, or same as edge-to-edge
        marginBottom: 24,
    },
    thumbnailContainer: {
        width: '100%',
        aspectRatio: 16 / 9,
        backgroundColor: '#1e1e1e', // Placeholder color while loading
    },
    thumbnail: {
        width: '100%',
        height: '100%',
    },
    image: { // In case used elsewhere
        width: '100%',
        height: '100%',
    },
    gradient: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: '50%',
    },
    infoContainer: {
        flexDirection: 'row',
        paddingTop: 12,
        paddingHorizontal: 12, // Keep padding for text info, but thumb is edge-to-edge
    },
    featuredInfo: {
        paddingHorizontal: 12,
    },
    avatar: {
        width: 36,
        height: 36,
        borderRadius: 18,
        marginRight: 12,
        backgroundColor: '#333',
    },
    textContainer: {
        flex: 1,
    },
    title: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '500', // Cleaner font weight
        lineHeight: 22, // Better readability
        marginBottom: 4,
    },
    featuredTitle: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    channel: {
        color: '#aaa',
        fontSize: 12,
        lineHeight: 18,
    },
    menuButton: {
        width: 20,
        height: 20,
        alignItems: 'flex-end',
    },
    durationBadge: {
        position: 'absolute',
        bottom: 8,
        right: 8,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
    },
    durationText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '500',
    },
});

export default React.memo(VideoCard);
