import mongoose, { Document, Schema } from 'mongoose';

export interface IProduct extends Document {
    name: string;
    description: string;
    price: number;
    stock: number;
    category: string;
    imageUrl: string; // Main image (backward compatibility)
    images: string[]; // Image gallery
    rating: number;
    numReviews: number;
}

const productSchema = new Schema<IProduct>(
    {
        name: { type: String, required: true },
        description: { type: String, required: true },
        price: { type: Number, required: true },
        stock: { type: Number, required: true, default: 0 },
        category: { type: String, required: true },
        imageUrl: { type: String, required: true },
        images: { type: [String], default: [] }, // Array of image URLs
        rating: { type: Number, default: 0 },
        numReviews: { type: Number, default: 0 },
    },
    { timestamps: true }
);

const Product = mongoose.model<IProduct>('Product', productSchema);

export default Product;
