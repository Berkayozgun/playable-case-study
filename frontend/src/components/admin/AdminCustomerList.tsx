'use client';

import { useState, useEffect } from 'react';

interface Customer {
    _id: string;
    name: string;
    email: string;
    role: string;
    createdAt: string;
}

interface Order {
    _id: string;
    totalAmount: number;
    createdAt: string;
    items: any[];
}

export default function AdminCustomerList() {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
    const [customerOrders, setCustomerOrders] = useState<Order[]>([]);
    const [loadingOrders, setLoadingOrders] = useState(false);

    useEffect(() => {
        fetchCustomers();
    }, []);

    const fetchCustomers = async () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) return;

            const BASE_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5002').replace(/\/$/, '');
            const res = await fetch(`${BASE_URL}/api/admin/customers`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (res.ok) {
                const data = await res.json();
                setCustomers(data);
            }
        } catch (error) {
            console.error('Error fetching customers:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchCustomerOrders = async (customerId: string) => {
        setLoadingOrders(true);
        try {
            const token = localStorage.getItem('token');
            if (!token) return;

            const BASE_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5002').replace(/\/$/, '');
            const res = await fetch(`${BASE_URL}/api/admin/customers/${customerId}/orders`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (res.ok) {
                const data = await res.json();
                setCustomerOrders(data);
            }
        } catch (error) {
            console.error('Error fetching customer orders:', error);
        } finally {
            setLoadingOrders(false);
        }
    };

    const handleViewCustomer = (customer: Customer) => {
        setSelectedCustomer(customer);
        fetchCustomerOrders(customer._id);
    };

    const filteredCustomers = customers.filter(customer =>
        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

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
                <h2 className="text-2xl font-bold text-gray-900 dark:text-zinc-50">Müşteri Yönetimi</h2>
                <div className="w-64">
                    <input
                        type="text"
                        placeholder="Müşteri ara..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-zinc-700 rounded-md dark:bg-zinc-800 dark:text-zinc-50"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Customers List */}
                <div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 dark:divide-zinc-700">
                            <thead className="bg-gray-50 dark:bg-zinc-800">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                        Müşteri
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                        Kayıt Tarihi
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                        İşlemler
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white dark:bg-zinc-900 divide-y divide-gray-200 dark:divide-zinc-700">
                                {filteredCustomers.map((customer) => (
                                    <tr key={customer._id} className={selectedCustomer?._id === customer._id ? 'bg-indigo-50 dark:bg-indigo-900/10' : ''}>
                                        <td className="px-6 py-4">
                                            <div className="text-sm font-medium text-gray-900 dark:text-zinc-50">{customer.name}</div>
                                            <div className="text-sm text-gray-500 dark:text-gray-400">{customer.email}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                            {new Date(customer.createdAt).toLocaleDateString('tr-TR')}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <button
                                                onClick={() => handleViewCustomer(customer)}
                                                className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300"
                                            >
                                                Detay
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {filteredCustomers.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-gray-500 dark:text-gray-400">Müşteri bulunamadı.</p>
                        </div>
                    )}
                </div>

                {/* Customer Details */}
                <div>
                    {selectedCustomer ? (
                        <div className="bg-gray-50 dark:bg-zinc-800 rounded-lg p-6">
                            <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-zinc-50">Müşteri Detayları</h3>
                            <div className="space-y-3 mb-6">
                                <div>
                                    <span className="font-medium text-gray-700 dark:text-gray-300">Ad:</span>
                                    <span className="ml-2 text-gray-900 dark:text-zinc-50">{selectedCustomer.name}</span>
                                </div>
                                <div>
                                    <span className="font-medium text-gray-700 dark:text-gray-300">Email:</span>
                                    <span className="ml-2 text-gray-900 dark:text-zinc-50">{selectedCustomer.email}</span>
                                </div>
                                <div>
                                    <span className="font-medium text-gray-700 dark:text-gray-300">Rol:</span>
                                    <span className="ml-2 text-gray-900 dark:text-zinc-50">{selectedCustomer.role}</span>
                                </div>
                                <div>
                                    <span className="font-medium text-gray-700 dark:text-gray-300">Kayıt Tarihi:</span>
                                    <span className="ml-2 text-gray-900 dark:text-zinc-50">
                                        {new Date(selectedCustomer.createdAt).toLocaleDateString('tr-TR')}
                                    </span>
                                </div>
                            </div>

                            <h4 className="text-lg font-semibold mb-3 text-gray-900 dark:text-zinc-50">Sipariş Geçmişi</h4>
                            {loadingOrders ? (
                                <div className="text-center py-4">
                                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-600 mx-auto"></div>
                                </div>
                            ) : customerOrders.length > 0 ? (
                                <div className="space-y-3">
                                    {customerOrders.map((order) => (
                                        <div key={order._id} className="bg-white dark:bg-zinc-900 p-4 rounded-md">
                                            <div className="flex justify-between items-center">
                                                <div>
                                                    <p className="text-sm font-medium text-gray-900 dark:text-zinc-50">
                                                        Sipariş #{order._id.slice(-6)}
                                                    </p>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                                        {new Date(order.createdAt).toLocaleDateString('tr-TR')}
                                                    </p>
                                                </div>
                                                <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                                                    {order.totalAmount.toFixed(2)} TL
                                                </p>
                                            </div>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                                                {order.items.length} ürün
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-gray-500 dark:text-gray-400 text-sm">Henüz sipariş yok.</p>
                            )}
                        </div>
                    ) : (
                        <div className="bg-gray-50 dark:bg-zinc-800 rounded-lg p-6 text-center">
                            <p className="text-gray-500 dark:text-gray-400">Detayları görmek için bir müşteri seçin</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
