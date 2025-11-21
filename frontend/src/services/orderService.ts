const API_URL = 'http://localhost:5002/api/orders';

interface FetchOptions extends RequestInit {
    headers?: Record<string, string>;
}

const fetchWithAuth = async (url: string, options: FetchOptions = {}) => {
    const token = localStorage.getItem('token');
    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...options.headers,
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
        ...options,
        headers,
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Something went wrong');
    }

    return response.json();
};

export const getMyOrders = async () => {
    return fetchWithAuth(`${API_URL}/myorders`);
};
