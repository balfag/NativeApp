import React from 'react';
import {StyleSheet, Text, TextProps, useColorScheme} from 'react-native';
import {Colors} from 'react-native/Libraries/NewAppScreen';

const H3: React.FC<TextProps> = ({style, ...rest}) => {

    const isDarkMode = useColorScheme() === 'dark';

    const color = {
        color: isDarkMode ? Colors.lighter : Colors.darker,
    };

    return (
        <Text style={StyleSheet.flatten([styles.text, color, style])} {...rest}/>
    );
};

const styles = StyleSheet.create({
    text: {
        fontSize: 16,
        fontWeight: 'regular',
    },
});

export default H3;
