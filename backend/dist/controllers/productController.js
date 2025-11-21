var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
import Product from '../models/Product.js';
var getProducts = function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var pageSize, page, keyword, category, priceFilter, price, ratingFilter, rating, count, sort, sortParam, products, error_1, message;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 3, , 4]);
                pageSize = 10;
                page = Number(req.query.pageNumber) || 1;
                keyword = req.query.keyword
                    ? {
                        name: {
                            $regex: req.query.keyword,
                            $options: 'i',
                        },
                    }
                    : {};
                category = req.query.category ? { category: req.query.category } : {};
                priceFilter = {};
                if (req.query.minPrice)
                    priceFilter.$gte = Number(req.query.minPrice);
                if (req.query.maxPrice)
                    priceFilter.$lte = Number(req.query.maxPrice);
                price = (req.query.minPrice || req.query.maxPrice) ? { price: priceFilter } : {};
                ratingFilter = {};
                if (req.query.rating)
                    ratingFilter.$gte = Number(req.query.rating);
                rating = req.query.rating ? { rating: ratingFilter } : {};
                return [4 /*yield*/, Product.countDocuments(__assign(__assign(__assign(__assign({}, keyword), category), price), rating))];
            case 1:
                count = _a.sent();
                sort = { createdAt: -1 };
                if (req.query.sort) {
                    sortParam = req.query.sort;
                    if (sortParam === 'price-asc')
                        sort = { price: 1 };
                    else if (sortParam === 'price-desc')
                        sort = { price: -1 };
                    else if (sortParam === 'rating')
                        sort = { rating: -1 };
                    else if (sortParam === 'newest')
                        sort = { createdAt: -1 };
                }
                return [4 /*yield*/, Product.find(__assign(__assign(__assign(__assign({}, keyword), category), price), rating))
                        .sort(sort)
                        .limit(pageSize)
                        .skip(pageSize * (page - 1))];
            case 2:
                products = _a.sent();
                res.json({ products: products, page: page, pages: Math.ceil(count / pageSize), total: count });
                return [3 /*break*/, 4];
            case 3:
                error_1 = _a.sent();
                message = 'Bilinmeyen bir hata oluştu.';
                if (error_1 instanceof Error) {
                    message = error_1.message;
                }
                res.status(500).json({ message: message });
                return [3 /*break*/, 4];
            case 4: return [2 /*return*/];
        }
    });
}); };
var getProductById = function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var product, error_2, message;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, Product.findById(req.params.id)];
            case 1:
                product = _a.sent();
                if (product) {
                    res.json(product);
                }
                else {
                    res.status(404).json({ message: 'Ürün bulunamadı' });
                }
                return [3 /*break*/, 3];
            case 2:
                error_2 = _a.sent();
                message = 'Bilinmeyen bir hata oluştu.';
                if (error_2 instanceof Error) {
                    message = error_2.message;
                }
                res.status(500).json({ message: message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); };
var createProduct = function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, name, description, price, stock, category, imageUrl, product, createdProduct, error_3, message;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                _a = req.body, name = _a.name, description = _a.description, price = _a.price, stock = _a.stock, category = _a.category, imageUrl = _a.imageUrl;
                product = new Product({
                    name: name,
                    description: description,
                    price: price,
                    stock: stock,
                    category: category,
                    imageUrl: imageUrl,
                });
                return [4 /*yield*/, product.save()];
            case 1:
                createdProduct = _b.sent();
                res.status(201).json(createdProduct);
                return [3 /*break*/, 3];
            case 2:
                error_3 = _b.sent();
                message = 'Bilinmeyen bir hata oluştu.';
                if (error_3 instanceof Error) {
                    message = error_3.message;
                }
                res.status(500).json({ message: "\u00DCr\u00FCn olu\u015Fturulurken hata olu\u015Ftu: ".concat(message) });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); };
var updateProduct = function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, name, description, price, stock, category, imageUrl, product, updatedProduct, error_4, message;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 5, , 6]);
                _a = req.body, name = _a.name, description = _a.description, price = _a.price, stock = _a.stock, category = _a.category, imageUrl = _a.imageUrl;
                return [4 /*yield*/, Product.findById(req.params.id)];
            case 1:
                product = _b.sent();
                if (!product) return [3 /*break*/, 3];
                product.name = name || product.name;
                product.description = description || product.description;
                product.price = price || product.price;
                product.stock = stock !== undefined ? stock : product.stock;
                product.category = category || product.category;
                product.imageUrl = imageUrl || product.imageUrl;
                return [4 /*yield*/, product.save()];
            case 2:
                updatedProduct = _b.sent();
                res.json(updatedProduct);
                return [3 /*break*/, 4];
            case 3:
                res.status(404).json({ message: 'Ürün bulunamadı' });
                _b.label = 4;
            case 4: return [3 /*break*/, 6];
            case 5:
                error_4 = _b.sent();
                message = 'Bilinmeyen bir hata oluştu.';
                if (error_4 instanceof Error) {
                    message = error_4.message;
                }
                res.status(500).json({ message: "\u00DCr\u00FCn g\u00FCncellenirken hata olu\u015Ftu: ".concat(message) });
                return [3 /*break*/, 6];
            case 6: return [2 /*return*/];
        }
    });
}); };
var deleteProduct = function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var product, error_5, message;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 5, , 6]);
                return [4 /*yield*/, Product.findById(req.params.id)];
            case 1:
                product = _a.sent();
                if (!product) return [3 /*break*/, 3];
                return [4 /*yield*/, product.deleteOne()];
            case 2:
                _a.sent();
                res.json({ message: 'Ürün kaldırıldı' });
                return [3 /*break*/, 4];
            case 3:
                res.status(404).json({ message: 'Ürün bulunamadı' });
                _a.label = 4;
            case 4: return [3 /*break*/, 6];
            case 5:
                error_5 = _a.sent();
                message = 'Bilinmeyen bir hata oluştu.';
                if (error_5 instanceof Error) {
                    message = error_5.message;
                }
                res.status(500).json({ message: "\u00DCr\u00FCn silinirken hata olu\u015Ftu: ".concat(message) });
                return [3 /*break*/, 6];
            case 6: return [2 /*return*/];
        }
    });
}); };
export { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
//# sourceMappingURL=productController.js.map