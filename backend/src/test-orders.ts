const API_URL = 'http://localhost:5001/api';

async function testOrders() {
    try {
        // 1. Login
        console.log('Logging in...');
        const loginRes = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'user6@mail.com',
                password: 'password123'
            })
        });

        if (!loginRes.ok) {
            throw new Error(`Login failed: ${loginRes.statusText}`);
        }

        const loginData: any = await loginRes.json();
        const token = loginData.token;
        console.log('Login successful. Token:', token ? 'Yes' : 'No');
        console.log('User ID:', loginData._id);

        // 2. Get Product
        console.log('Fetching products...');
        const productsRes = await fetch(`${API_URL}/products`);
        const products: any = await productsRes.json();

        if (products.length === 0) {
            throw new Error('No products found to order');
        }
        const productId = products[0]._id;
        console.log('Using Product ID:', productId);

        // 3. Create Order
        console.log('Creating order...');
        const orderRes = await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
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
        });

        if (!orderRes.ok) {
            const err = await orderRes.text();
            throw new Error(`Create order failed: ${err}`);
        }

        const orderData: any = await orderRes.json();
        console.log('Order created:', orderData._id);
        console.log('Order User:', orderData.user);

        // 4. Get My Orders
        console.log('Fetching my orders...');
        const myOrdersRes = await fetch(`${API_URL}/orders/myorders`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!myOrdersRes.ok) {
            const err = await myOrdersRes.text();
            throw new Error(`Get my orders failed: ${err}`);
        }

        const myOrders: any = await myOrdersRes.json();
        console.log('My Orders count:', myOrders.length);
        if (myOrders.length > 0) {
            console.log('First order ID:', myOrders[0]._id);
        } else {
            console.log('WARNING: No orders found!');
        }

    } catch (error) {
        console.error('Test failed:', error);
    }
}

testOrders();
