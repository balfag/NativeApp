import Card from "@/ui/Card";
import {FlatList, StyleSheet, View, ViewProps} from 'react-native';
import React from "react";
import {useTopHeadLinesContext} from "@/customHooks/TopHeadlinesContext.tsx";
import {H2} from "@/ui/Text";

interface CardListProps extends ViewProps {
    numColumns?: number;
}

const CardList:React.FC<CardListProps> = ({style, numColumns = 2, ...rest}) => {
    const topHeadlines = useTopHeadLinesContext();

    const handleEndReached = () => {
        topHeadlines?.nextPage?.();
    };

    return (
        <View style={StyleSheet.compose(styles.CardList, style)} {...rest}>
            <FlatList
                data={topHeadlines?.articles || []}
                keyExtractor={(_, index) => index.toString()}
                numColumns={numColumns}
                contentContainerStyle={styles.cardsWrapper}
                onEndReached={handleEndReached}
                onEndReachedThreshold={0.5}
                renderItem={({item}) => (
                    <Card style={styles.card} data={item}/>
                )}
            />
            {topHeadlines?.isLoading && (
                <H2 style={styles.centerText}>Loading...</H2>
            )}
            {topHeadlines?.error && (
                <H2 style={styles.centerText}>{topHeadlines.error}</H2>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    CardList: {
        flex: 1,
    },
    cardsWrapper: {
        padding: 10,
    },
    card: {
        flex: 1,
        margin: 5,
    },
    centerText: {
        width: '100%',
        textAlign: 'center',
    },
});

export default CardList;
