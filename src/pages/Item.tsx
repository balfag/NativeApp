import React, {useEffect, useMemo, useState} from 'react';
import {
    SafeAreaView, ScrollView,
    StyleSheet,
    useColorScheme,
    ViewStyle,
} from 'react-native';
import {Colors} from 'react-native/Libraries/NewAppScreen';
import {H1, H2, H3, H4} from '@/ui/Text';
import {useRoute} from '@react-navigation/native';
import {useTopHeadLinesContext} from '@/customHooks/TopHeadlinesContext.tsx';
import {Article} from '@/api/types';
import {CardImage} from '@/ui/Card';
import OpenInBrowserButton from '@/ui/OpenInBrowserButton.tsx';

const Item: React.FC = () => {
    const route = useRoute();
    const { url } = route.params as { url: string };
    const isDarkMode = useColorScheme() === 'dark';
    const topHeadlines = useTopHeadLinesContext();
    const [article, setArticle] = useState<Article | undefined>(undefined);

    const formattedDate = useMemo(() => {
        if(!article) return null;
        return new Date(article?.publishedAt).toLocaleDateString();
    }, [article?.publishedAt]);

    useEffect(() => {
        const article = topHeadlines?.articles.find((article:Article) => article.url == url);
        setArticle(article);
    }, [topHeadlines?.articles, url]);

    const backGroundColor: ViewStyle = {
        backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
        flex: 1,
    };

    if(!article){
        return (
            <SafeAreaView style={backGroundColor}>
                <H2>this article not found</H2>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={backGroundColor}>
            <ScrollView style={styles.page}>
                <CardImage src={article.urlToImage}/>
                <H1>{article.title}</H1>
                <H2>{article.description}</H2>
                <H3>{article.content}</H3>
                <H4>{article.author}</H4>
                <H4>{formattedDate}</H4>
                <OpenInBrowserButton url={url}/>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    page: {
        flex: 1,
        padding: 10,
    },
});

export default Item;
