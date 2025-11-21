"use client";

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import ProductForm from '@/components/ProductForm';
import { Product } from '@/types';

export default function EditProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      const fetchProduct = async () => {
        try {
          setLoading(true);
          const res = await fetch(`http://localhost:5000/api/products/${id}`);
          if (!res.ok) {
            const errorText = await res.text();
            throw new Error(`Ürün çekilemedi: ${res.status} - ${errorText}`);
          }
          const data: Product = await res.json();
          setProduct(data);
        } catch (err: any) {
          setError(err.message || 'Ürün yüklenirken bir hata oluştu.');
        } finally {
          setLoading(false);
        }
      };
      fetchProduct();
    }
  }, [id]);

  if (loading) {
    return <div className="text-center py-8 dark:text-gray-300">Ürün yükleniyor...</div>;
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">Hata: {error}</div>;
  }

  if (!product) {
    return <div className="text-center py-8 dark:text-gray-300">Ürün bulunamadı.</div>;
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black p-8">
      <div className="max-w-xl mx-auto">
        <ProductForm product={product} />
      </div>
    </div>
  );
}
