import axios from 'axios';
import {ApiError, ApiResponse, ApiSuccess, Category} from '@/api/types';

const origin = 'https://newsapi.org';

export const getTopHeadlines: (page: number, pageSize: number, abortSignal: AbortSignal, category?: Category, query?: string) => Promise<ApiResponse> = async (page, pageSize, abortSignal, category, query) => {
    const params:{[key: string]: any} = {
        pageSize,
        page,
        country: 'us',
    };
    if(query) {
        params.q = query;
    }
    if(category) {
        params.category = category;
    }
    try {
        const response = await axios.get<ApiError | ApiSuccess>(`${origin}/v2/top-headlines`, {
            params: params,
            signal: abortSignal,
            headers: {
                'X-Api-Key': "ac879caf606b4646a26a5e3ad5fdd4b9",
            },
        });
        return {isApiResponded: true, response: response.data};
    }catch (e){
        console.error(e);
        if (e instanceof Error) {
            return { isApiResponded: false, error: e.message };
        }
        return { isApiResponded: false, error: String(e) };
    }
};
