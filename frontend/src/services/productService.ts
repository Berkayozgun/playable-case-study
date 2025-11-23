const BASE_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5002').replace(/\/$/, '');

export interface ProductParams {
    keyword?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    rating?: number;
    sort?: string;
    pageNumber?: number;
}

export const getProducts = async (params: ProductParams = {}) => {
    const searchParams = new URLSearchParams();
    if (params.keyword) searchParams.append('keyword', params.keyword);
    if (params.category) searchParams.append('category', params.category);
    if (params.minPrice) searchParams.append('minPrice', params.minPrice.toString());
    if (params.maxPrice) searchParams.append('maxPrice', params.maxPrice.toString());
    if (params.rating) searchParams.append('rating', params.rating.toString());
    if (params.sort) searchParams.append('sort', params.sort);
    if (params.pageNumber) searchParams.append('pageNumber', params.pageNumber.toString());

    const res = await fetch(`${BASE_URL}/api/products?${searchParams.toString()}`, {
        cache: 'no-store' // Dinamik veri olduğu için cache kapatıldı
    });

    if (!res.ok) {
        throw new Error('Ürünler çekilemedi');
    }

    return res.json();
};

export const getProductById = async (id: string) => {
    const res = await fetch(`${BASE_URL}/api/products/${id}`);
    if (!res.ok) {
        throw new Error('Ürün bulunamadı');
    }
    return res.json();
};
