'use client';

import { useEffect, useState } from 'react';
import AuthGuard from '@/components/AuthGuard';
import { useAuthStore } from '@/store/authStore';
import { getMyOrders } from '@/services/orderService';

interface OrderItem {
    product: {
        name: string;
        imageUrl: string;
    };
    quantity: number;
    price: number;
}

interface Order {
    _id: string;
    createdAt: string;
    totalAmount: number;
    items: OrderItem[];
}

export default function ProfilePage() {
    const { user } = useAuthStore();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const data = await getMyOrders();
                setOrders(data);
            } catch (err: any) {
                setError(err.message || 'Failed to fetch orders');
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    return (
        <AuthGuard>
            <div className="min-h-screen bg-zinc-50 dark:bg-black p-8">
                <div className="max-w-7xl mx-auto py-12">
                    <h1 className="text-4xl font-extrabold text-gray-900 dark:text-zinc-50 mb-10 text-center">Profilim</h1>

                    <div className="bg-white dark:bg-zinc-900 shadow-xl rounded-2xl p-8 mb-10 border border-gray-200 dark:border-zinc-700">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-zinc-50 mb-6">Kullanıcı Bilgileri</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
                            <div>
                                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400">Ad</label>
                                <p className="mt-1 text-lg font-semibold text-gray-900 dark:text-zinc-50">{user?.name}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400">Email</label>
                                <p className="mt-1 text-lg font-semibold text-gray-900 dark:text-zinc-50">{user?.email}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400">Rol</label>
                                <p className="mt-1 text-lg font-semibold text-gray-900 dark:text-zinc-50 capitalize">{user?.role}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-zinc-900 shadow-xl rounded-2xl p-8 border border-gray-200 dark:border-zinc-700">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-zinc-50 mb-6">Sipariş Geçmişi</h2>
                        {loading ? (
                            <p className="text-gray-700 dark:text-gray-300">Siparişler yükleniyor...</p>
                        ) : error ? (
                            <p className="text-red-500">{error}</p>
                        ) : orders.length === 0 ? (
                            <p className="text-gray-500 dark:text-gray-400">Henüz siparişiniz bulunmamaktadır.</p>
                        ) : (
                            <div className="space-y-6">
                                {orders.map((order) => (
                                    <div key={order._id} className="border border-gray-200 dark:border-zinc-700 rounded-lg p-5 bg-gray-50 dark:bg-zinc-800">
                                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3">
                                            <span className="font-medium text-gray-800 dark:text-zinc-100 text-lg">Sipariş ID: {order._id.slice(-8)}</span>
                                            <span className="text-sm text-gray-500 dark:text-gray-400 mt-1 sm:mt-0">Tarih: {new Date(order.createdAt).toLocaleDateString('tr-TR')}</span>
                                        </div>
                                        <div className="space-y-3 mb-4">
                                            {order.items.map((item, index) => (
                                                <div key={index} className="flex justify-between text-base text-gray-700 dark:text-gray-300">
                                                    <span>{item.product?.name || 'Bilinmeyen Ürün'} (x{item.quantity})</span>
                                                    <span>{(item.price * item.quantity).toFixed(2)} TL</span>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="mt-4 pt-4 border-t border-gray-300 dark:border-zinc-700 flex justify-between font-bold text-lg text-gray-900 dark:text-zinc-50">
                                            <span>Toplam</span>
                                            <span>{order.totalAmount.toFixed(2)} TL</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthGuard>
    );
}
