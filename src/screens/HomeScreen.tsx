import React, { useEffect, useState } from 'react';
import { View, FlatList, ActivityIndicator, StyleSheet, SafeAreaView, TouchableOpacity, Image, StatusBar } from 'react-native';
import { getTrendingVideos } from '../api/service';
import VideoCard from '../components/VideoCard';
import { CastIcon } from '../components/icons/CastIcon';
import { NotificationIcon } from '../components/icons/NotificationIcon';
import { SearchIcon } from '../components/icons/SearchIcon';
import LinearGradient from 'react-native-linear-gradient';

import { useNavigation } from '@react-navigation/native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

const HomeScreen = () => {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation<any>();
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchVideos();
    }, []);

    const fetchVideos = async () => {
        try {
            const data = await getTrendingVideos();
            setVideos(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#ff0000" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
            {/* Background Gradient */}
            <LinearGradient
                colors={['#1e1e1e', '#000000']}
                style={styles.background}
            />

            <View style={{ flex: 1 }}>
                <FlatList
                    data={videos}
                    keyExtractor={(item: any) => item.id.videoId || item.id}
                    renderItem={({ item, index }) => (
                        <VideoCard video={item} isFeatured={index === 0} />
                    )}
                    contentContainerStyle={{ paddingBottom: 100, paddingTop: 10, paddingHorizontal: 16 }}
                    showsVerticalScrollIndicator={false}
                    initialNumToRender={5}
                    maxToRenderPerBatch={5}
                    windowSize={10}
                    removeClippedSubviews={true}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f0f0f',
    },
    background: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#0f0f0f',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingBottom: 10,
        backgroundColor: 'transparent',
    },
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconButton: {
        marginLeft: 18,
    },
});

export default HomeScreen;
