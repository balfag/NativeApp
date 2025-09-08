import {Pressable, StyleSheet, View, ViewProps} from 'react-native';
import React, {useMemo} from 'react';
import {Article} from '@/api/types';
import {H2, H4} from '@/ui/Text';
import CardImage from '@/ui/Card/CardImage.tsx';
import {useNavigation} from "@react-navigation/native";

interface CardProps extends ViewProps {
    data: Article
}

const Card:React.FC<CardProps> = ({style, data, ...rest}) => {

    const navigation = useNavigation();

    const formattedDate = useMemo(
        () => new Date(data.publishedAt).toLocaleDateString(),
        [data.publishedAt]
    );

    const openItem = () => {
        navigation.navigate('Item' as never, { url: data.url } as never);
    };

    return (
        <Pressable onPress={openItem} style={StyleSheet.compose(styles.container, style)} {...rest}>
            <CardImage src={data.urlToImage}/>
            <View style={styles.details}>
                <H2>{data.title}</H2>
                <View>
                    <H4>{data.author}</H4>
                    <H4>{formattedDate}</H4>
                </View>
            </View>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    container: {
        gap: 10,
    },
    details: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'space-between',
    },
});

export default Card;
