import { Request, Response } from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    // Toplam Satışları Hesapla
    const totalSalesResult = await Order.aggregate([
      { $group: { _id: null, totalAmount: { $sum: '$totalAmount' } } },
    ]);
    const totalSales = totalSalesResult.length > 0 ? totalSalesResult[0].totalAmount : 0;

    // Toplam Sipariş Sayısını Hesapla
    const totalOrders = await Order.countDocuments();

    // Toplam Ürün Sayısını Hesapla
    const totalProducts = await Product.countDocuments();

    res.status(200).json({
      totalSales,
      totalOrders,
      totalProducts,
    });
  } catch (error: any) {
    console.error(`Dashboard istatistikleri çekilirken hata oluştu: ${error.message}`);
    res.status(500).json({ message: 'Dashboard istatistikleri çekilirken sunucu hatası oluştu.' });
  }
};
