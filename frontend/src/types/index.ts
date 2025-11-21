export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  imageUrl?: string;
  images?: string[]; // Image gallery
  rating?: number;
  numReviews?: number;
  createdAt: string;
  updatedAt: string;
  quantity?: number; // For cart
}
