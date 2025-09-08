import React from 'react';
import {StyleSheet, View} from 'react-native';
import {useTopHeadLinesContext} from '@/customHooks/TopHeadlinesContext.tsx';
import Button from '@/ui/Button.tsx';
import {Category} from '@/api/types';
import {H3} from '@/ui/Text';

const CategorySelect:React.FC = () => {
    const topHeadlines = useTopHeadLinesContext();

    function setCategory(category:Category | undefined){
        topHeadlines?.setCategory(category);
    }

    return (
        <View style={styles.wrapper}>
            <Button style={styles.button} onPress={()=>{setCategory(undefined)}}><H3>All</H3></Button>
            <Button style={styles.button} onPress={()=>{setCategory('technology')}}><H3>Tech</H3></Button>
            <Button style={styles.button} onPressOut={()=>{setCategory('sports')}}><H3>Sport</H3></Button>
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        width: '100%',
        flexDirection: 'row',
        gap: 5,
        padding: 10,
    },
    button:{
        minWidth: 50,
    },
});

export default CategorySelect;
