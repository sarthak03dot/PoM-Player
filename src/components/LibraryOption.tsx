import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface LibraryOptionProps {
    icon: React.ReactNode;
    title: string;
    subtitle?: string;
    onPress?: () => void;
}

export const LibraryOption: React.FC<LibraryOptionProps> = ({ icon, title, subtitle, onPress }) => {
    return (
        <TouchableOpacity style={styles.container} onPress={onPress}>
            <View style={styles.iconContainer}>
                {icon}
            </View>
            <View style={styles.textContainer}>
                <Text style={styles.title}>{title}</Text>
                {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 16,
    },
    iconContainer: {
        width: 30,
        alignItems: 'center',
        marginRight: 20,
    },
    textContainer: {
        flex: 1,
    },
    title: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '500',
    },
    subtitle: {
        color: '#aaa',
        fontSize: 12,
        marginTop: 2,
    },
});
