document.addEventListener("DOMContentLoaded", () => {
    fetchProducts();
    updateCartUI(); 

    
    const cartItemsContainer = document.getElementById("cart-items");
    cartItemsContainer.addEventListener("click", (event) => {
        const button = event.target;
        const itemId = parseInt(button.dataset.id);

        if (!itemId) return; 
        if (button.classList.contains("increase")) {
            updateQuantity(itemId, 1);
        } else if (button.classList.contains("decrease")) {
            updateQuantity(itemId, -1);
        } else if (button.classList.contains("remove")) {
            removeFromCart(itemId);
        }
    });
});


function fetchProducts() {
    fetch("https://api.jsonbin.io/v3/b/67b03154acd3cb34a8e2da74")
        .then(response => response.json())
        .then(data => {
            console.log("API Response:", data);
            displayProducts(data.record); 
        })
        .catch(error => console.error("Error fetching products:", error));
}


function displayProducts(products) {
    const productsContainer = document.getElementById("products");
    productsContainer.innerHTML = ""; 

    products.forEach(product => {
        const productDiv = document.createElement("div");
        productDiv.classList.add("product");

        productDiv.innerHTML = `
            <img src="${product.food_image}" alt="${product.food_name}" width="180px" height="140px">
            <h3>${product.food_name}</h3>
            <h4>${product.food_category}</h4>
            <p style="color:gray;">${product.food_description}</p>
            <p>Price: $${product.food_price.toFixed(2)}</p>
            <button onclick="addToCart(${product.food_id}, '${product.food_name}', ${product.food_price})">Add to Cart</button>
        `;

        productsContainer.appendChild(productDiv);
    });
}


let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(id, name, price) {
    id = parseInt(id); 

    let item = cart.find(item => item.id === id);
    if (item) {
        item.quantity++;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }
    saveCart();
}


function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartUI();
}


function updateQuantity(id, change) {
    id = parseInt(id);
    if (isNaN(id)) return; 

    let item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
            return;
        }
    }
    saveCart();
}


function removeFromCart(id) {
    id = parseInt(id);
    if (isNaN(id)) return; 

    cart = cart.filter(item => item.id !== id);
    saveCart();
}


function updateCartUI() {
    const cartItemsContainer = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");
    
    cartItemsContainer.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;

        const li = document.createElement("li");
        li.innerHTML = `
            ${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}
            <button class="decrease" data-id="${item.id}">-</button>
            <button class="increase" data-id="${item.id}">+</button>
            <button class="remove" data-id="${item.id}">Remove</button>
        `;
        cartItemsContainer.appendChild(li);
    });

    cartCount.innerText = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartTotal.innerText = total.toFixed(2);
}


function toggleCart() {
    const cartPanel = document.getElementById("cartpanel");
    cartPanel.classList.toggle("carthidden");
}


function clearCart() {
    cart = []; 
    saveCart(); 
}


document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("clearcart").addEventListener("click", clearCart);
});

