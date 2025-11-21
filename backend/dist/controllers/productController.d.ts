import { Request, Response } from 'express';
declare const getProducts: (req: Request, res: Response) => Promise<void>;
declare const getProductById: (req: Request, res: Response) => Promise<void>;
declare const createProduct: (req: Request, res: Response) => Promise<void>;
declare const updateProduct: (req: Request, res: Response) => Promise<void>;
declare const deleteProduct: (req: Request, res: Response) => Promise<void>;
export { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
//# sourceMappingURL=productController.d.ts.map