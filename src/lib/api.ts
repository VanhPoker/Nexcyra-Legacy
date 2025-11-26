import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Type definitions for API responses
export interface SearchCandidate {
    name: string;
    reason: string;
    short_info: string;
    is_controversial: boolean;
    link: string;
}

export interface SearchResponse {
    candidates: SearchCandidate[];
}

export interface ProcessResponse {
    supabase_output: {
        memorials: any[];
        profiles: any[];
        bio_sections: any[];
        life_events: any[];
        media_items: any[];
        stories: any[];
        memorial_tributes: any[];
    };
    raw_nexcyra_profile: any;
}

// Find hot obituaries (people who recently passed away)
export const findHotObituaries = async (lang: string = 'vi', days: number = 1): Promise<SearchResponse> => {
    const response = await api.post(
        '/find-hot-obituaries',
        {
            lang,
            days,
        },
        {
            headers: { 'X-API-Key': API_KEY },
        }
    );
    return response.data;
};

// Find anniversaries
export const findAnniversaries = async (lang: string = 'vi', date?: string): Promise<SearchResponse> => {
    const response = await api.post(
        '/find-anniversaries',
        {
            lang_f: lang,
            date_f: date,
        },
        {
            headers: { 'X-API-Key': API_KEY },
        }
    );
    return response.data;
};

// Process detailed information for a person
export const processPersonInfo = async (
    query: string,
    lang: string = 'vi',
    shortInfo?: string
): Promise<ProcessResponse> => {
    // Create URLSearchParams for form-urlencoded format
    const formData = new URLSearchParams();
    formData.append('query', query);
    formData.append('lang', lang);

    // Only include short_info if it has a value
    if (shortInfo && shortInfo.trim()) {
        formData.append('short_info', shortInfo);
    }

    console.log('🚀 Sending request to /process:', Object.fromEntries(formData));

    const response = await api.post(
        '/process',
        formData,
        {
            headers: {
                'X-API-Key': API_KEY,
                'Content-Type': 'application/x-www-form-urlencoded',
            },
        }
    );

    console.log('✅ Response from /process:', response.data);
    return response.data;
};

export default api;
