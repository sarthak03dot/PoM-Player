import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, FlatList, ActivityIndicator } from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';
import { usePlayer } from '../context/PlayerContext';
import { PlayIcon } from './icons/PlayIcon';
import { PauseIcon } from './icons/PauseIcon';
import { CloseIcon } from './icons/CloseIcon';
import { ChevronDownIcon } from './icons/ChevronDownIcon';
import { SettingsIcon } from './icons/SettingsIcon';
import { SettingsModal } from './SettingsModal';
import { getRelatedVideos } from '../api/service';
import VideoCard from './VideoCard';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');
const MINI_HEIGHT = 60;
const TAB_BAR_HEIGHT = 60;

const MiniPlayer = () => {
    const insets = useSafeAreaInsets();
    const { currentVideo, isMinimized, minimizeVideo, maximizeVideo, closeVideo, isFullScreen, toggleFullScreen } = usePlayer();
    const [playing, setPlaying] = useState(true);
    const [relatedVideos, setRelatedVideos] = useState([]);
    const [loadingRelated, setLoadingRelated] = useState(false);
    const [settingsVisible, setSettingsVisible] = useState(false);
    const [playbackRate, setPlaybackRate] = useState(1);

    useEffect(() => {
        const subscription = Dimensions.addEventListener('change', ({ window }) => {
            if (window.width > window.height) {
                // Landscape
                // We might want to auto-trigger FS, or let the user decide.
                // For now, let's keep it manual or simple.
                // If we want auto:
                // if (!isFullScreen) toggleFullScreen();
            }
        });
        return () => subscription?.remove();
    }, []);

    useEffect(() => {
        if (currentVideo && !isMinimized) {
            setPlaying(true); // Auto-play when video changes or is maximized
            fetchRelated();
        }
    }, [currentVideo, isMinimized]);

    const fetchRelated = async () => {
        if (!currentVideo?.id?.videoId) {
            return;
        }
        setLoadingRelated(true);
        try {
            const videos = await getRelatedVideos(currentVideo.id.videoId, currentVideo.snippet.title);
            setRelatedVideos(videos);
        } catch (error) {
            console.error('Failed to fetch related:', error);
        } finally {
            setLoadingRelated(false);
        }
    };

    const onStateChange = useCallback((state: string) => {
        if (state === 'ended') {
            setPlaying(false);
        }
    }, []);

    if (!currentVideo) return null;

    const togglePlay = () => setPlaying((prev) => !prev);

    if (isMinimized) {
        return (
            <View style={[styles.miniContainer, { bottom: TAB_BAR_HEIGHT + insets.bottom }]}>
                <TouchableOpacity style={styles.miniPlayerContent} onPress={maximizeVideo} activeOpacity={0.9}>
                    <View style={styles.miniPlayerWrapper}>
                        <YoutubePlayer
                            height={MINI_HEIGHT}
                            width={110}
                            videoId={currentVideo.id.videoId}
                            play={playing}
                            onChangeState={onStateChange}
                            webViewProps={{
                                androidLayerType: 'hardware',
                                opensInlinePlayer: true,
                                mediaPlaybackRequiresUserAction: false,
                                allowsInlineMediaPlayback: true,
                                javaScriptEnabled: true,
                                domStorageEnabled: true,
                                startInLoadingState: true,
                            }}
                            initialPlayerParams={{
                                modestbranding: true,
                                rel: false,
                                iv_load_policy: 3,
                                controls: false, // No controls in mini mode
                            }}
                        />
                    </View>

                    <View style={styles.miniInfo}>
                        <Text style={styles.miniTitle} numberOfLines={1}>{currentVideo.snippet.title}</Text>
                        <Text style={styles.miniChannel}>{currentVideo.snippet.channelTitle}</Text>
                    </View>
                </TouchableOpacity>

                <View style={styles.miniControls}>
                    <TouchableOpacity onPress={togglePlay} style={styles.controlButton}>
                        {playing ? <PauseIcon size={26} color="#fff" /> : <PlayIcon size={26} color="#fff" />}
                    </TouchableOpacity>
                    <TouchableOpacity onPress={closeVideo} style={styles.controlButton}>
                        <CloseIcon size={26} color="#fff" />
                    </TouchableOpacity>
                </View>
                {/* Progress bar could go here */}
                <View style={[styles.progressBar, { width: '30%' }]} />
            </View>
        );
    }



    // Full Screen Mode
    const renderHeader = () => {
        if (isFullScreen) {
            return (
                <View style={{ flex: 1, backgroundColor: 'black', justifyContent: 'center', alignItems: 'center', width: '100%', height: '100%' }}>
                    <YoutubePlayer
                        height={Dimensions.get('window').height}
                        width={Dimensions.get('window').width}
                        videoId={currentVideo.id.videoId}
                        play={playing}
                        playbackRate={playbackRate}
                        onChangeState={onStateChange}
                        initialPlayerParams={{
                            modestbranding: true,
                            rel: false,
                            iv_load_policy: 3,
                            cc_load_policy: 0,
                            preventFullScreen: true,
                        }}
                    />
                    <View style={{ position: 'absolute', top: 20, right: 20, flexDirection: 'row', zIndex: 3000 }}>
                        <TouchableOpacity style={{ marginRight: 20 }} onPress={() => setSettingsVisible(true)}>
                            <SettingsIcon size={32} color="#fff" />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={toggleFullScreen}>
                            <ChevronDownIcon size={32} color="#fff" />
                        </TouchableOpacity>
                    </View>
                </View>
            );
        }

        return (
            <>
                <View style={styles.videoWrapper}>
                    <YoutubePlayer
                        height={width * 0.5625}
                        width={width}
                        videoId={currentVideo.id.videoId}
                        play={playing}
                        playbackRate={playbackRate}
                        onChangeState={onStateChange}
                        initialPlayerParams={{
                            modestbranding: true,
                            rel: false, // Don't show related videos at end
                            iv_load_policy: 3, // Hide annotations
                            cc_load_policy: 0,
                            preventFullScreen: true, // We handle FS manually if needed
                        }}
                    />
                    {/* Settings Overlay for Portrait Mode */}
                    <View style={{ position: 'absolute', top: 10, right: 10, zIndex: 10 }}>
                        <TouchableOpacity onPress={() => setSettingsVisible(true)}>
                            <SettingsIcon size={24} color="#fff" />
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.fullInfo}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <Text style={[styles.fullTitle, { flex: 1 }]}>{currentVideo.snippet.title}</Text>
                        <View style={{ flexDirection: 'row' }}>
                            <TouchableOpacity onPress={toggleFullScreen} style={{ padding: 5, marginRight: 10 }}>
                                {/* Determine Icon later, for now just text or reuse expand */}
                                <Text style={{ color: 'white' }}>FS</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={minimizeVideo} style={{ padding: 5 }}>
                                <ChevronDownIcon size={28} color="#fff" />
                            </TouchableOpacity>
                        </View>
                    </View>
                    {/* ... rest of info ... */}
                    <View style={styles.channelRow}>
                        <Text style={styles.fullChannel}>{currentVideo.snippet.channelTitle}</Text>
                    </View>

                    <View style={styles.descriptionContainer}>
                        <Text style={styles.description} numberOfLines={isMinimized ? 1 : 3}>{currentVideo.snippet.description}</Text>
                    </View>
                    <Text style={styles.relatedLabel}>Up Next</Text>
                </View>
            </>
        );
    };

    if (isFullScreen) {
        return (
            <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 3000, backgroundColor: 'black' }}>
                {renderHeader()}
                <SettingsModal
                    visible={settingsVisible}
                    onClose={() => setSettingsVisible(false)}
                    currentSpeed={playbackRate}
                    onSelectSpeed={setPlaybackRate}
                />
            </View>
        );
    }

    return (
        <View style={[styles.fullContainer, {
            top: 60 + insets.top, // Below Global Header
            bottom: TAB_BAR_HEIGHT + insets.bottom + 50 // Above Tab Bar (added 50 buffer)
        }]}>
            <FlatList
                data={relatedVideos}
                keyExtractor={(item: any) => item.id.videoId || item.id}
                renderItem={({ item }) => <VideoCard video={item} />}
                ListHeaderComponent={renderHeader}
                contentContainerStyle={{ paddingBottom: 20 }}
                showsVerticalScrollIndicator={false}
                ListFooterComponent={loadingRelated ? <ActivityIndicator color="#fff" /> : null}
                ListEmptyComponent={!loadingRelated ? <Text style={{ color: '#aaa', textAlign: 'center', marginTop: 20 }}>No related videos found</Text> : null}
            />
            <SettingsModal
                visible={settingsVisible}
                onClose={() => setSettingsVisible(false)}
                currentSpeed={playbackRate}
                onSelectSpeed={setPlaybackRate}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    // Minimized Types
    miniContainer: {
        position: 'absolute',
        left: 0,
        right: 0,
        height: MINI_HEIGHT,
        backgroundColor: '#212121', // YouTube uses this slightly lighter dark
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 0, // Edge to edge
        zIndex: 1000,
    },
    miniPlayerContent: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        height: '100%',
    },
    miniPlayerWrapper: {
        width: 110,
        height: '100%',
        justifyContent: 'center',
        backgroundColor: '#000',
        overflow: 'hidden',
    },
    miniInfo: {
        flex: 1,
        paddingHorizontal: 12,
        justifyContent: 'center',
    },
    miniTitle: {
        color: '#fff',
        fontSize: 13,
        fontWeight: '500',
        marginBottom: 2,
    },
    miniChannel: {
        color: '#aaa',
        fontSize: 11,
    },
    miniControls: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingRight: 10,
    },
    controlButton: {
        padding: 8,
    },
    progressBar: {
        position: 'absolute',
        top: -1,
        left: 0,
        height: 1,
        backgroundColor: 'red',
        zIndex: 1001,
    },

    // Full Screen Types
    fullContainer: {
        position: 'absolute',
        left: 0,
        right: 0,
        backgroundColor: '#0f0f0f',
        zIndex: 2000,
        justifyContent: 'flex-start',
    },
    fullHeader: {
        paddingTop: 10, // Safe area
        paddingHorizontal: 10,
        height: 60,
        justifyContent: 'center',
    },
    dismissButton: {
        padding: 10,
    },
    videoWrapper: {
        width: '100%',
        aspectRatio: 16 / 9,
        backgroundColor: '#000',
    },
    fullInfo: {
        padding: 16,
    },
    fullTitle: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 8,
        lineHeight: 26,
    },
    channelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    fullChannel: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '500',
    },
    actionRow: {
        // ...
    },
    descriptionContainer: {
        backgroundColor: '#2a2a2a',
        padding: 12,
        borderRadius: 12,
        marginTop: 10,
    },
    description: {
        color: '#fff',
        fontSize: 14,
        lineHeight: 20,
    },
    relatedLabel: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 20,
        marginBottom: 10,
    }
});

export default MiniPlayer;

