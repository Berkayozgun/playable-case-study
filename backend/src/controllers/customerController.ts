import { Request, Response } from 'express';
import User from '../models/User.js';
import Order from '../models/Order.js';

// Get all customers
export const getAllCustomers = async (req: Request, res: Response) => {
    try {
        const customers = await User.find({ role: 'customer' })
            .select('-password')
            .sort({ createdAt: -1 });

        res.json(customers);
    } catch (error: unknown) {
        let message = 'Bilinmeyen bir hata oluştu.';
        if (error instanceof Error) {
            message = error.message;
        }
        res.status(500).json({ message: `Müşteriler alınırken hata: ${message}` });
    }
};

// Get customer orders
export const getCustomerOrders = async (req: Request, res: Response) => {
    try {
        const { customerId } = req.params;

        const orders = await Order.find({ user: customerId })
            .populate('items.product', 'name price')
            .sort({ createdAt: -1 });

        res.json(orders);
    } catch (error: unknown) {
        let message = 'Bilinmeyen bir hata oluştu.';
        if (error instanceof Error) {
            message = error.message;
        }
        res.status(500).json({ message: `Müşteri siparişleri alınırken hata: ${message}` });
    }
};
