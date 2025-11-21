import { Request, Response } from 'express';
interface AuthenticatedRequest extends Request {
    user?: any;
}
declare const createOrder: (req: AuthenticatedRequest, res: Response) => Promise<void>;
declare const getAllOrders: (req: Request, res: Response) => Promise<void>;
declare const getMyOrders: (req: AuthenticatedRequest, res: Response) => Promise<void>;
export { createOrder, getAllOrders, getMyOrders };
//# sourceMappingURL=orderController.d.ts.map