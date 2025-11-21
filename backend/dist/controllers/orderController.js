var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
import Order from '../models/Order.js';
import Product from '../models/Product.js'; // Ürün stoklarını güncellemek için
var createOrder = function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, orderItems, shippingAddress, totalPrice, itemsForOrder, order, createdOrder, error_1, message;
    var _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                _a = req.body, orderItems = _a.orderItems, shippingAddress = _a.shippingAddress, totalPrice = _a.totalPrice;
                console.log('CREATE ORDER - Req User ID:', (_b = req.user) === null || _b === void 0 ? void 0 : _b._id);
                if (orderItems && orderItems.length === 0) {
                    res.status(400).json({ message: 'Sepet boş, sipariş oluşturulamaz.' });
                    return [2 /*return*/];
                }
                _c.label = 1;
            case 1:
                _c.trys.push([1, 4, , 5]);
                return [4 /*yield*/, Promise.all(orderItems.map(function (item) { return __awaiter(void 0, void 0, void 0, function () {
                        var product;
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0: return [4 /*yield*/, Product.findById(item.productId)];
                                case 1:
                                    product = _a.sent();
                                    if (!product) {
                                        throw new Error("\u00DCr\u00FCn bulunamad\u0131: ".concat(item.productId));
                                    }
                                    if (product.stock < item.quantity) {
                                        throw new Error("Yetersiz stok: ".concat(product.name, ". Mevcut stok: ").concat(product.stock));
                                    }
                                    // Stokları güncelle
                                    product.stock -= item.quantity;
                                    return [4 /*yield*/, product.save()];
                                case 2:
                                    _a.sent();
                                    return [2 /*return*/, {
                                            product: product._id,
                                            quantity: item.quantity,
                                            price: product.price,
                                        }];
                            }
                        });
                    }); }))];
            case 2:
                itemsForOrder = _c.sent();
                order = new Order({
                    user: req.user._id, // Auth middleware'den gelen user ID
                    items: itemsForOrder,
                    shippingAddress: shippingAddress,
                    totalAmount: totalPrice,
                });
                return [4 /*yield*/, order.save()];
            case 3:
                createdOrder = _c.sent();
                res.status(201).json(createdOrder);
                return [3 /*break*/, 5];
            case 4:
                error_1 = _c.sent();
                message = 'Sipariş oluşturulurken bir hata oluştu.';
                if (error_1 instanceof Error) {
                    message = error_1.message;
                }
                console.error('Sipariş oluşturma hatası:', error_1);
                res.status(500).json({ message: message });
                return [3 /*break*/, 5];
            case 5: return [2 /*return*/];
        }
    });
}); };
var getAllOrders = function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var orders, error_2, message;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, Order.find({}).populate('user', 'name email').populate('items.product', 'name imageUrl')];
            case 1:
                orders = _a.sent();
                res.json(orders);
                return [3 /*break*/, 3];
            case 2:
                error_2 = _a.sent();
                message = 'Siparişler çekilirken bir hata oluştu.';
                if (error_2 instanceof Error) {
                    message = error_2.message;
                }
                console.error('Tüm siparişleri çekme hatası:', error_2);
                res.status(500).json({ message: message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); };
var getMyOrders = function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var orders, error_3, message;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, Order.find({ user: req.user._id }).populate('items.product', 'name imageUrl')];
            case 1:
                orders = _a.sent();
                res.json(orders);
                return [3 /*break*/, 3];
            case 2:
                error_3 = _a.sent();
                message = 'Siparişler çekilirken bir hata oluştu.';
                if (error_3 instanceof Error) {
                    message = error_3.message;
                }
                console.error('Kullanıcı siparişlerini çekme hatası:', error_3);
                res.status(500).json({ message: message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); };
export { createOrder, getAllOrders, getMyOrders };
//# sourceMappingURL=orderController.js.map