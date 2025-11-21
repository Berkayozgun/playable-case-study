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

const createProduct = async (req: Request, res: Response) => {
  try {
    const { name, description, price, stock, category, imageUrl } = req.body;

    const product = new Product({
      name,
      description,
      price,
      stock,
      category,
      imageUrl,
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error: unknown) {
    let message = 'Bilinmeyen bir hata oluştu.';
    if (error instanceof Error) {
      message = error.message;
    }
    res.status(500).json({ message: `Ürün oluşturulurken hata oluştu: ${message}` });
  }
};

const updateProduct = async (req: Request, res: Response) => {
  try {
    const { name, description, price, stock, category, imageUrl } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
      product.name = name || product.name;
      product.description = description || product.description;
      product.price = price || product.price;
      product.stock = stock !== undefined ? stock : product.stock;
      product.category = category || product.category;
      product.imageUrl = imageUrl || product.imageUrl;

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: 'Ürün bulunamadı' });
    }
  } catch (error: unknown) {
    let message = 'Bilinmeyen bir hata oluştu.';
    if (error instanceof Error) {
      message = error.message;
    }
    res.status(500).json({ message: `Ürün güncellenirken hata oluştu: ${message}` });
  }
};

const deleteProduct = async (req: Request, res: Response) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      await product.deleteOne();
      res.json({ message: 'Ürün kaldırıldı' });
    } else {
      res.status(404).json({ message: 'Ürün bulunamadı' });
    }
  } catch (error: unknown) {
    let message = 'Bilinmeyen bir hata oluştu.';
    if (error instanceof Error) {
      message = error.message;
    }
    res.status(500).json({ message: `Ürün silinirken hata oluştu: ${message}` });
  }
};

export { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
