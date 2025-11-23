import { Product } from '../../../types';
import ProductDetailClient from './ProductDetailClient';

interface ProductDetailPageProps {
  params: Promise<{ id: string }> | { id: string };
}

const BASE_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5002').replace(/\/$/, '');

async function getProductById(id: string): Promise<Product> {
  try {
    const res = await fetch(`${BASE_URL}/api/products/${id}`, {
      cache: 'no-store'
    });
    if (!res.ok) {
      throw new Error(`Failed to fetch product: ${res.status}`);
    }
    return res.json();
  } catch (error) {
    console.error('Error fetching product:', error);
    throw error;
  }
}

export default async function ProductDetailPage({ params: rawParams }: ProductDetailPageProps) {
  const params = await rawParams;

  if (!params || !params.id) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-black p-8">
        <p className="text-xl text-red-600">Ürün ID'si bulunamadı.</p>
      </div>
    );
  }

  let product: Product | null = null;
  try {
    product = await getProductById(params.id);
  } catch (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-black p-8">
        <p className="text-xl text-red-600">Ürün detayları yüklenirken bir hata oluştu.</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-black p-8">
        <p className="text-xl text-gray-700 dark:text-gray-300">Ürün bulunamadı.</p>
      </div>
    );
  }

  return <ProductDetailClient product={product} />;
}
