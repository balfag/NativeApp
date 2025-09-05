export interface Source {
    id: string | null;
    name: string;
}

export interface Article {
    source: Source;
    author: string | null;
    title: string;
    description: string | null;
    url: string;
    urlToImage: string | null;
    publishedAt: string; // ISO дата
    content: string | null;
}

export interface ApiError {
    status: 'error';
    code: string;
    message: string;
}

export interface ApiSuccess {
    status: 'ok';
    totalResults: number;
    articles: Article[];
}

export type ApiResponse = {isApiResponded: true, response: ApiSuccess | ApiError} | { isApiResponded: false, error: string };

export type Category = 'technology' | 'sports'
