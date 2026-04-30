// --- Indian Pricing Formatter ---
const formatINR = (price) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(price);
};

// --- Product Data (Premium Indian Context) ---
const products = [
    {
        id: 1,
        name: "Nike Air Max Custom White",
        category: "sneakers",
        price: 8999,
        originalPrice: 10999,
        image: "images/user_uploads/img1.jpg",
        badge: "New Arrival",
        description: "Classic silhouette with modern comfort. Features the iconic visible Air unit."
    },
    {
        id: 2,
        name: "Jordan 4 Retro Pine Green",
        category: "sneakers",
        price: 18999,
        originalPrice: null,
        image: "images/user_uploads/img3.jpg",
        badge: "Hype",
        description: "Highly sought after. Premium leather upper with distinct green accents."
    },
    {
        id: 3,
        name: "New Balance 530 White",
        category: "sneakers",
        price: 7299,
        originalPrice: 8500,
        image: "images/user_uploads/img4.jpg",
        badge: "Trending",
        description: "The ultimate dad shoe. Perfect blend of retro running style and daily comfort."
    },
    {
        id: 4,
        name: "Nike Comfort Slide Classic",
        category: "sliders",
        price: 2499,
        originalPrice: 3200,
        image: "images/user_uploads/img5.jpg",
        badge: "Bestseller",
        description: "Elevate your casual lounging with premium synthetic straps featuring the Nike logo."
    },
    {
        id: 5,
        name: "Nike Comfort Slide Black",
        category: "sliders",
        price: 2699,
        originalPrice: 3500,
        image: "images/user_uploads/img6.jpg",
        badge: null,
        description: "Sleek and versatile. The all-black Nike Comfort Slide delivers plush cushioning and an embossed textured strap."
    },
    {
        id: 6,
        name: "Adidas Adizero Pro",
        category: "sneakers",
        price: 11999,
        originalPrice: 14999,
        image: "images/user_uploads/img7.jpg",
        badge: "Pro",
        description: "Built for speed. Ultra-lightweight construction with responsive cushioning for your fastest runs."
    },
    {
        id: 7,
        name: "New Balance Elite Running",
        category: "sneakers",
        price: 9499,
        originalPrice: null,
        image: "images/user_uploads/img8.jpg",
        badge: "New",
        description: "Premium running shoe featuring Ortholite technology and breathable mesh for maximum comfort."
    },
    {
        id: 8,
        name: "Adidas Samba Classic",
        category: "sneakers",
        price: 8999,
        originalPrice: 10500,
        image: "images/user_uploads/img9.jpg",
        badge: "Trending",
        description: "Timeless football-inspired style. Premium leather upper with the iconic 3-stripes and gum sole."
    },
    {
        id: 9,
        name: "Nike Dunk Low Premium",
        category: "sneakers",
        price: 14500,
        originalPrice: null,
        image: "images/user_uploads/img10.jpg",
        badge: "Exclusive",
        description: "Unique floral and teal patterns elevate this classic silhouette. A true collector's piece."
    },
    {
        id: 10,
        name: "Nike Wave Slide Black",
        category: "sliders",
        price: 2899,
        originalPrice: 3400,
        image: "images/user_uploads/img11.jpg",
        badge: "New",
        description: "Modern wavy texture meets premium comfort in these stealthy black slides."
    },
    {
        id: 11,
        name: "Nike Air Max Black",
        category: "sneakers",
        price: 9499,
        originalPrice: 11500,
        image: "images/user_uploads/img12.jpg",
        badge: null,
        description: "Stealthy all-black colorway with contrasting white swoosh and signature visible air bubble."
    },
    {
        id: 12,
        name: "Nike Air Max White/Red",
        category: "sneakers",
        price: 9499,
        originalPrice: 11500,
        image: "images/user_uploads/img13.jpg",
        badge: "Trending",
        description: "Crisp white upper accented by bold red air bubbles and subtle text detailing."
    },
    {
        id: 13,
        name: "Puma Core Slides Collection",
        category: "sliders",
        price: 1899,
        originalPrice: 2499,
        image: "images/user_uploads/img14.jpg",
        badge: "Sale",
        description: "A wide variety of colorful Puma slides perfect for everyday use."
    },
    {
        id: 14,
        name: "Nike Comfort Slide Beige",
        category: "sliders",
        price: 2699,
        originalPrice: null,
        image: "images/user_uploads/img15.jpg",
        badge: null,
        description: "Earthy beige tones give a luxury feel to these incredibly comfortable daily slides."
    }
];

let cart = [];
let wishlist = [];

// --- DOM Elements ---
const productGrid = document.getElementById('product-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const header = document.getElementById('header');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

// Cart
const cartBtn = document.getElementById('cart-open-btn');
const cartCloseBtn = document.getElementById('cart-close-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartBadge = document.getElementById('cart-badge');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');

// Wishlist
const wishlistBtn = document.getElementById('wishlist-btn');
const wishlistCloseBtn = document.getElementById('wishlist-close-btn');
const wishlistSidebar = document.getElementById('wishlist-sidebar');
const wishlistOverlay = document.getElementById('wishlist-overlay');
const wishlistBadge = document.getElementById('wishlist-badge');
const wishlistItemsContainer = document.getElementById('wishlist-items');

// Modals
const searchBtn = document.getElementById('search-btn');
const searchClose = document.getElementById('search-close');
const searchModal = document.getElementById('search-modal');
const quickViewOverlay = document.getElementById('quick-view-overlay');
const qvClose = document.getElementById('qv-close');
const qvContent = document.getElementById('qv-content');

// Checkout
const openCheckoutBtn = document.getElementById('open-checkout-btn');
const checkoutOverlay = document.getElementById('checkout-overlay');
const checkoutClose = document.getElementById('checkout-close');
const checkoutSubtotal = document.getElementById('checkout-subtotal');
const checkoutTotal = document.getElementById('checkout-total');
const placeOrderBtn = document.getElementById('place-order-btn');

// Order Success
const orderSuccessOverlay = document.getElementById('order-success-overlay');
const continueShoppingBtn = document.getElementById('continue-shopping-btn');
const successOrderId = document.getElementById('success-order-id');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    loadWishlist();
    renderProducts('all');
    loadCart();
});

// --- UI Interactions ---

// Header scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('active'));
});

// Filtering
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProducts(btn.getAttribute('data-filter'));
    });
});

// Search
searchBtn.addEventListener('click', () => {
    searchModal.classList.add('active');
    setTimeout(() => document.getElementById('search-input').focus(), 100);
});
searchClose.addEventListener('click', () => searchModal.classList.remove('active'));

// Cart
cartBtn.addEventListener('click', () => {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
});
const closeCart = () => {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
};
cartCloseBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// Wishlist UI
wishlistBtn.addEventListener('click', () => {
    wishlistSidebar.classList.add('active');
    wishlistOverlay.classList.add('active');
});
const closeWishlist = () => {
    wishlistSidebar.classList.remove('active');
    wishlistOverlay.classList.remove('active');
};
wishlistCloseBtn.addEventListener('click', closeWishlist);
wishlistOverlay.addEventListener('click', closeWishlist);

// Quick View Close
qvClose.addEventListener('click', () => quickViewOverlay.classList.remove('active'));

// Checkout Modals
openCheckoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return alert("Your cart is empty!");
    closeCart();
    updateCheckoutTotals();
    checkoutOverlay.classList.add('active');
});
checkoutClose.addEventListener('click', () => checkoutOverlay.classList.remove('active'));

placeOrderBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const form = document.getElementById('checkout-form');
    if(!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    // Simulate order placement
    placeOrderBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing Securely...';
    setTimeout(() => {
        cart = [];
        saveCart();
        renderCart();
        checkoutOverlay.classList.remove('active');
        placeOrderBtn.innerHTML = 'Pay Now & Place Order';
        
        // Show Success Modal
        const orderNum = Math.floor(10000000 + Math.random() * 90000000);
        successOrderId.textContent = '#ORD-' + orderNum;
        orderSuccessOverlay.classList.add('active');
    }, 2000);
});

continueShoppingBtn.addEventListener('click', () => {
    orderSuccessOverlay.classList.remove('active');
});

// --- Core Functions ---

function renderProducts(filter) {
    if(!productGrid) return;
    productGrid.innerHTML = '';
    
    let filteredProducts = products;
    if (filter !== 'all') {
        filteredProducts = products.filter(p => p.category === filter);
    }

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        let badgesHTML = '';
        if (product.badge) {
            const isSale = product.badge.toLowerCase() === 'sale' ? 'sale' : '';
            badgesHTML = `<div class="product-badges"><span class="badge ${isSale}">${product.badge}</span></div>`;
        }

        let priceHTML = `<span class="price-current">${formatINR(product.price)}</span>`;
        if (product.originalPrice) {
            priceHTML += `<span class="price-original">${formatINR(product.originalPrice)}</span>`;
        }

        const imgHTML = `<img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy">`;

        const isInWishlist = wishlist.some(item => item.id === product.id);
        const heartIconClass = isInWishlist ? "fas fa-heart gold-text" : "far fa-heart";

        card.innerHTML = `
            ${badgesHTML}
            <div class="product-img-wrapper">
                ${imgHTML}
                <div class="product-actions">
                    <button class="action-btn" onclick="addToCart(${product.id})" title="Add to Cart"><i class="fas fa-shopping-bag"></i></button>
                    <button class="action-btn" onclick="openQuickView(${product.id})" title="Quick View"><i class="far fa-eye"></i></button>
                    <button class="action-btn" onclick="toggleWishlist(${product.id})" title="Wishlist"><i class="${heartIconClass}"></i></button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name" title="${product.name}">${product.name}</h3>
                <div class="product-price">
                    ${priceHTML}
                </div>
            </div>
        `;
        
        productGrid.appendChild(card);
    });
}

window.openQuickView = function(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const imgHTML = `<img src="${product.image}" alt="${product.name}" class="qv-image">`;

    qvContent.innerHTML = `
        ${imgHTML}
        <div class="qv-details">
            <h2 class="qv-title">${product.name}</h2>
            <div class="qv-price">${formatINR(product.price)}</div>
            <p class="qv-desc">${product.description}</p>
            
            <div class="qv-sizes">
                <h4>Select UK/India Size</h4>
                <div class="size-options">
                    <button class="size-btn">7</button>
                    <button class="size-btn">8</button>
                    <button class="size-btn active">9</button>
                    <button class="size-btn">10</button>
                    <button class="size-btn">11</button>
                </div>
            </div>
            
            <button class="btn btn-primary w-100" onclick="addToCart(${product.id}); document.getElementById('quick-view-overlay').classList.remove('active');">
                Add to Cart - ${formatINR(product.price)}
            </button>
        </div>
    `;
    
    const sizeBtns = qvContent.querySelectorAll('.size-btn');
    sizeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            sizeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    quickViewOverlay.classList.add('active');
}

// --- Cart Logic ---

window.addToCart = function(id) {
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    renderCart();
    
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
}

window.removeFromCart = function(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    renderCart();
}

window.updateQuantity = function(id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            saveCart();
            renderCart();
        }
    }
}

function renderCart() {
    if(!cartItemsContainer) return;
    cartItemsContainer.innerHTML = '';
    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Your cart is currently empty.</p>';
    } else {
        cart.forEach(item => {
            total += item.price * item.quantity;
            count += item.quantity;

            const imgHTML = `<img src="${item.image}" alt="${item.name}" class="cart-item-img">`;

            const cartItemEl = document.createElement('div');
            cartItemEl.className = 'cart-item';
            cartItemEl.innerHTML = `
                ${imgHTML}
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <div class="cart-item-price">${formatINR(item.price)}</div>
                    <div class="cart-controls">
                        <div class="cart-item-qty">
                            <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                </div>
            `;
            cartItemsContainer.appendChild(cartItemEl);
        });
    }

    if(cartTotalPrice) cartTotalPrice.textContent = formatINR(total);
    if(cartBadge) cartBadge.textContent = count;
}

function updateCheckoutTotals() {
    let total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if(checkoutSubtotal) checkoutSubtotal.textContent = formatINR(total);
    if(checkoutTotal) checkoutTotal.textContent = formatINR(total); // Assuming free shipping
}

function saveCart() {
    localStorage.setItem('one8cart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('one8cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        renderCart();
    }
}

// --- Wishlist Logic ---
window.toggleWishlist = function(id) {
    const index = wishlist.findIndex(item => item.id === id);
    if (index > -1) {
        wishlist.splice(index, 1);
    } else {
        const product = products.find(p => p.id === id);
        wishlist.push(product);
    }
    saveWishlist();
    renderWishlist();
    
    // Re-render products to update the heart icons
    const activeFilterBtn = document.querySelector('.filter-btn.active');
    const filter = activeFilterBtn ? activeFilterBtn.getAttribute('data-filter') : 'all';
    renderProducts(filter);
}

function renderWishlist() {
    if(!wishlistItemsContainer) return;
    wishlistItemsContainer.innerHTML = '';
    
    if (wishlist.length === 0) {
        wishlistItemsContainer.innerHTML = '<p class="empty-cart-msg">Your wishlist is currently empty.</p>';
        if(wishlistBadge) wishlistBadge.style.display = 'none';
    } else {
        if(wishlistBadge) {
            wishlistBadge.style.display = 'flex';
            wishlistBadge.textContent = wishlist.length;
        }
        wishlist.forEach(item => {
            const imgHTML = `<img src="${item.image}" alt="${item.name}" class="cart-item-img">`;
            const el = document.createElement('div');
            el.className = 'cart-item';
            el.innerHTML = `
                ${imgHTML}
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <div class="cart-item-price">${formatINR(item.price)}</div>
                    <div class="wishlist-item-actions">
                        <button class="btn btn-primary btn-small" onclick="addToCart(${item.id}); toggleWishlist(${item.id});">Move to Cart</button>
                        <button class="cart-item-remove" onclick="toggleWishlist(${item.id})">Remove</button>
                    </div>
                </div>
            `;
            wishlistItemsContainer.appendChild(el);
        });
    }
}

function saveWishlist() {
    localStorage.setItem('one8wishlist', JSON.stringify(wishlist));
}

function loadWishlist() {
    const saved = localStorage.getItem('one8wishlist');
    if (saved) {
        wishlist = JSON.parse(saved);
    }
    renderWishlist();
}
