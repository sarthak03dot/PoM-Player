import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
    HOME_FEED: 'HOME_FEED_CACHE',
    SEARCH_HISTORY: 'SEARCH_HISTORY_CACHE',
};

export const saveHomeFeed = async (data: any) => {
    try {
        await AsyncStorage.setItem(KEYS.HOME_FEED, JSON.stringify(data));
    } catch (e) {
        console.error('Failed to save home feed', e);
    }
};

export const getHomeFeed = async () => {
    try {
        const jsonValue = await AsyncStorage.getItem(KEYS.HOME_FEED);
        return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (e) {
        console.error('Failed to fetch home feed cache', e);
        return null;
    }
};

export const saveSearchHistory = async (query: string) => {
    try {
        let history = await getSearchHistory();
        // Remove duplicate if exists, add to front
        history = history.filter((item: string) => item.toLowerCase() !== query.toLowerCase());
        history.unshift(query);
        // Limit to 20 items
        if (history.length > 20) history.pop();

        await AsyncStorage.setItem(KEYS.SEARCH_HISTORY, JSON.stringify(history));
    } catch (e) {
        console.error('Failed to save search history', e);
    }
};

export const getSearchHistory = async () => {
    try {
        const jsonValue = await AsyncStorage.getItem(KEYS.SEARCH_HISTORY);
        return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
        console.error('Failed to fetch search history', e);
        return [];
    }
};

export const clearHistory = async () => {
    try {
        await AsyncStorage.removeItem(KEYS.SEARCH_HISTORY);
    } catch (e) {
        console.error('Failed to clear history', e);
    }
};
