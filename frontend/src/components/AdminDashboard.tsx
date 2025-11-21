"use client";

import { useState, useEffect } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

interface DashboardStats {
  totalSales: number;
  totalOrders: number;
  totalProducts: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const res = await fetch('http://localhost:5000/api/admin/dashboard');
        if (!res.ok) {
          const errorText = await res.text();
          throw new Error(`Dashboard istatistikleri çekilemedi: ${res.status} - ${errorText}`);
        }
        const data: DashboardStats = await res.json();
        setStats(data);
      } catch (err: any) {
        setError(err.message || 'Dashboard istatistikleri yüklenirken bir hata oluştu.');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return <div className="text-center py-8 dark:text-gray-300">İstatistikler yükleniyor...</div>;
  }

  if (error) {
    return <div className="text-center py-8 text-red-600">Hata: {error}</div>;
  }

  if (!stats) {
    return <div className="text-center py-8 dark:text-gray-300">İstatistikler mevcut değil.</div>;
  }

  const salesData = {
    labels: ['Toplam Satış'],
    datasets: [
      {
        label: 'Toplam Satış',
        data: [stats.totalSales],
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      },
    ],
  };

  const ordersProductsData = {
    labels: ['Toplam Sipariş', 'Toplam Ürün'],
    datasets: [
      {
        label: 'Sayı',
        data: [stats.totalOrders, stats.totalProducts],
        backgroundColor: ['rgba(153, 102, 255, 0.6)', 'rgba(255, 159, 64, 0.6)'],
        borderColor: ['rgba(153, 102, 255, 1)', 'rgba(255, 159, 64, 1)'],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="p-6 bg-white dark:bg-zinc-900 rounded-lg shadow-lg mb-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-zinc-50">Dashboard İstatistikleri</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-100 dark:bg-zinc-800 p-4 rounded-lg shadow-sm text-center">
          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Toplam Satış</h3>
          <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{stats.totalSales.toFixed(2)} TL</p>
        </div>
        <div className="bg-gray-100 dark:bg-zinc-800 p-4 rounded-lg shadow-sm text-center">
          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Toplam Sipariş</h3>
          <p className="text-3xl font-bold text-green-600 dark:text-green-400">{stats.totalOrders}</p>
        </div>
        <div className="bg-gray-100 dark:bg-zinc-800 p-4 rounded-lg shadow-sm text-center">
          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Toplam Ürün</h3>
          <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">{stats.totalProducts}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-zinc-50">Toplam Satışlar</h3>
          <Bar data={salesData} />
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-zinc-50">Sipariş ve Ürün Sayıları</h3>
          <Doughnut data={ordersProductsData} />
        </div>
      </div>
    </div>
  );
}
