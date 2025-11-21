import { Request, Response } from 'express';
import Order from '../models/Order.js';
import User from '../models/User.js';
import Product from '../models/Product.js';

// Get Dashboard Statistics
export const getDashboardStats = async (req: Request, res: Response) => {
    try {
        // Total Sales
        const orders = await Order.find({});
        const totalSales = orders.reduce((acc, order) => acc + order.totalAmount, 0);

        // Total Orders
        const totalOrders = orders.length;

        // Total Customers
        const totalCustomers = await User.countDocuments({ role: 'customer' });

        // Recent Orders (last 5)
        const recentOrders = await Order.find({})
            .sort({ createdAt: -1 })
            .limit(5)
            .populate('user', 'name email')
            .populate('items.product', 'name');

        // Popular Products (top 5 by number of orders)
        const productSales = await Order.aggregate([
            { $unwind: '$items' },
            {
                $group: {
                    _id: '$items.product',
                    totalQuantity: { $sum: '$items.quantity' },
                    totalRevenue: { $sum: { $multiply: ['$items.quantity', '$items.price'] } }
                }
            },
            { $sort: { totalQuantity: -1 } },
            { $limit: 5 }
        ]);

        const popularProducts = await Product.populate(productSales, { path: '_id', select: 'name imageUrl price' });

        // Sales by Month (last 6 months)
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

        const salesByMonth = await Order.aggregate([
            { $match: { createdAt: { $gte: sixMonthsAgo } } },
            {
                $group: {
                    _id: {
                        year: { $year: '$createdAt' },
                        month: { $month: '$createdAt' }
                    },
                    totalSales: { $sum: '$totalAmount' },
                    orderCount: { $sum: 1 }
                }
            },
            { $sort: { '_id.year': 1, '_id.month': 1 } }
        ]);

        res.json({
            totalSales,
            totalOrders,
            totalCustomers,
            recentOrders,
            popularProducts,
            salesByMonth
        });
    } catch (error: unknown) {
        let message = 'Dashboard istatistikleri alınırken hata oluştu.';
        if (error instanceof Error) {
            message = error.message;
        }
        console.error('Dashboard stats error:', error);
        res.status(500).json({ message });
    }
};
