import { Request, Response } from 'express';
import Product from '../models/Product.js';

const getProducts = async (req: Request, res: Response) => {
  try {
    const pageSize = 10;
    const page = Number(req.query.pageNumber) || 1;

    const keyword = req.query.keyword
      ? {
        name: {
          $regex: req.query.keyword,
          $options: 'i',
        },
      }
      : {};

    const category = req.query.category ? { category: req.query.category } : {};

    // Fiyat Filtresi
    const priceFilter: any = {};
    if (req.query.minPrice) priceFilter.$gte = Number(req.query.minPrice);
    if (req.query.maxPrice) priceFilter.$lte = Number(req.query.maxPrice);
    const price = (req.query.minPrice || req.query.maxPrice) ? { price: priceFilter } : {};

    // Puan Filtresi
    const ratingFilter: any = {};
    if (req.query.rating) ratingFilter.$gte = Number(req.query.rating);
    const rating = req.query.rating ? { rating: ratingFilter } : {};

    // Stok Filtresi - Müşteriler için stokta olmayan ürünleri gizle
    // Admin için tüm ürünleri göster (showOutOfStock=true parametresi ile)
    const stockFilter = req.query.showOutOfStock === 'true' ? {} : { stock: { $gt: 0 } };

    const count = await Product.countDocuments({ ...keyword, ...category, ...price, ...rating, ...stockFilter });

    // Sıralama
    let sort: any = { createdAt: -1 }; // Varsayılan: En yeni
    if (req.query.sort) {
      const sortParam = req.query.sort as string;
      if (sortParam === 'price-asc') sort = { price: 1 };
      else if (sortParam === 'price-desc') sort = { price: -1 };
      else if (sortParam === 'rating') sort = { rating: -1 };
      else if (sortParam === 'newest') sort = { createdAt: -1 };
    }

    const products = await Product.find({ ...keyword, ...category, ...price, ...rating, ...stockFilter })
      .sort(sort)
      .limit(pageSize)
      .skip(pageSize * (page - 1));

    res.json({ products, page, pages: Math.ceil(count / pageSize), total: count });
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

// Bulk update products (activate/deactivate)
const bulkUpdateProducts = async (req: Request, res: Response) => {
  try {
    const { productIds, updates } = req.body;

    if (!productIds || !Array.isArray(productIds) || productIds.length === 0) {
      res.status(400).json({ message: 'Ürün ID\'leri gerekli' });
      return;
    }

    const result = await Product.updateMany(
      { _id: { $in: productIds } },
      { $set: updates }
    );

    res.json({
      message: `${result.modifiedCount} ürün güncellendi`,
      modifiedCount: result.modifiedCount
    });
  } catch (error: unknown) {
    let message = 'Bilinmeyen bir hata oluştu.';
    if (error instanceof Error) {
      message = error.message;
    }
    res.status(500).json({ message: `Toplu güncelleme hatası: ${message}` });
  }
};

// Bulk delete products
const bulkDeleteProducts = async (req: Request, res: Response) => {
  try {
    const { productIds } = req.body;

    if (!productIds || !Array.isArray(productIds) || productIds.length === 0) {
      res.status(400).json({ message: 'Ürün ID\'leri gerekli' });
      return;
    }

    const result = await Product.deleteMany({ _id: { $in: productIds } });

    res.json({
      message: `${result.deletedCount} ürün silindi`,
      deletedCount: result.deletedCount
    });
  } catch (error: unknown) {
    let message = 'Bilinmeyen bir hata oluştu.';
    if (error instanceof Error) {
      message = error.message;
    }
    res.status(500).json({ message: `Toplu silme hatası: ${message}` });
  }
};

export { getProducts, getProductById, createProduct, updateProduct, deleteProduct, bulkUpdateProducts, bulkDeleteProducts };

