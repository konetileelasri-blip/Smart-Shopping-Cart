// 1. Product data using JavaScript objects

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        image: "🎧"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        image: "⌚"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 1999,
        image: "👟"
    },
    {
        id: 4,
        name: "Backpack",
        price: 999,
        image: "🎒"
    },
    {
        id: 5,
        name: "Camera",
        price: 3999,
        image: "📷"
    },
    {
        id: 6,
        name: "Smartphone",
        price: 12999,
        image: "📱"
    }
];


// 2. Shopping cart array

let cart = [];


// 3. Get HTML elements

const productContainer =
    document.getElementById("productContainer");

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const totalItems =
    document.getElementById("totalItems");

const totalPrice =
    document.getElementById("totalPrice");


// 4. Display products dynamically

function displayProducts() {

    productContainer.innerHTML = "";

    products.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                ${product.image}
            </div>

            <h3>${product.name}</h3>

            <p>₹${product.price.toFixed(2)}</p>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        productContainer.appendChild(card);

    });
}


// 5. Add product to cart

function addToCart(id) {

    const product = products.find(
        item => item.id === id
    );

    const existingItem = cart.find(
        item => item.id === id
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

}


// 6. Increase product quantity

function increaseQuantity(id) {

    const item = cart.find(
        product => product.id === id
    );

    if (item) {
        item.quantity++;
    }

    updateCart();

}


// 7. Decrease product quantity

function decreaseQuantity(id) {

    const item = cart.find(
        product => product.id === id
    );

    if (item) {

        item.quantity--;

        if (item.quantity <= 0) {

            cart = cart.filter(
                product => product.id !== id
            );

        }

    }

    updateCart();

}


// 8. Remove product

function removeItem(id) {

    cart = cart.filter(
        product => product.id !== id
    );

    updateCart();

}


// 9. Update cart and calculate totals

function updateCart() {

    cartItems.innerHTML = "";

    let count = 0;
    let total = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p>Your cart is empty.</p>";

    }

    cart.forEach(item => {

        count += item.quantity;

        total += item.price * item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <p>₹${item.price.toFixed(2)}</p>
            </div>

            <div class="quantity-controls">

                <button onclick="decreaseQuantity(${item.id})">
                    -
                </button>

                <span>${item.quantity}</span>

                <button onclick="increaseQuantity(${item.id})">
                    +
                </button>

                <button class="remove-btn"
                    onclick="removeItem(${item.id})">
                    Remove
                </button>

            </div>
        `;

        cartItems.appendChild(div);

    });

    cartCount.textContent = count;

    totalItems.textContent = count;

    totalPrice.textContent = total.toFixed(2);

}


// 10. Checkout modal

const checkoutBtn =
    document.getElementById("checkoutBtn");

const checkoutModal =
    document.getElementById("checkoutModal");

const checkoutDetails =
    document.getElementById("checkoutDetails");

const modalTotal =
    document.getElementById("modalTotal");


checkoutBtn.addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your shopping cart is empty!");

        return;

    }

    checkoutDetails.innerHTML = "";

    let total = 0;

    cart.forEach(item => {

        const div = document.createElement("p");

        div.textContent =
            `${item.name} × ${item.quantity} = ₹${(item.price * item.quantity).toFixed(2)}`;

        checkoutDetails.appendChild(div);

        total += item.price * item.quantity;

    });

    modalTotal.textContent = total.toFixed(2);

    document.getElementById("orderMessage").textContent = "";

    checkoutModal.style.display = "flex";

});


// 11. Close modal

document.getElementById("closeModal")
    .addEventListener("click", function() {

        checkoutModal.style.display = "none";

    });


// Close modal when clicking outside

checkoutModal.addEventListener("click", function(event) {

    if (event.target === checkoutModal) {

        checkoutModal.style.display = "none";

    }

});


// 12. Confirm demo order

document.getElementById("confirmBtn")
    .addEventListener("click", function() {

        if (cart.length === 0) return;

        document.getElementById("orderMessage")
            .textContent =
            "Your demo order has been confirmed!";

        cart = [];

        updateCart();

    });


// 13. Display products when page loads

displayProducts();

updateCart();