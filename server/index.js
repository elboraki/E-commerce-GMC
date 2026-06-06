const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const products = [
  { id: 1, name: 'Wireless Headphones', price: 79.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', description: 'High quality wireless headphones with noise cancellation.' },
  { id: 2, name: 'Smart Watch', price: 199.99, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', description: 'Track your fitness and stay connected.' },
  { id: 3, name: 'Laptop Backpack', price: 49.99, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', description: 'Durable backpack for laptops up to 15 inches.' },
  { id: 4, name: 'Mechanical Keyboard', price: 129.99, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400', description: 'RGB mechanical keyboard for gamers and typists.' },
  { id: 5, name: 'Gaming Mouse', price: 59.99, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400', description: 'Precision gaming mouse with adjustable DPI.' },
  { id: 6, name: 'USB-C Hub', price: 39.99, image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400', description: '7-in-1 USB-C hub with HDMI and SD card reader.' },
  { id: 7, name: 'Bluetooth Speaker', price: 89.99, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400', description: 'Portable speaker with 12-hour battery life.' },
  { id: 8, name: 'Webcam HD', price: 69.99, image: 'https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=400', description: '1080p webcam for video calls and streaming.' },
];

const orders = [];

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

app.post('/api/orders', (req, res) => {
  const { customer, items, payment } = req.body;

  if (!customer || !items || items.length === 0 || !payment) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  if (!payment.cardNumber || !payment.cardName || !payment.expiry || !payment.cvv) {
    return res.status(400).json({ message: 'Invalid payment information' });
  }

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const order = {
    id: orders.length + 1,
    customer,
    items,
    total: parseFloat(total.toFixed(2)),
    payment: {
      last4: payment.cardNumber.slice(-4),
      cardName: payment.cardName,
    },
    status: 'paid',
    createdAt: new Date().toISOString(),
  };

  orders.push(order);
  res.status(201).json(order);
});

app.get('/api/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === parseInt(req.params.id));
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
