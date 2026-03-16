import React from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity } from 'react-native';
import { Text } from 'react-native-paper';

interface Tab {
    value: string;
    label: string;
}

interface TabBarProps {
    tabs: Tab[];
    activeTab: string;
    onTabChange: (value: string) => void;
    accentColor: string;
}

const TabBar: React.FC<TabBarProps> = ({ tabs, activeTab, onTabChange, accentColor }) => {
    return (
        <View style={styles.container}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {tabs.map((tab) => {
                    const isActive = tab.value === activeTab;
                    return (
                        <TouchableOpacity
                            key={tab.value}
                            style={styles.tab}
                            onPress={() => onTabChange(tab.value)}
                            activeOpacity={0.7}
                        >
                            <Text
                                style={[
                                    styles.tabText,
                                    isActive && { color: accentColor, fontWeight: '700' },
                                ]}
                            >
                                {tab.label}
                            </Text>
                            {isActive && (
                                <View style={[styles.underline, { backgroundColor: accentColor }]} />
                            )}
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 20,
    },
    scrollContent: {
        flexDirection: 'row',
        justifyContent: 'center',
        flexGrow: 1,
        gap: 4,
    },
    tab: {
        paddingHorizontal: 14,
        paddingVertical: 8,
        alignItems: 'center',
    },
    tabText: {
        fontSize: 14,
        color: '#999',
        fontWeight: '500',
    },
    underline: {
        height: 3,
        borderRadius: 1.5,
        width: '100%',
        marginTop: 6,
    },
});

export default TabBar;
