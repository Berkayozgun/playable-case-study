import { Request, Response } from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js'; // Ürün stoklarını güncellemek için

interface OrderItemPayload {
  productId: string;
  quantity: number;
}

// Request tipini genişletmek için interface (authMiddleware ile eklenen user için)
interface AuthenticatedRequest extends Request {
  user?: any;
}

const createOrder = async (req: AuthenticatedRequest, res: Response) => {
  const { orderItems, shippingAddress, totalPrice } = req.body;
  console.log('CREATE ORDER - Req User ID:', req.user?._id);

  if (orderItems && orderItems.length === 0) {
    res.status(400).json({ message: 'Sepet boş, sipariş oluşturulamaz.' });
    return;
  }

  try {
    // Sipariş öğelerini Product modeline uygun hale getir
    const itemsForOrder = await Promise.all(
      orderItems.map(async (item: OrderItemPayload) => {
        const product = await Product.findById(item.productId);
        if (!product) {
          throw new Error(`Ürün bulunamadı: ${item.productId}`);
        }
        if (product.stock < item.quantity) {
          throw new Error(`Yetersiz stok: ${product.name}. Mevcut stok: ${product.stock}`);
        }
        // Stokları güncelle
        product.stock -= item.quantity;
        await product.save();

        return {
          product: product._id,
          quantity: item.quantity,
          price: product.price,
        };
      })
    );

    const order = new Order({
      user: req.user._id, // Auth middleware'den gelen user ID
      items: itemsForOrder,
      shippingAddress,
      totalAmount: totalPrice,
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  } catch (error: unknown) {
    let message = 'Sipariş oluşturulurken bir hata oluştu.';
    if (error instanceof Error) {
      message = error.message;
    }
    console.error('Sipariş oluşturma hatası:', error);
    res.status(500).json({ message });
  }
};

const getAllOrders = async (req: Request, res: Response) => {
  try {
    const orders = await Order.find({}).populate('user', 'name email').populate('items.product', 'name imageUrl');
    res.json(orders);
  } catch (error: unknown) {
    let message = 'Siparişler çekilirken bir hata oluştu.';
    if (error instanceof Error) {
      message = error.message;
    }
    console.error('Tüm siparişleri çekme hatası:', error);
    res.status(500).json({ message });
  }
};

const getMyOrders = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate('items.product', 'name imageUrl');
    res.json(orders);
  } catch (error: unknown) {
    let message = 'Siparişler çekilirken bir hata oluştu.';
    if (error instanceof Error) {
      message = error.message;
    }
    console.error('Kullanıcı siparişlerini çekme hatası:', error);
    res.status(500).json({ message });
  }
};

export { createOrder, getAllOrders, getMyOrders };
