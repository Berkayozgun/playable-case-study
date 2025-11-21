'use client';

import { useState, useEffect } from 'react';
import { getAllProductsAdmin, deleteProduct } from '../../services/adminService';
import { Product } from '../../types';

interface AdminProductListProps {
    onEdit: (product: Product) => void;
    onAdd: () => void;
    refreshTrigger: number;
}

export default function AdminProductList({ onEdit, onAdd, refreshTrigger }: AdminProductListProps) {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const data = await getAllProductsAdmin();
            setProducts(Array.isArray(data) ? data : data.products || []);
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [refreshTrigger]);

    const handleDelete = async (id: string) => {
        if (!confirm('Bu ürünü silmek istediğinizden emin misiniz?')) return;

        try {
            await deleteProduct(id);
            fetchProducts();
        } catch (error) {
            console.error('Error deleting product:', error);
            alert('Ürün silinirken hata oluştu');
        }
    };

    const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.checked) {
            setSelectedProducts(products.map(p => p._id));
        } else {
            setSelectedProducts([]);
        }
    };

    const handleSelectProduct = (id: string) => {
        setSelectedProducts(prev =>
            prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
        );
    };

    const handleBulkAction = async (action: 'activate' | 'deactivate' | 'delete') => {
        if (selectedProducts.length === 0) {
            alert('Lütfen en az bir ürün seçin');
            return;
        }

        const token = localStorage.getItem('token');
        if (!token) {
            alert('Oturum süreniz dolmuş');
            return;
        }

        try {
            if (action === 'delete') {
                if (!confirm(`${selectedProducts.length} ürünü silmek istediğinizden emin misiniz?`)) return;

                const res = await fetch('http://localhost:5002/api/admin/products/bulk-delete', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ productIds: selectedProducts })
                });

                if (!res.ok) throw new Error('Toplu silme başarısız');
                alert('Ürünler başarıyla silindi');
            } else {
                const updates = { stock: action === 'activate' ? 10 : 0 };

                const res = await fetch('http://localhost:5002/api/admin/products/bulk-update', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ productIds: selectedProducts, updates })
                });

                if (!res.ok) throw new Error('Toplu güncelleme başarısız');
                alert(`Ürünler ${action === 'activate' ? 'aktif' : 'pasif'} edildi`);
            }

            setSelectedProducts([]);
            fetchProducts();
        } catch (error) {
            console.error('Bulk action error:', error);
            alert('İşlem sırasında hata oluştu');
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-zinc-50">Ürün Yönetimi</h2>
                <button
                    onClick={onAdd}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors"
                >
                    + Yeni Ürün Ekle
                </button>
            </div>

            {/* Bulk Actions */}
            {selectedProducts.length > 0 && (
                <div className="mb-4 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg flex items-center justify-between">
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                        {selectedProducts.length} ürün seçildi
                    </span>
                    <div className="space-x-2">
                        <button
                            onClick={() => handleBulkAction('activate')}
                            className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                        >
                            Aktif Et
                        </button>
                        <button
                            onClick={() => handleBulkAction('deactivate')}
                            className="bg-yellow-600 text-white px-3 py-1 rounded text-sm hover:bg-yellow-700"
                        >
                            Pasif Et
                        </button>
                        <button
                            onClick={() => handleBulkAction('delete')}
                            className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
                        >
                            Sil
                        </button>
                    </div>
                </div>
            )}

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-zinc-700">
                    <thead className="bg-gray-50 dark:bg-zinc-800">
                        <tr>
                            <th className="px-6 py-3 text-left">
                                <input
                                    type="checkbox"
                                    checked={selectedProducts.length === products.length && products.length > 0}
                                    onChange={handleSelectAll}
                                    className="rounded border-gray-300"
                                />
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                Ürün
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                Kategori
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                Fiyat
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                Stok
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                İşlemler
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-zinc-900 divide-y divide-gray-200 dark:divide-zinc-700">
                        {products.map((product) => (
                            <tr key={product._id} className={selectedProducts.includes(product._id) ? 'bg-indigo-50 dark:bg-indigo-900/10' : ''}>
                                <td className="px-6 py-4">
                                    <input
                                        type="checkbox"
                                        checked={selectedProducts.includes(product._id)}
                                        onChange={() => handleSelectProduct(product._id)}
                                        className="rounded border-gray-300"
                                    />
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900 dark:text-zinc-50">{product.name}</div>
                                    <div className="text-sm text-gray-500 dark:text-gray-400 truncate max-w-xs">{product.description}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                    {product.category}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-zinc-50">
                                    {product.price} TL
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                    <span className={`${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                        {product.stock}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                                    <button
                                        onClick={() => onEdit(product)}
                                        className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300"
                                    >
                                        Düzenle
                                    </button>
                                    <button
                                        onClick={() => handleDelete(product._id)}
                                        className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                                    >
                                        Sil
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {products.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-gray-500 dark:text-gray-400">Henüz ürün bulunmuyor.</p>
                </div>
            )}
        </div>
    );
}
