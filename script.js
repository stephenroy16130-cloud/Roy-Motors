// Car Database 
const cars = [
    // Rolls Royce
    { id: 1, name: "Rolls Royce Phantom", price: 58000000, category: "rollsroyce", image: "images/phantom.jpeg", description: "The ultimate luxury sedan" },
    { id: 2, name: "Rolls Royce Ghost", price: 42000000, category: "rollsroyce", image: "images/ghost.jpeg", description: "Effortless elegance" },
    { id: 3, name: "Rolls Royce Cullinan", price: 49000000, category: "rollsroyce", image: "images/cullinan.jpeg", description: "Luxury SUV" },
    { id: 4, name: "Rolls Royce Wraith", price: 45000000, category: "rollsroyce", image: "images/wraith.jpeg", description: "Grand Tourer" },
    { id: 5, name: "Rolls Royce Dawn", price: 48000000, category: "rollsroyce", image: "images/dawn.jpeg", description: "Open-top luxury" },
    { id: 6, name: "Rolls Royce Silver Shadow", price: 23000000, category: "rollsroyce", image: "images/silver-shadow.jpeg", description: "Classic elegance" },
    
    // Subaru
    { id: 7, name: "Subaru WRX STI", price: 5800000, category: "subaru", image: "images/wrx.jpeg", description: "Performance sedan" },
    { id: 8, name: "Subaru Outback", price: 4900000, category: "subaru", image: "images/outback.jpeg", description: "Adventure wagon" },
    { id: 9, name: "Subaru Forester", price: 4500000, category: "subaru", image: "images/forester.jpeg", description: "Compact SUV" },
    { id: 10, name: "Subaru Crosstrek", price: 4100000, category: "subaru", image: "images/crosstrex.jpeg", description: "Crossover" },
    { id: 11, name: "Subaru Legacy", price: 4400000, category: "subaru", image: "", description: "Midsize sedan" },
    { id: 12, name: "Subaru BRZ", price: 4000000, category: "subaru", image: "", description: "Sports coupe" },
    
    // Range Rover
    { id: 13, name: "Range Rover Velar", price: 11000000, category: "rangerover", image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop", description: "Modern luxury SUV" },
    { id: 14, name: "Range Rover Sport", price: 12300000, category: "rangerover", image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop", description: "Performance SUV" },
    { id: 15, name: "Range Rover Evoque", price: 8400000, category: "rangerover", image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop", description: "Compact luxury" },
    { id: 16, name: "Range Rover Autobiography", price: 19500000, category: "rangerover", image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop", description: "Flagship luxury" },
    { id: 17, name: "Range Rover Westminster", price: 15600000, category: "rangerover", image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop", description: "Executive SUV" },
    { id: 18, name: "Range Rover Defender", price: 9100000, category: "rangerover", image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop", description: "Off-road legend" },
    
    // Mercedes
    { id: 19, name: "Mercedes S-Class", price: 15600000, category: "mercedes", image: "https://images.unsplash.com/photo-1622470953794-aa9a70b6c3c6?w=400&h=300&fit=crop", description: "The benchmark luxury sedan" },
    { id: 20, name: "Mercedes E-Class", price: 9750000, category: "mercedes", image: "https://images.unsplash.com/photo-1622470953794-aa9a70b6c3c6?w=400&h=300&fit=crop", description: "Executive sedan" },
    { id: 21, name: "Mercedes G-Wagon", price: 23400000, category: "mercedes", image: "https://images.unsplash.com/photo-1622470953794-aa9a70b6c3c6?w=400&h=300&fit=crop", description: "Iconic off-roader" },
    { id: 22, name: "Mercedes C-Class", price: 7150000, category: "mercedes", image: "https://images.unsplash.com/photo-1622470953794-aa9a70b6c3c6?w=400&h=300&fit=crop", description: "Entry luxury" },
    { id: 23, name: "Mercedes AMG GT", price: 18200000, category: "mercedes", image: "https://images.unsplash.com/photo-1622470953794-aa9a70b6c3c6?w=400&h=300&fit=crop", description: "Performance coupe" },
    { id: 24, name: "Mercedes GLE", price: 11050000, category: "mercedes", image: "https://images.unsplash.com/photo-1622470953794-aa9a70b6c3c6?w=400&h=300&fit=crop", description: "Luxury SUV" }
];

let cart = [];
let currentCategory = "all";
let searchTerm = "";
let priceFilter = "all";

// Helper function to format price in KES
function formatPrice(price) {
    return `KES ${price.toLocaleString()}`;
}

// DOM Elements
const productsGrid = document.getElementById("productsGrid");
const cartSidebar = document.getElementById("cartSidebar");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const overlay = document.getElementById("overlay");
const checkoutModal = document.getElementById("checkoutModal");
const searchInput = document.getElementById("searchInput");
const priceFilterSelect = document.getElementById("priceFilter");
const categoryBtns = document.querySelectorAll(".category-btn");
const navbarLinks = {
    rollsroyce: document.getElementById("showRollsRoyce"),
    subaru: document.getElementById("showSubaru"),
    rangerover: document.getElementById("showRangeRover"),
    mercedes: document.getElementById("showMercedes"),
    cart: document.getElementById("showCartBtn")
};

// Filter cars
function filterCars() {
    return cars.filter(car => {
        const matchesCategory = currentCategory === "all" || car.category === currentCategory;
        const matchesSearch = car.name.toLowerCase().includes(searchTerm.toLowerCase());
        
        let matchesPrice = true;
        // Price ranges in KES
        if (priceFilter === "low") matchesPrice = car.price <= 5000000;      // Under 5 Million KES
        else if (priceFilter === "medium") matchesPrice = car.price > 5000000 && car.price <= 15000000;  // 5M - 15M KES
        else if (priceFilter === "high") matchesPrice = car.price > 15000000;  // Above 15M KES
        
        return matchesCategory && matchesSearch && matchesPrice;
    });
}

// Render products
function renderProducts() {
    const filteredCars = filterCars();
    
    if (filteredCars.length === 0) {
        productsGrid.innerHTML = '<div class="no-results">🚗 No cars found. Try adjusting your filters.</div>';
        return;
    }
    
    productsGrid.innerHTML = filteredCars.map(car => `
        <div class="product-card" data-id="${car.id}">
            <img src="${car.image}" alt="${car.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${car.name}</h3>
                <div class="product-price">${formatPrice(car.price)}</div>
                <div class="product-category">${car.category.toUpperCase()}</div>
                <button class="add-to-cart" data-id="${car.id}">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join("");
    
    // Attach add to cart events
    document.querySelectorAll(".add-to-cart").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            addToCart(id);
        });
    });
}

// Add to cart
function addToCart(carId) {
    const car = cars.find(c => c.id === carId);
    const existingItem = cart.find(item => item.id === carId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...car, quantity: 1 });
    }
    
    updateCart();
    showNotification(`${car.name} added to cart!`, "success");
}

// Update cart display
function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartCount.textContent = totalItems;
    cartTotal.textContent = formatPrice(totalPrice);
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div style="text-align: center; padding: 2rem;">Your cart is empty</div>';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${formatPrice(item.price)}</div>
                <div>Qty: ${item.quantity}</div>
            </div>
            <button class="cart-item-remove" data-id="${item.id}">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join("");
    
    document.querySelectorAll(".cart-item-remove").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = parseInt(btn.dataset.id);
            cart = cart.filter(item => item.id !== id);
            updateCart();
        });
    });
}

// Show notification
function showNotification(message, type) {
    const notification = document.createElement("div");
    notification.className = `notification ${type}`;
    notification.innerHTML = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${type === "success" ? "#4caf50" : "#f44336"};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 50px;
        z-index: 1002;
        animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}

// Open cart
function openCart() {
    cartSidebar.classList.add("open");
    overlay.classList.add("active");
}

// Close cart
function closeCart() {
    cartSidebar.classList.remove("open");
    overlay.classList.remove("active");
}

// Open checkout modal
function openCheckout() {
    if (cart.length === 0) {
        showNotification("Your cart is empty!", "take a vehicle home");
        return;
    }
    closeCart();
    
    const orderSummary = document.getElementById("orderSummary");
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    orderSummary.innerHTML = `
        <strong>Order Summary:</strong><br>
        ${cart.map(item => `${item.name} x${item.quantity} - ${formatPrice(item.price * item.quantity)}`).join("<br>")}
        <hr>
        <strong>Total: ${formatPrice(total)}</strong>
    `;
    checkoutModal.classList.add("active");
    overlay.classList.add("active");
}

// Close modal
function closeModal() {
    checkoutModal.classList.remove("active");
    overlay.classList.remove("active");
}

// Submit order
function submitOrder(e) {
    e.preventDefault();
    
    const fullName = document.getElementById("fullName").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const address = document.getElementById("address").value;
    const city = document.getElementById("city").value;
    const paymentMethod = document.getElementById("paymentMethod").value;
    
    if (!fullName || !email || !phone || !address || !city) {
        showNotification("Please fill all required fields", "error");
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Here you would typically send this to a server
    console.log("Order placed:", { 
        fullName, 
        email, 
        phone, 
        address, 
        city, 
        paymentMethod,
        cart, 
        total 
    });
    
    showNotification(`Order placed successfully! Thank you ${fullName}!`, "success");
    
    // Reset cart and close modal
    cart = [];
    updateCart();
    closeModal();
    
    // Reset form
    document.getElementById("orderForm").reset();
}

// Event Listeners
searchInput.addEventListener("input", (e) => {
    searchTerm = e.target.value;
    renderProducts();
});

priceFilterSelect.addEventListener("change", (e) => {
    priceFilter = e.target.value;
    renderProducts();
});

categoryBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        categoryBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentCategory = btn.dataset.category;
        renderProducts();
    });
});

// Navbar category buttons
if (navbarLinks.rollsroyce) {
    navbarLinks.rollsroyce.addEventListener("click", (e) => {
        e.preventDefault();
        currentCategory = "rollsroyce";
        categoryBtns.forEach(btn => {
            if (btn.dataset.category === "rollsroyce") btn.classList.add("active");
            else btn.classList.remove("active");
        });
        renderProducts();
    });
}

if (navbarLinks.subaru) {
    navbarLinks.subaru.addEventListener("click", (e) => {
        e.preventDefault();
        currentCategory = "subaru";
        categoryBtns.forEach(btn => {
            if (btn.dataset.category === "subaru") btn.classList.add("active");
            else btn.classList.remove("active");
        });
        renderProducts();
    });
}

if (navbarLinks.rangerover) {
    navbarLinks.rangerover.addEventListener("click", (e) => {
        e.preventDefault();
        currentCategory = "rangerover";
        categoryBtns.forEach(btn => {
            if (btn.dataset.category === "rangerover") btn.classList.add("active");
            else btn.classList.remove("active");
        });
        renderProducts();
    });
}

if (navbarLinks.mercedes) {
    navbarLinks.mercedes.addEventListener("click", (e) => {
        e.preventDefault();
        currentCategory = "mercedes";
        categoryBtns.forEach(btn => {
            if (btn.dataset.category === "mercedes") btn.classList.add("active");
            else btn.classList.remove("active");
        });
        renderProducts();
    });
}

if (navbarLinks.cart) {
    navbarLinks.cart.addEventListener("click", (e) => {
        e.preventDefault();
        openCart();
    });
}

// Cart and modal controls
const closeCartBtn = document.getElementById("closeCart");
if (closeCartBtn) closeCartBtn.addEventListener("click", closeCart);

const checkoutBtn = document.getElementById("checkoutBtn");
if (checkoutBtn) checkoutBtn.addEventListener("click", openCheckout);

const modalClose = document.querySelector(".modal-close");
if (modalClose) modalClose.addEventListener("click", closeModal);

if (overlay) {
    overlay.addEventListener("click", () => {
        closeCart();
        closeModal();
    });
}

const orderForm = document.getElementById("orderForm");
if (orderForm) orderForm.addEventListener("submit", submitOrder);

// Initial render
renderProducts();
updateCart();

// Add animation style
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    .no-results {
        text-align: center;
        padding: 3rem;
        font-size: 1.2rem;
        color: #8f7b6d;
        grid-column: 1 / -1;
    }
    .notification {
        animation: slideIn 0.3s ease;
    }
`;
document.head.appendChild(style);