import {
    StyleSheet,
    TouchableOpacity,
    TouchableOpacityProps,
    useColorScheme,
} from 'react-native';
import {Colors} from 'react-native/Libraries/NewAppScreen';
import React from 'react';

const Button:React.FC<TouchableOpacityProps> = ({style, ...rest}) => {

    const isDarkMode = useColorScheme() === 'dark';

    const colorStyles = {
        backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
        color: isDarkMode ? Colors.lighter : Colors.darker,
    };

    return (
        <TouchableOpacity style={StyleSheet.flatten([colorStyles, styles.button, style])} {...rest}/>
    );
};

const styles = StyleSheet.create({
    button: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 5,
    },
});

export default Button;
