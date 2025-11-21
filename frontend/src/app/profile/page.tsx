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
            <div className="min-h-screen bg-gray-100 p-8">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-3xl font-bold text-gray-900 mb-8">My Profile</h1>

                    <div className="bg-white shadow rounded-lg p-6 mb-8">
                        <h2 className="text-xl font-semibold mb-4">User Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Name</label>
                                <p className="mt-1 text-lg text-gray-900">{user?.name}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Email</label>
                                <p className="mt-1 text-lg text-gray-900">{user?.email}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Role</label>
                                <p className="mt-1 text-lg text-gray-900 capitalize">{user?.role}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white shadow rounded-lg p-6">
                        <h2 className="text-xl font-semibold mb-4">Order History</h2>
                        {loading ? (
                            <p>Loading orders...</p>
                        ) : error ? (
                            <p className="text-red-500">{error}</p>
                        ) : orders.length === 0 ? (
                            <p className="text-gray-500">No orders found.</p>
                        ) : (
                            <div className="space-y-4">
                                {orders.map((order) => (
                                    <div key={order._id} className="border rounded-lg p-4">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="font-medium text-gray-700">Order ID: {order._id}</span>
                                            <span className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</span>
                                        </div>
                                        <div className="space-y-2">
                                            {order.items.map((item, index) => (
                                                <div key={index} className="flex justify-between text-sm">
                                                    <span>{item.product?.name || 'Unknown Product'} (x{item.quantity})</span>
                                                    <span>${item.price * item.quantity}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="mt-4 pt-2 border-t flex justify-between font-bold">
                                            <span>Total</span>
                                            <span>${order.totalAmount}</span>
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
