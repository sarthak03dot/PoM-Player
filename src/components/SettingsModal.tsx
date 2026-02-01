import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, TouchableWithoutFeedback, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CloseIcon } from './icons/CloseIcon';

interface SettingsModalProps {
    visible: boolean;
    onClose: () => void;
    currentSpeed: number;
    onSelectSpeed: (speed: number) => void;
}

const speeds = [0.25, 0.5, 0.75, 1.0, 1.25, 1.5, 1.75, 2.0];

export const SettingsModal: React.FC<SettingsModalProps> = ({ visible, onClose, currentSpeed, onSelectSpeed }) => {
    const insets = useSafeAreaInsets();

    const handleSelectSpeed = (speed: number) => {
        onSelectSpeed(speed);
        onClose();
    };

    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="slide"
            onRequestClose={onClose}
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.overlay}>
                    <TouchableWithoutFeedback>
                        <View style={[styles.container, { paddingBottom: insets.bottom + 20 }]}>
                            <View style={styles.header}>
                                <Text style={styles.title}>Playback Service</Text>
                                <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                                    <CloseIcon size={24} color="#fff" />
                                </TouchableOpacity>
                            </View>

                            <ScrollView showsVerticalScrollIndicator={false}>
                                <Text style={styles.sectionTitle}>Playback Speed</Text>
                                <View style={styles.optionsGrid}>
                                    {speeds.map((speed) => (
                                        <TouchableOpacity
                                            key={speed}
                                            style={[styles.optionButton, currentSpeed === speed && styles.activeOption]}
                                            onPress={() => handleSelectSpeed(speed)}
                                        >
                                            <Text style={[styles.optionText, currentSpeed === speed && styles.activeOptionText]}>
                                                {speed === 1.0 ? 'Normal' : `${speed}x`}
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>

                                <Text style={styles.sectionTitle}>Quality</Text>
                                <Text style={styles.infoText}>Auto (Optimized for Connection)</Text>
                                {/* Quality selection is restricted by YouTube IFrame API to mostly Auto or hint based, 
                                    changing it manually works best with 'setPlaybackQuality' but isn't always reliable on mobile webview. 
                                    Sticking to Speed for now as requested. */}
                            </ScrollView>
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)', // Darker overlay
        justifyContent: 'flex-end',
    },
    container: {
        backgroundColor: '#1e1e1e',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
        maxHeight: '70%',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
        paddingBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#333',
    },
    title: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    closeButton: {
        padding: 5,
        backgroundColor: '#333',
        borderRadius: 20,
    },
    sectionTitle: {
        color: '#aaa',
        fontSize: 13,
        fontWeight: '700',
        marginBottom: 12,
        marginTop: 15,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    optionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    optionButton: {
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 12,
        backgroundColor: '#2a2a2a',
        marginBottom: 8,
        minWidth: 70,
        alignItems: 'center',
    },
    activeOption: {
        backgroundColor: '#fff',
    },
    optionText: {
        color: '#eee',
        fontSize: 14,
        fontWeight: '500',
    },
    activeOptionText: {
        color: '#000',
        fontWeight: 'bold',
    },
    infoText: {
        color: '#888',
        fontSize: 14,
        fontStyle: 'italic',
        marginTop: 5,
    },
});
