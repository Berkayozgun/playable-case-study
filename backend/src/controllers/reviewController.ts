import { Request, Response } from 'express';
import Review from '../models/Review.js';
import Product from '../models/Product.js';

interface AuthRequest extends Request {
    user?: any;
}

// Get reviews for a product
export const getProductReviews = async (req: Request, res: Response) => {
    try {
        const { productId } = req.params;

        const reviews = await Review.find({ product: productId })
            .populate('user', 'name')
            .sort({ createdAt: -1 });

        res.json(reviews);
    } catch (error: unknown) {
        let message = 'Yorumlar alınırken hata oluştu.';
        if (error instanceof Error) {
            message = error.message;
        }
        res.status(500).json({ message });
    }
};

// Create a review
export const createReview = async (req: AuthRequest, res: Response) => {
    try {
        const { productId } = req.params;
        const { rating, comment } = req.body;

        if (!req.user) {
            res.status(401).json({ message: 'Yorum yapmak için giriş yapmalısınız.' });
            return;
        }

        // Check if user already reviewed this product
        const existingReview = await Review.findOne({
            product: productId,
            user: req.user._id
        });

        if (existingReview) {
            res.status(400).json({ message: 'Bu ürün için zaten yorum yaptınız.' });
            return;
        }

        // Create review
        const review = new Review({
            product: productId,
            user: req.user._id,
            rating,
            comment
        });

        await review.save();

        // Update product rating
        const reviews = await Review.find({ product: productId });
        const avgRating = reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length;

        await Product.findByIdAndUpdate(productId, {
            rating: avgRating,
            numReviews: reviews.length
        });

        const populatedReview = await Review.findById(review._id).populate('user', 'name');
        res.status(201).json(populatedReview);
    } catch (error: unknown) {
        let message = 'Yorum oluşturulurken hata oluştu.';
        if (error instanceof Error) {
            message = error.message;
        }
        res.status(500).json({ message });
    }
};

// Update a review
export const updateReview = async (req: AuthRequest, res: Response) => {
    try {
        const { reviewId } = req.params;
        const { rating, comment } = req.body;

        const review = await Review.findById(reviewId);

        if (!review) {
            res.status(404).json({ message: 'Yorum bulunamadı.' });
            return;
        }

        if (review.user.toString() !== req.user._id.toString()) {
            res.status(403).json({ message: 'Bu yorumu güncelleme yetkiniz yok.' });
            return;
        }

        review.rating = rating || review.rating;
        review.comment = comment || review.comment;
        await review.save();

        // Update product rating
        const reviews = await Review.find({ product: review.product });
        const avgRating = reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length;

        await Product.findByIdAndUpdate(review.product, {
            rating: avgRating,
            numReviews: reviews.length
        });

        const updatedReview = await Review.findById(reviewId).populate('user', 'name');
        res.json(updatedReview);
    } catch (error: unknown) {
        let message = 'Yorum güncellenirken hata oluştu.';
        if (error instanceof Error) {
            message = error.message;
        }
        res.status(500).json({ message });
    }
};

// Delete a review
export const deleteReview = async (req: AuthRequest, res: Response) => {
    try {
        const { reviewId } = req.params;

        const review = await Review.findById(reviewId);

        if (!review) {
            res.status(404).json({ message: 'Yorum bulunamadı.' });
            return;
        }

        if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            res.status(403).json({ message: 'Bu yorumu silme yetkiniz yok.' });
            return;
        }

        const productId = review.product;
        await review.deleteOne();

        // Update product rating
        const reviews = await Review.find({ product: productId });
        const avgRating = reviews.length > 0
            ? reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length
            : 0;

        await Product.findByIdAndUpdate(productId, {
            rating: avgRating,
            numReviews: reviews.length
        });

        res.json({ message: 'Yorum silindi.' });
    } catch (error: unknown) {
        let message = 'Yorum silinirken hata oluştu.';
        if (error instanceof Error) {
            message = error.message;
        }
        res.status(500).json({ message });
    }
};
