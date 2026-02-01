import React, { createContext, useState, useContext, ReactNode } from 'react';

interface Video {
    id: { videoId: string };
    snippet: {
        title: string;
        channelTitle: string;
        thumbnails: {
            high: { url: string };
        };
        description: string;
    };
}

interface PlayerContextType {
    currentVideo: Video | null;
    isMinimized: boolean;
    isFullScreen: boolean;
    playVideo: (video: Video) => void;
    minimizeVideo: () => void;
    maximizeVideo: () => void;
    closeVideo: () => void;
    toggleFullScreen: () => void;
    setIsFullScreen: (value: boolean) => void;
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export const PlayerProvider = ({ children }: { children: ReactNode }) => {
    const [currentVideo, setCurrentVideo] = useState<Video | null>(null);
    const [isMinimized, setIsMinimized] = useState(false);
    const [isFullScreen, setIsFullScreen] = useState(false);

    const playVideo = (video: Video) => {
        setCurrentVideo(video);
        setIsMinimized(false);
        setIsFullScreen(false);
    };

    const minimizeVideo = () => {
        setIsMinimized(true);
        setIsFullScreen(false);
    };
    const maximizeVideo = () => setIsMinimized(false);
    const closeVideo = () => {
        setCurrentVideo(null);
        setIsFullScreen(false);
    };
    const toggleFullScreen = () => setIsFullScreen(prev => !prev);

    return (
        <PlayerContext.Provider
            value={{ currentVideo, isMinimized, isFullScreen, playVideo, minimizeVideo, maximizeVideo, closeVideo, toggleFullScreen, setIsFullScreen }}
        >
            {children}
        </PlayerContext.Provider>
    );
};

export const usePlayer = () => {
    const context = useContext(PlayerContext);
    if (!context) throw new Error('usePlayer must be used within a PlayerProvider');
    return context;
};
