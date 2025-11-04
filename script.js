// Sample menu items
const menuItems = [
  { id: 1, name: "Margherita Pizza", price: 250, desc: "Classic cheese pizza" },
  { id: 2, name: "Veg Burger", price: 120, desc: "Loaded veggie burger" },
  { id: 3, name: "Chicken Biryani", price: 200, desc: "Spicy chicken rice" },
  { id: 4, name: "Paneer Butter Masala", price: 180, desc: "Creamy paneer curry" },
  { id: 5, name: "Pasta Alfredo", price: 150, desc: "White sauce pasta" }
];

// Show menu dynamically
if (document.getElementById("menuContainer")) {
  const container = document.getElementById("menuContainer");
  menuItems.forEach(item => {
    const div = document.createElement("div");
    div.className = "menu-item";
    div.innerHTML = `
      <h3>${item.name}</h3>
      <p>${item.desc}</p>
      <p>₹${item.price}</p>
      <button onclick="addToCart(${item.id})">Add to Cart</button>
    `;
    container.appendChild(div);
  });
}

// Add to cart
function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const item = menuItems.find(i => i.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(item.name + " added to cart!");
}

// Display cart
if (document.getElementById("cartContainer")) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const container = document.getElementById("cartContainer");

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    let total = 0;
    let table = `
      <table>
      <tr><th>Item</th><th>Qty</th><th>Price</th></tr>
    `;
    cart.forEach(i => {
      total += i.price * i.quantity;
      table += `<tr><td>${i.name}</td><td>${i.quantity}</td><td>₹${i.price * i.quantity}</td></tr>`;
    });
    table += `</table><h3>Total: ₹${total}</h3>
      <a href="checkout.html"><button class="checkout">Proceed to Checkout</button></a>`;
    container.innerHTML = table;
  }
}

// Checkout
if (document.getElementById("checkoutForm")) {
  document.getElementById("checkoutForm").addEventListener("submit", e => {
    e.preventDefault();
    localStorage.removeItem("cart");
    alert("✅ Order placed successfully!");
    window.location.href = "index.html";
  });
}
