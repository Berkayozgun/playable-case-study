import { Request, Response } from 'express';
import Product from '../models/Product.js';

const getProducts = async (req: Request, res: Response) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error: unknown) {
    let message = 'Bilinmeyen bir hata oluştu.';
    if (error instanceof Error) {
      message = error.message;
    }
    res.status(500).json({ message });
  }
};

const getProductById = async (req: Request, res: Response) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Ürün bulunamadı' });
    }
  } catch (error: unknown) {
    let message = 'Bilinmeyen bir hata oluştu.';
    if (error instanceof Error) {
      message = error.message;
    }
    res.status(500).json({ message });
  }
};

export { getProducts, getProductById };
