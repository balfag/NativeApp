import {Image, ImageProps, StyleSheet, View} from 'react-native';
import React from 'react';
import {H3} from '@/ui/Text';

interface CardImageProps extends Omit<ImageProps, 'src'> {
    src: string | null;
}

const CardImage:React.FC<CardImageProps> = ({src, style, ...rest}) => {
    if(!src){
        return (
            <View style={styles.noImage}>
                <H3>No image</H3>
            </View>
        );
    }

    return (
        <Image style={StyleSheet.compose(styles.noImage, style)} src={src} {...rest} />
    );
};

const styles = StyleSheet.create({
    noImage: {
        width: '100%',
        aspectRatio: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    image:{
        width: '100%',
        aspectRatio: 1,
    },
});

export default CardImage;
