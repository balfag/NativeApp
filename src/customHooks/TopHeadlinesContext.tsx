import React, {createContext, useContext, useEffect, useState} from 'react';
import {Article, Category} from '@/api/types';
import {getTopHeadlines} from '@/api';

const pageSize = 10;

const TopHeadlinesContext = createContext<{
    isLoading: boolean;
    error: string | undefined;
    articles: Article[];
    setCategory: (category: Category | undefined) => void;
    setQuery: (query: string) => void;
    nextPage: () => void;
} | undefined>(undefined);


const TopHeadlinesContextProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | undefined>(undefined);
    const [articles, setArticles] = useState<Article[]>([]);
    const [page, setPage] = useState(1);
    const [query, setQuery] = useState<string | undefined>(undefined);
    const [category, setCategory] = useState<Category | undefined>(undefined);
    const [maxPage, setMaxPage] = useState<number>(1);

    const nextPage = () => {
        if(page == maxPage) {
            setError('No pages left');
            return;
        }
        setPage(page + 1);
    };

    useEffect(() => {
        setPage(1);
        setMaxPage(1);
        setArticles([]);
        setError(undefined);
        setIsLoading(false);
    }, [query, category]);

    useEffect(() => {
        if(isLoading) return;

        setIsLoading(true);
        setError(undefined);

        const controller = new AbortController(); // создаем локальный контроллер
        const signal = controller.signal;

        async function getHeadlines() {
            const response = await getTopHeadlines(page, pageSize, signal, category, query);

            if (!response.isApiResponded) {
                setError(response.error);
                setIsLoading(false);
                return;
            }

            if (response.response.status == 'error') {
                setError(response.response.message);
                setIsLoading(false);
                return;
            }

            const successResponse = response.response;
            setArticles(prev => [...prev, ...successResponse.articles]);
            setMaxPage(Math.ceil(successResponse.totalResults / pageSize));
            setIsLoading(false);
        }

        getHeadlines();

        return () => {
            controller.abort();
        };
    }, [page, maxPage]);

    return (
        <TopHeadlinesContext.Provider value={{
            isLoading,
            error,
            articles,
            setCategory,
            setQuery,
            nextPage,
        }}>
            {children}
        </TopHeadlinesContext.Provider>
    );
};

export const useTopHeadLinesContext = () => {
    if(TopHeadlinesContext == undefined) {
        throw new Error('cannot use TopHeadLinesContext without a TopHeadlinesContextProvider');
    }
    return useContext(TopHeadlinesContext);
};

export default TopHeadlinesContextProvider;
