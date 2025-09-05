import axios from 'axios';
import {ApiError, ApiResponse, ApiSuccess, Category} from '@/api/types';

const origin = 'https://newsapi.org';

export const getTopHeadlines: (page: number, category?: Category, query?: string) => Promise<ApiResponse> = async (page, category, query) => {
    const params:{[key: string]: any} = {
        pageSize: 10,
        page,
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
            headers: {
                'X-Api-Key': "ac879caf606b4646a26a5e3ad5fdd4b9",
            },
        });
        return {isApiResponded: true, response: response.data};
    }catch (e){
        if (e instanceof Error) {
            return { isApiResponded: false, error: e.message };
        }
        return { isApiResponded: false, error: String(e) };
    }
};
