import {NavigationContainer} from '@react-navigation/native';
import React from "react";
import {createNativeStackNavigator} from 'react-native-screens/native-stack';
import {StatusBar, useColorScheme} from 'react-native';
import {Colors} from 'react-native/Libraries/NewAppScreen';
import TopHeadlinesContextProvider from '@/customHooks/TopHeadlinesContext.tsx';

const HomePage = React.lazy(() => import('../pages/Home.tsx'));
const ItemPage = React.lazy(() => import('../pages/Item.tsx'));

const Stack = createNativeStackNavigator();

export default function App(){
    const isDarkMode = useColorScheme() === 'dark';

    const backgroundStyle = {
        backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
    };

    return (
        <TopHeadlinesContextProvider>
            <NavigationContainer>
                <StatusBar
                    barStyle={isDarkMode ? 'light-content' : 'dark-content'}
                    backgroundColor={backgroundStyle.backgroundColor}
                />
                <Stack.Navigator initialRouteName="Home" screenOptions={{
                    headerStyle: {
                        backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
                    },
                    headerTintColor: isDarkMode ? Colors.lighter : Colors.darker,
                    headerTitleStyle: {
                        fontWeight: 'bold',
                    },
                }}>
                    <Stack.Screen
                        name="Home"
                        component={HomePage}
                    />
                    <Stack.Screen
                        name="Item"
                        component={ItemPage}
                    />
                </Stack.Navigator>
            </NavigationContainer>
        </TopHeadlinesContextProvider>
    );
}
