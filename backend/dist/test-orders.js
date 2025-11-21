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
var API_URL = 'http://localhost:5001/api';
function testOrders() {
    return __awaiter(this, void 0, void 0, function () {
        var loginRes, loginData, token, productsRes, products, productId, orderRes, err, orderData, myOrdersRes, err, myOrders, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 13, , 14]);
                    // 1. Login
                    console.log('Logging in...');
                    return [4 /*yield*/, fetch("".concat(API_URL, "/auth/login"), {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                email: 'user6@mail.com',
                                password: 'password123'
                            })
                        })];
                case 1:
                    loginRes = _a.sent();
                    if (!loginRes.ok) {
                        throw new Error("Login failed: ".concat(loginRes.statusText));
                    }
                    return [4 /*yield*/, loginRes.json()];
                case 2:
                    loginData = _a.sent();
                    token = loginData.token;
                    console.log('Login successful. Token:', token ? 'Yes' : 'No');
                    console.log('User ID:', loginData._id);
                    // 2. Get Product
                    console.log('Fetching products...');
                    return [4 /*yield*/, fetch("".concat(API_URL, "/products"))];
                case 3:
                    productsRes = _a.sent();
                    return [4 /*yield*/, productsRes.json()];
                case 4:
                    products = _a.sent();
                    if (products.length === 0) {
                        throw new Error('No products found to order');
                    }
                    productId = products[0]._id;
                    console.log('Using Product ID:', productId);
                    // 3. Create Order
                    console.log('Creating order...');
                    return [4 /*yield*/, fetch("".concat(API_URL, "/orders"), {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                'Authorization': "Bearer ".concat(token)
                            },
                            body: JSON.stringify({
                                orderItems: [
                                    { productId: productId, quantity: 1 }
                                ],
                                shippingAddress: {
                                    street: 'Test St',
                                    city: 'Test City',
                                    postalCode: '12345',
                                    country: 'Test Country'
                                },
                                totalPrice: 100
                            })
                        })];
                case 5:
                    orderRes = _a.sent();
                    if (!!orderRes.ok) return [3 /*break*/, 7];
                    return [4 /*yield*/, orderRes.text()];
                case 6:
                    err = _a.sent();
                    throw new Error("Create order failed: ".concat(err));
                case 7: return [4 /*yield*/, orderRes.json()];
                case 8:
                    orderData = _a.sent();
                    console.log('Order created:', orderData._id);
                    console.log('Order User:', orderData.user);
                    // 4. Get My Orders
                    console.log('Fetching my orders...');
                    return [4 /*yield*/, fetch("".concat(API_URL, "/orders/myorders"), {
                            method: 'GET',
                            headers: {
                                'Authorization': "Bearer ".concat(token)
                            }
                        })];
                case 9:
                    myOrdersRes = _a.sent();
                    if (!!myOrdersRes.ok) return [3 /*break*/, 11];
                    return [4 /*yield*/, myOrdersRes.text()];
                case 10:
                    err = _a.sent();
                    throw new Error("Get my orders failed: ".concat(err));
                case 11: return [4 /*yield*/, myOrdersRes.json()];
                case 12:
                    myOrders = _a.sent();
                    console.log('My Orders count:', myOrders.length);
                    if (myOrders.length > 0) {
                        console.log('First order ID:', myOrders[0]._id);
                    }
                    else {
                        console.log('WARNING: No orders found!');
                    }
                    return [3 /*break*/, 14];
                case 13:
                    error_1 = _a.sent();
                    console.error('Test failed:', error_1);
                    return [3 /*break*/, 14];
                case 14: return [2 /*return*/];
            }
        });
    });
}
testOrders();
export {};
//# sourceMappingURL=test-orders.js.map