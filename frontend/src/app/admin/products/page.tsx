"use client";

import { useState, useEffect } from 'react';
import Link from "next/link";
import Image from "next/image";
import { Product } from '@/types';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch('http://localhost:5000/api/products');
      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Ürünler çekilemedi: ${res.status} - ${errorText}`);
      }
      const data: Product[] = await res.json();
      setProducts(data);
    } catch (err: any) {
      setError(err.message || 'Ürünler yüklenirken bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: string) => {
    if (window.confirm('Bu ürünü silmek istediğinize emin misiniz?')) {
      try {
        const res = await fetch(`http://localhost:5000/api/products/${id}`, {
          method: 'DELETE',
        });

        if (!res.ok) {
          const errorText = await res.text();
          throw new Error(`Ürün silinemedi: ${res.status} - ${errorText}`);
        }
        setProducts(products.filter((product) => product._id !== id));
        alert('Ürün başarıyla silindi!');
      } catch (err: any) {
        setError(err.message || 'Ürün silinirken bir hata oluştu.');
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-black p-8 flex items-center justify-center">
        <p className="text-xl text-gray-700 dark:text-gray-300">Ürünler yükleniyor...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-black p-8 flex items-center justify-center">
        <p className="text-xl text-red-600">Hata: {error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black p-8">
      <div className="max-w-7xl mx-auto bg-white dark:bg-zinc-900 shadow-lg rounded-lg overflow-hidden">
        <h1 className="text-3xl font-bold p-6 border-b border-gray-200 dark:border-gray-700 text-gray-900 dark:text-zinc-50">Admin Paneli - Ürün Yönetimi</h1>
        
        <div className="p-6 flex justify-end">
          <Link href="/admin/products/new" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition duration-300">
            Yeni Ürün Oluştur
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="p-6 text-center text-gray-700 dark:text-gray-300">
            Henüz ürün bulunmamaktadır.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-zinc-800">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Resim</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Ad</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Fiyat</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Stok</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Kategori</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">İşlemler</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-zinc-900 divide-y divide-gray-200 dark:divide-gray-700">
                {products.map((product) => (
                  <tr key={product._id} className={product.stock === 0 ? 'bg-gray-100 dark:bg-zinc-800 opacity-70' : ''}> {/* Stok sıfırsa satırı gri yap */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-zinc-50">
                      <div className="w-[50px] h-[50px] relative rounded-md overflow-hidden">
                        <Image
                          src={product.imageUrl || '/placeholder.jpg'}
                          alt={product.name}
                          fill={true}
                          className="object-cover"
                          sizes="50px"
                        />
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">{product.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">{product.price.toFixed(2)} TL</td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm ${product.stock === 0 ? 'text-red-600 font-semibold' : 'text-gray-700 dark:text-gray-300'}`}> {/* Stok sıfırsa kırmızı yap */}
                      {product.stock === 0 ? 'Stokta Yok' : product.stock}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">{product.category}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <Link href={`/admin/products/edit/${product._id}`} className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-600 mr-4">
                        Düzenle
                      </Link>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-600"
                      >
                        Sil
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
