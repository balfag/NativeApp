import Button from '@/ui/Button.tsx';
import {
    GestureResponderEvent,
    Linking,
    TouchableOpacityProps,
} from 'react-native';
import {H3} from '@/ui/Text';
import React from "react";

interface OpenInBrowserButtonProps extends TouchableOpacityProps {
    url: string;
}

const OpenInBrowserButton: React.FC<OpenInBrowserButtonProps> = ({children, onPress, url, ...rest}) => {

    const buttonPress = (event: GestureResponderEvent) => {
        if (onPress) {
            onPress(event);
        }
        Linking.openURL(url);
    };

    return (
        <Button onPress={buttonPress} {...rest}>
            <H3>Open in Browser</H3>
            {children}
        </Button>
    );
};

export default OpenInBrowserButton;
