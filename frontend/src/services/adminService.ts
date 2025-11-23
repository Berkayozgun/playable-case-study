const BASE_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5002').replace(/\/$/, '');

// Get auth token from localStorage
const getAuthHeader = () => {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
};

// Dashboard Statistics
export const getDashboardStats = async () => {
    const res = await fetch(`${BASE_URL}/api/dashboard/stats`, {
        headers: getAuthHeader(),
        cache: 'no-store'
    });
    if (!res.ok) throw new Error('Failed to fetch dashboard stats');
    return res.json();
};

// Product Management
export const getAllProductsAdmin = async () => {
    const res = await fetch(`${BASE_URL}/api/products?showOutOfStock=true`, {
        headers: getAuthHeader(),
        cache: 'no-store'
    });
    if (!res.ok) throw new Error('Failed to fetch products');
    return res.json();
};

export const createProduct = async (productData: any) => {
    const res = await fetch(`${BASE_URL}/api/products`, {
        method: 'POST',
        headers: getAuthHeader(),
        body: JSON.stringify(productData)
    });
    if (!res.ok) throw new Error('Failed to create product');
    return res.json();
};

export const updateProduct = async (id: string, productData: any) => {
    const res = await fetch(`${BASE_URL}/api/products/${id}`, {
        method: 'PUT',
        headers: getAuthHeader(),
        body: JSON.stringify(productData)
    });
    if (!res.ok) throw new Error('Failed to update product');
    return res.json();
};

export const deleteProduct = async (id: string) => {
    const res = await fetch(`${BASE_URL}/api/products/${id}`, {
        method: 'DELETE',
        headers: getAuthHeader()
    });
    if (!res.ok) throw new Error('Failed to delete product');
    return res.json();
};

// Order Management
export const getAllOrders = async () => {
    const res = await fetch(`${BASE_URL}/api/orders`, {
        headers: getAuthHeader(),
        cache: 'no-store'
    });
    if (!res.ok) throw new Error('Failed to fetch orders');
    return res.json();
};
