const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const products = [
  { id: 1, name: 'Headphones',    price: 1999, category: 'Electronics' },
  { id: 2, name: 'Running Shoes', price: 2499, category: 'Footwear'    },
  { id: 3, name: 'Backpack',      price: 1299, category: 'Bags'        },
  { id: 4, name: 'Sunglasses',    price:  899, category: 'Accessories' },
  { id: 5, name: 'Smart Watch',   price: 4999, category: 'Electronics' },
  { id: 6, name: 'Water Bottle',  price:  499, category: 'Sports'      },
];

let cart = [];

app.get('/api/products', function(req, res) {
  res.json(products);
});

app.get('/api/cart', function(req, res) {
  res.json(cart);
});

app.post('/api/cart', function(req, res) {
  var productId = req.body.productId;
  var product = products.find(function(p) { return p.id === productId; });
  if (!product) { res.json({ error: 'Not found' }); return; }

  var existing = cart.find(function(item) { return item.productId === productId; });
  if (existing) {
    existing.quantity = existing.quantity + 1;
  } else {
    cart.push({ productId: product.id, name: product.name, price: product.price, quantity: 1 });
  }
  res.json({ message: 'Added!', cart: cart });
});

app.delete('/api/cart/:id', function(req, res) {
  var productId = parseInt(req.params.id);
  cart = cart.filter(function(item) { return item.productId !== productId; });
  res.json({ message: 'Removed!', cart: cart });
});

app.post('/api/orders', function(req, res) {
  if (cart.length === 0) { res.json({ error: 'Cart is empty' }); return; }
  var total = 0;
  cart.forEach(function(item) { total = total + (item.price * item.quantity); });
  var order = { id: Date.now(), items: cart, total: total };
  cart = [];
  res.json({ message: 'Order placed!', order: order });
});

app.listen(5000, function() {
  console.log('Server running at http://localhost:5000');
});