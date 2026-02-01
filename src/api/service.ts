import axios from 'axios';
import { API_KEY, BASE_URL } from '../utils/constants';

const api = axios.create({
    baseURL: BASE_URL,
    params: {
        key: API_KEY,
    },
});

export const searchVideos = async (query: string) => {
    try {
        const response = await api.get('/search', {
            params: {
                part: 'snippet',
                q: query,
                maxResults: 20,
                type: 'video',
            },
        });
        return response.data.items;
    } catch (error) {
        console.error('Error searching videos:', error);
        throw error;
    }
};

export const getTrendingVideos = async () => {
    try {
        const response = await api.get('/videos', {
            params: {
                part: 'snippet,statistics',
                chart: 'mostPopular',
                regionCode: 'US',
                maxResults: 20,
            },
        });
        return response.data.items;
    } catch (error) {
        console.error('Error fetching trending videos:', error);
        throw error;
    }
};

export const getVideoDetails = async (videoId: string) => {
    try {
        const response = await api.get('/videos', {
            params: {
                part: 'snippet,statistics',
                id: videoId
            }
        });
        return response.data;
    } catch (error) {
        console.error("Error getting video details", error);
        throw error;
    }
}

export const getRelatedVideos = async (_videoId: string, title?: string) => {
    if (!title) {
        throw new Error("Title is required for related videos search");
    }
    return searchVideos(title);
};

