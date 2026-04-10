var SERVER = 'http://localhost:5000';

window.onload = function() {
  loadProducts();
};

function loadProducts() {
  fetch(SERVER + '/api/products')
    .then(function(res) { return res.json(); })
    .then(function(products) { showProducts(products); })
    .catch(function() {
      document.getElementById('productList').innerHTML =
        '<p style="color:red">❌ Backend not running! Open terminal, go to Backend folder, type: node server.js</p>';
    });
}

function showProducts(products) {
  var container = document.getElementById('productList');
  container.innerHTML = '';
  products.forEach(function(product) {
    var card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML =
      '<h3>' + product.name + '</h3>' +
      '<p class="category">' + product.category + '</p>' +
      '<p class="price">₹' + product.price + '</p>' +
      '<button onclick="addToCart(' + product.id + ', \'' + product.name + '\')">Add to Cart</button>';
    container.appendChild(card);
  });
}

function addToCart(productId, productName) {
  fetch(SERVER + '/api/cart', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId: productId })
  })
    .then(function(res) { return res.json(); })
    .then(function(data) {
      alert(productName + ' added to cart!');
      updateCartCount(data.cart);
    });
}

function openCart() {
  fetch(SERVER + '/api/cart')
    .then(function(res) { return res.json(); })
    .then(function(cart) {
      showCartItems(cart);
      document.getElementById('cartPanel').classList.remove('hidden');
    });
}

function closeCart() {
  document.getElementById('cartPanel').classList.add('hidden');
}

function showCartItems(cart) {
  var container = document.getElementById('cartItems');
  var footer = document.getElementById('cartFooter');

  if (cart.length === 0) {
    container.innerHTML = '<p style="color:#888; margin-top:10px">Cart is empty.</p>';
    footer.classList.add('hidden');
    return;
  }

  container.innerHTML = '';
  var total = 0;

  cart.forEach(function(item) {
    total = total + (item.price * item.quantity);
    var div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML =
      '<div class="cart-item-info">' +
        '<p>' + item.name + '</p>' +
        '<span>₹' + item.price + ' × ' + item.quantity + '</span>' +
      '</div>' +
      '<button onclick="removeFromCart(' + item.productId + ')">Remove</button>';
    container.appendChild(div);
  });

  document.getElementById('cartTotal').textContent = '₹' + total;
  footer.classList.remove('hidden');
}

function removeFromCart(productId) {
  fetch(SERVER + '/api/cart/' + productId, { method: 'DELETE' })
    .then(function(res) { return res.json(); })
    .then(function(data) {
      showCartItems(data.cart);
      updateCartCount(data.cart);
    });
}

function placeOrder() {
  fetch(SERVER + '/api/orders', { method: 'POST' })
    .then(function(res) { return res.json(); })
    .then(function(data) {
      if (data.error) { alert(data.error); return; }
      alert('🎉 Order placed! Total: ₹' + data.order.total);
      closeCart();
      document.getElementById('cartCount').textContent = '0';
    });
}

function updateCartCount(cart) {
  var total = 0;
  cart.forEach(function(item) { total = total + item.quantity; });
  document.getElementById('cartCount').textContent = total;
}