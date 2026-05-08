// cart is an array of { id, productName, price, qty }
let cart = JSON.parse(localStorage.getItem("bloxfruits_cart") || "[]");

/* ── Save to localStorage ── */
function saveCart() {
    localStorage.setItem("bloxfruits_cart", JSON.stringify(cart));
}

/* ── Add item ── */
export const addToCart = (product) => {
    const existing = cart.find((i) => i.id === product.id);
    if (existing) return;
    cart.push({ id: product.id, productName: product.productName, price: product.price, qty: 1 });
    saveCart();
    renderCart();
    renderBadge();
};

/* ── Change quantity ── */
export const changeQty = (id, delta) => {
    const item = cart.find((i) => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter((i) => i.id !== id);
    }
    saveCart();
    renderCart();
    renderBadge();
    refreshAddButtons();
};

/* ── Remove one item ── */
export const removeItem = (id) => {
    cart = cart.filter((i) => i.id !== id);
    saveCart();
    renderCart();
    renderBadge();
    refreshAddButtons();
};

/* ── Clear all ── */
export const clearCart = () => {
    cart = [];
    saveCart();
    renderCart();
    renderBadge();
    refreshAddButtons();
};

/* ── Check if item is in cart ── */
export const isInCart = (id) => cart.some((i) => i.id === id);

/* ── Get cart ── */
export const getCart = () => cart;

/* ── Render badge ── */
const renderBadge = () => {
    const total = cart.reduce((s, i) => s + i.qty, 0);
    const badge = document.getElementById("cart-badge");
    badge.textContent = total;
    badge.style.display = total > 0 ? "inline-flex" : "none";
};

/* ── Render cart panel ── */
export const renderCart = () => {
    const cartItems = document.getElementById("cart-items");
    const emptyMsg  = document.getElementById("cart-empty-msg");
    const footer    = document.getElementById("cart-footer");
    const totalEl   = document.getElementById("cart-total");

    if (cart.length === 0) {
        emptyMsg.style.display = "block";
        footer.style.display   = "none";
        cartItems.innerHTML    = "";
        return;
    }

    emptyMsg.style.display = "none";
    footer.style.display   = "block";

    let total = 0;
    cartItems.innerHTML = "";

    cart.forEach((item) => {
        const sub = item.price * item.qty;
        total += sub;

        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <div class="cart-item-top">
                <span class="cart-item-name">${item.productName}</span>
                <span class="cart-item-sub">$${sub.toLocaleString()}</span>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn" onclick="window.changeQty(${item.id}, -1)">−</button>
                <span class="cart-qty">${item.qty}</span>
                <button class="qty-btn" onclick="window.changeQty(${item.id}, 1)">+</button>
                <span class="cart-unit">× $${item.price.toLocaleString()}</span>
                <button class="remove-btn" onclick="window.removeItem(${item.id})">🗑</button>
            </div>
        `;
        cartItems.appendChild(div);
    });

    totalEl.textContent = `$${total.toLocaleString()}`;
};

/* ── Refresh add buttons ── */
const refreshAddButtons = () => {
    document.querySelectorAll(".add-button").forEach((btn) => {
        const id = parseInt(btn.dataset.id);
        if (isInCart(id)) {
            btn.disabled = true;
            btn.innerHTML = `<span>Already in Bag</span>`;
        } else {
            btn.disabled = false;
            btn.innerHTML = `<span>⚓ Add to Bag</span>`;
        }
    });
};

/* ── Expose to window for inline onclick ── */
window.changeQty  = changeQty;
window.removeItem = removeItem;
window.clearCart  = clearCart;

/* ── Init on load ── */
window.addEventListener("DOMContentLoaded", () => {
    renderCart();
    renderBadge();
});
