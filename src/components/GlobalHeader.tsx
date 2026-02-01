import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { CastIcon } from './icons/CastIcon';
import { NotificationIcon } from './icons/NotificationIcon';
import { SearchIcon } from './icons/SearchIcon';

const GlobalHeader = () => {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation<any>();

    return (
        <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
            <View style={styles.logoContainer}>
                <Image
                    source={require('../assets/logo.png')}
                    style={{ width: 120, height: 40 }}
                    resizeMode="contain"
                />
            </View>
            <View style={styles.actions}>
                <TouchableOpacity style={styles.iconButton}>
                    <CastIcon size={22} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.iconButton}>
                    <NotificationIcon size={22} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Search')}>
                    <SearchIcon size={22} />
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingBottom: 12, // Increased padding
        backgroundColor: '#0f0f0f',
        zIndex: 3000,
        borderBottomWidth: 1, // Subtle separation
        borderBottomColor: '#272727', // Subtle gray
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
        marginLeft: 20, // Increased spacing
    },
});

export default GlobalHeader;
