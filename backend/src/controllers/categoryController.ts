import { Request, Response } from 'express';
import Category from '../models/Category.js';

// Get all categories
export const getCategories = async (req: Request, res: Response) => {
    try {
        const categories = await Category.find().sort({ name: 1 });
        res.json(categories);
    } catch (error: unknown) {
        let message = 'Bilinmeyen bir hata oluştu.';
        if (error instanceof Error) {
            message = error.message;
        }
        res.status(500).json({ message: `Kategoriler alınırken hata: ${message}` });
    }
};

// Get category by ID
export const getCategoryById = async (req: Request, res: Response) => {
    try {
        const category = await Category.findById(req.params.id);
        if (category) {
            res.json(category);
        } else {
            res.status(404).json({ message: 'Kategori bulunamadı' });
        }
    } catch (error: unknown) {
        let message = 'Bilinmeyen bir hata oluştu.';
        if (error instanceof Error) {
            message = error.message;
        }
        res.status(500).json({ message: `Kategori alınırken hata: ${message}` });
    }
};

// Create category
export const createCategory = async (req: Request, res: Response) => {
    try {
        const { name, slug, description } = req.body;

        const categoryExists = await Category.findOne({ $or: [{ name }, { slug }] });
        if (categoryExists) {
            res.status(400).json({ message: 'Bu kategori zaten mevcut' });
            return;
        }

        const category = new Category({ name, slug, description });
        const createdCategory = await category.save();
        res.status(201).json(createdCategory);
    } catch (error: unknown) {
        let message = 'Bilinmeyen bir hata oluştu.';
        if (error instanceof Error) {
            message = error.message;
        }
        res.status(500).json({ message: `Kategori oluşturulurken hata: ${message}` });
    }
};

// Update category
export const updateCategory = async (req: Request, res: Response) => {
    try {
        const { name, slug, description } = req.body;
        const category = await Category.findById(req.params.id);

        if (category) {
            category.name = name || category.name;
            category.slug = slug || category.slug;
            category.description = description || category.description;

            const updatedCategory = await category.save();
            res.json(updatedCategory);
        } else {
            res.status(404).json({ message: 'Kategori bulunamadı' });
        }
    } catch (error: unknown) {
        let message = 'Bilinmeyen bir hata oluştu.';
        if (error instanceof Error) {
            message = error.message;
        }
        res.status(500).json({ message: `Kategori güncellenirken hata: ${message}` });
    }
};

// Delete category
export const deleteCategory = async (req: Request, res: Response) => {
    try {
        const category = await Category.findById(req.params.id);

        if (category) {
            await category.deleteOne();
            res.json({ message: 'Kategori silindi' });
        } else {
            res.status(404).json({ message: 'Kategori bulunamadı' });
        }
    } catch (error: unknown) {
        let message = 'Bilinmeyen bir hata oluştu.';
        if (error instanceof Error) {
            message = error.message;
        }
        res.status(500).json({ message: `Kategori silinirken hata: ${message}` });
    }
};
