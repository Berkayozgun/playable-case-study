const API_URL = 'http://localhost:5002/api/auth';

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

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
    }

    return data;
};

export const register = async (userData: any) => {
    const data = await fetchWithAuth(`${API_URL}/register`, {
        method: 'POST',
        body: JSON.stringify(userData),
    });

    if (data) {
        localStorage.setItem('user', JSON.stringify(data));
        localStorage.setItem('token', data.token);
    }
    return data;
};

export const login = async (userData: any) => {
    const data = await fetchWithAuth(`${API_URL}/login`, {
        method: 'POST',
        body: JSON.stringify(userData),
    });

    if (data) {
        localStorage.setItem('user', JSON.stringify(data));
        localStorage.setItem('token', data.token);
    }
    return data;
};

export const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
};
