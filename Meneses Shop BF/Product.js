import { addToCart, isInCart, renderCart } from "./Cartilya.js";
import { products } from "./Data.js";

const rarityLabel = {
    common:    "Common",
    uncommon:  "Uncommon",
    rare:      "Rare",
    epic:      "Epic",
    legendary: "Legendary",
    mythical:  "Mythical",
};

let html = "";

products.forEach((product, index) => {
    const available = product.isAvailable && product.quantity > 0;
    const rarity = product.rarity || "common";
    const priceDisplay = product.price > 0 ? `$${product.price.toLocaleString()}` : "N/A";

    html += `
        <div class="product-container" style="animation-delay: ${index * 0.06}s">
            <span class="rarity-badge rarity-${rarity}">${rarityLabel[rarity]}</span>
            <div class="img-wrapper">
                <img class="products-image" src="${product.image}" alt="${product.productName}">
            </div>
            <div class="card-info">
                <p class="product-name">${product.productName}</p>
                <p class="product-price">${priceDisplay}</p>
                <p class="product-stock">Stock: ${product.quantity}</p>
                <p class="product-avail ${available ? "avail-yes" : "avail-no"}">
                    ${available ? "✅ Available" : "❌ Unavailable"}
                </p>
            </div>
            <button
                class="add-button"
                data-id="${index}"
                ${!available || isInCart(index) ? "disabled" : ""}
            >
                <span>${isInCart(index) ? "Already in Bag" : "⚓ Add to Bag"}</span>
            </button>
        </div>
    `;
});

document.getElementById("products-parent").innerHTML = html;

/* ── Add to cart buttons ── */
document.querySelectorAll(".add-button").forEach((btn) => {
    btn.addEventListener("click", function () {
        const id = parseInt(btn.dataset.id);
        const product = products[id];

        addToCart({ id, ...product });

        products[id].quantity--;
        const stockEl = btn.closest(".product-container").querySelector(".product-stock");
        stockEl.textContent = `Stock: ${products[id].quantity}`;

        // Disable button
        btn.disabled = true;
        btn.innerHTML = `<span>Already in Bag</span>`;

        // +1 float animation
        const plus = document.createElement("span");
        plus.textContent = "+1";
        plus.classList.add("plus-pop");
        btn.appendChild(plus);
        setTimeout(() => plus.remove(), 600);

        // Click scale animation
        btn.classList.add("clicked");
        setTimeout(() => btn.classList.remove("clicked"), 300);
    });
});
