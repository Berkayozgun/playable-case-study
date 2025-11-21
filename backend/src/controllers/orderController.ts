import { Request, Response } from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js'; // Ürün stoklarını güncellemek için

interface OrderItemPayload {
  productId: string;
  quantity: number;
}

const createOrder = async (req: Request, res: Response) => {
  const { orderItems, shippingAddress, totalPrice } = req.body;

  // Geçici olarak bir admin kullanıcısı atayalım, daha sonra gerçek kullanıcı eklenecek
  const userId = '69207589e47e01f3d1d75330'; // Örnek bir admin ID'si veya seed'den gelen admin ID'si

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
      user: userId,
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
  // Geçici admin kontrolü (Gerçek uygulamada JWT veya session ile yapılır)
  // req.user.isAdmin gibi bir kontrol burada olmalı
  // Şimdilik herhangi bir kullanıcı erişebilir varsayıyoruz veya mock bir admin ID ile kontrol edebiliriz.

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

export { createOrder, getAllOrders };
