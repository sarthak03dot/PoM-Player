import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import LibraryScreen from '../screens/LibraryScreen';
import { HomeIcon } from '../components/icons/HomeIcon';
import { SearchIcon } from '../components/icons/SearchIcon';
import { LibraryIcon } from '../components/icons/LibraryIcon';
import GlobalHeader from '../components/GlobalHeader';
import { usePlayer } from '../context/PlayerContext';

const Tab = createBottomTabNavigator();

const RootNavigator = () => {
    const { minimizeVideo, isFullScreen } = usePlayer();

    return (
        <NavigationContainer>
            <Tab.Navigator
                screenListeners={{
                    tabPress: () => {
                        minimizeVideo();
                    },
                }}
                screenOptions={({ route }) => ({
                    headerShown: !isFullScreen,
                    header: () => <GlobalHeader />,
                    tabBarStyle: {
                        display: isFullScreen ? 'none' : 'flex',
                        backgroundColor: '#0f0f0f',
                        borderTopWidth: 0,
                        elevation: 0,
                        height: 60,
                        paddingBottom: 8,
                        paddingTop: 8,
                    },
                    tabBarActiveTintColor: '#fff',
                    tabBarInactiveTintColor: '#fff',
                    tabBarLabelStyle: {
                        fontSize: 10,
                        marginTop: 4,
                    },
                    tabBarIcon: ({ focused }) => {
                        if (route.name === 'Home') {
                            return <HomeIcon focused={focused} />;
                        } else if (route.name === 'Search') {
                            return <SearchIcon color={focused ? "#fff" : "#fff"} />; // Search usually doesn't have a filled state in some versions, but can be adjusted
                        } else if (route.name === 'Library') {
                            return <LibraryIcon focused={focused} />;
                        }
                    },
                })}
            >
                <Tab.Screen name="Home" component={HomeScreen} />
                <Tab.Screen name="Search" component={SearchScreen} />
                <Tab.Screen name="Library" component={LibraryScreen} />
            </Tab.Navigator>
        </NavigationContainer>
    );
};

export default RootNavigator;

