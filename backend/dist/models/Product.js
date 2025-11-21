import mongoose, { Schema } from 'mongoose';
var ProductSchema = new Schema({
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0 },
    category: { type: String, required: true, trim: true },
    imageUrl: { type: String, trim: true },
}, { timestamps: true });
export default mongoose.model('Product', ProductSchema);
//# sourceMappingURL=Product.js.map