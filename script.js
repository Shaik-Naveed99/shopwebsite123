let cart = [];
let cartTotal = 0;

const cartCountEl = document.getElementById("cart-count");
const cartItemsEl = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");

// Add to Cart
document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    let name = button.getAttribute("data-name");
    let price = parseInt(button.getAttribute("data-price"));

    cart.push({ name, price });
    cartTotal += price;

    updateCart();
  });
});

// Update Cart
function updateCart() {
  cartCountEl.textContent = cart.length;
  cartItemsEl.innerHTML = "";
  cart.forEach((item, index) => {
    let li = document.createElement("li");
    li.textContent = `${item.name} - ₹${item.price}`;
    cartItemsEl.appendChild(li);
  });
  cartTotalEl.textContent = cartTotal;
}

// Checkout
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
  } else {
    alert("Thank you for shopping! Total: ₹" + cartTotal);
    cart = [];
    cartTotal = 0;
    updateCart();
  }
});
