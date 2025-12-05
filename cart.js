// GLOBAL CART SYSTEM USING localStorage

function getCart() {
    return JSON.parse(localStorage.getItem("cart") || "[]");
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function addToCart(product) {
    let cart = getCart();
    let existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    saveCart(cart);
    alert(product.name + " added to cart!");
}

// Update cart count badge
function updateCartCount() {
    let cart = getCart();
    let count = cart.reduce((sum, item) => sum + item.qty, 0);

    let badge = document.getElementById("cartCount");
    if (badge) badge.innerText = count;
}

// Remove item
function removeItem(id) {
    let cart = getCart().filter(item => item.id !== id);
    saveCart(cart);
    renderCartItems();
}

// Change quantity
function changeQty(id, amount) {
    let cart = getCart();

    let item = cart.find(i => i.id === id);
    if (!item) return;

    item.qty += amount;

    if (item.qty < 1) {
        cart = cart.filter(i => i.id !== id);
    }

    saveCart(cart);
    renderCartItems();
}