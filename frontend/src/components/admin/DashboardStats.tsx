'use client';

import { useEffect, useState } from 'react';
import { getDashboardStats } from '../../services/adminService';

interface DashboardStats {
    totalSales: number;
    totalOrders: number;
    totalCustomers: number;
    recentOrders: any[];
    popularProducts: any[];
    salesByMonth: any[];
}

export default function DashboardStats() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await getDashboardStats();
                setStats(data);
            } catch (error) {
                console.error('Error fetching dashboard stats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    if (!stats) {
        return <div className="text-center text-red-500">İstatistikler yüklenemedi</div>;
    }

    return (
        <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-md">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Toplam Satış</p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-zinc-50">
                                {stats.totalSales.toFixed(2)} TL
                            </p>
                        </div>
                        <div className="text-4xl">💰</div>
                    </div>
                </div>

                <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-md">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Toplam Sipariş</p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-zinc-50">
                                {stats.totalOrders}
                            </p>
                        </div>
                        <div className="text-4xl">📦</div>
                    </div>
                </div>

                <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-md">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Toplam Müşteri</p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-zinc-50">
                                {stats.totalCustomers}
                            </p>
                        </div>
                        <div className="text-4xl">👥</div>
                    </div>
                </div>
            </div>

            {/* Recent Orders & Popular Products */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Orders */}
                <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-zinc-50">
                        Son Siparişler
                    </h3>
                    <div className="space-y-3">
                        {stats.recentOrders.slice(0, 5).map((order) => (
                            <div key={order._id} className="flex justify-between items-center border-b dark:border-zinc-700 pb-2">
                                <div>
                                    <p className="text-sm font-medium text-gray-900 dark:text-zinc-50">
                                        {order.user?.name || 'Bilinmeyen'}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                        {new Date(order.createdAt).toLocaleDateString('tr-TR')}
                                    </p>
                                </div>
                                <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                                    {order.totalAmount.toFixed(2)} TL
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Popular Products */}
                <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-zinc-50">
                        Popüler Ürünler
                    </h3>
                    <div className="space-y-3">
                        {stats.popularProducts.map((item, index) => (
                            <div key={index} className="flex justify-between items-center border-b dark:border-zinc-700 pb-2">
                                <div>
                                    <p className="text-sm font-medium text-gray-900 dark:text-zinc-50">
                                        {item._id?.name || 'Bilinmeyen Ürün'}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                        {item.totalQuantity} adet satıldı
                                    </p>
                                </div>
                                <p className="text-sm font-semibold text-green-600 dark:text-green-400">
                                    {item.totalRevenue.toFixed(2)} TL
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Sales Chart */}
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-zinc-50">
                    Aylık Satış Trendi
                </h3>
                <div className="space-y-2">
                    {stats.salesByMonth.map((month, index) => (
                        <div key={index} className="flex items-center gap-4">
                            <span className="text-sm text-gray-600 dark:text-gray-400 w-24">
                                {month._id.month}/{month._id.year}
                            </span>
                            <div className="flex-1 bg-gray-200 dark:bg-zinc-700 rounded-full h-6">
                                <div
                                    className="bg-indigo-600 h-6 rounded-full flex items-center justify-end pr-2"
                                    style={{
                                        width: `${(month.totalSales / Math.max(...stats.salesByMonth.map(m => m.totalSales))) * 100}%`
                                    }}
                                >
                                    <span className="text-xs text-white font-medium">
                                        {month.totalSales.toFixed(0)} TL
                                    </span>
                                </div>
                            </div>
                            <span className="text-sm text-gray-600 dark:text-gray-400 w-16">
                                {month.orderCount} sipariş
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
