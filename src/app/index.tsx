import {NavigationContainer} from "@react-navigation/native";
import React from "react";
import {createNativeStackNavigator} from "react-native-screens/native-stack";
import {StatusBar, useColorScheme} from 'react-native';
import {Colors} from "react-native/Libraries/NewAppScreen";

const Home = React.lazy(() => import('../pages/Home.tsx'));

const Stack = createNativeStackNavigator();

export default function App(){
    const isDarkMode = useColorScheme() === 'dark';

    const backgroundStyle = {
        backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
    };

    return (
        <NavigationContainer>
            <StatusBar
                barStyle={isDarkMode ? 'light-content' : 'dark-content'}
                backgroundColor={backgroundStyle.backgroundColor}
            />
            <Stack.Navigator>
                <Stack.Screen name="Home" component={Home} />
            </Stack.Navigator>
        </NavigationContainer>
    )
};
