// Product Data
const products = [
    {
        id: 1,
        name: "Sony WH-1000XM4",
        description: "Premium noise-cancelling wireless headphones",
        price: 24999,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop"
    },
    {
        id: 2,
        name: "AirPods Pro",
        description: "Active noise cancellation with spatial audio",
        price: 17999,
        image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500&h=500&fit=crop"
    },
    {
        id: 3,
        name: "Bose QuietComfort 45",
        description: "Comfortable noise-cancelling headphones",
        price: 22999,
        image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop"
    },
    {
        id: 4,
        name: "Sennheiser Momentum 3",
        description: "Premium sound quality with smart features",
        price: 27999,
        image: "https://images.unsplash.com/photo-1545127398-14699f92334b?w=500&h=500&fit=crop"
    },
    {
        id: 5,
        name: "JBL Free X",
        description: "True wireless earbuds with long battery",
        price: 6999,
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&h=500&fit=crop"
    },
    {
        id: 6,
        name: "Beats Studio Buds",
        description: "True wireless noise cancelling earbuds",
        price: 10499,
        image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop"
    },
    {
        id: 7,
        name: "Samsung Galaxy Buds Pro",
        description: "Intelligent active noise cancellation",
        price: 13999,
        image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=500&h=500&fit=crop"
    },
    {
        id: 8,
        name: "Jabra Elite 85t",
        description: "Advanced noise cancellation technology",
        price: 15999,
        image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500&h=500&fit=crop"
    },
    /* ============================================
       TASK 1: NEW PRODUCT ADDED
       ============================================
       Added new product: Sony WF-1000XM5
       - Product ID: 9
       - Price: ₹22,999
       - This product is automatically included in:
         * Products page display
         * Cart total calculation
         * Wishlist functionality
       ============================================ */
    {
        id: 9,
        name: "Sony WF-1000XM5",
        description: "Premium true wireless earbuds with industry-leading noise cancellation",
        price: 22999,
        image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=500&h=500&fit=crop"
    }
];

// Initialize Storage
function initStorage() {
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([]));
    }
    if (!localStorage.getItem('cart')) {
        localStorage.setItem('cart', JSON.stringify([]));
    }
    if (!localStorage.getItem('wishlist')) {
        localStorage.setItem('wishlist', JSON.stringify([]));
    }
    if (!localStorage.getItem('currentUser')) {
        localStorage.setItem('currentUser', JSON.stringify(null));
    }
    if (!localStorage.getItem('feedback')) {
        localStorage.setItem('feedback', JSON.stringify([]));
    }
}

// User Management
function getUsers() {
    return JSON.parse(localStorage.getItem('users')) || [];
}

function saveUser(user) {
    const users = getUsers();
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser'));
}

function setCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
}

function logout() {
    localStorage.setItem('currentUser', JSON.stringify(null));
    updateUserUI();
    if (window.location.pathname.includes('cart.html') || window.location.pathname.includes('wishlist.html')) {
        window.location.href = 'index.html';
    }
}

// Cart Management
function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function addToCart(productId, quantity = 1) {
    const cart = getCart();
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    return true;
}

function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    if (window.location.pathname.includes('cart.html')) {
        displayCart();
    }
}

function updateCartQuantity(productId, quantity) {
    if (quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    let cart = getCart();
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = quantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        if (window.location.pathname.includes('cart.html')) {
            displayCart();
        }
    }
}

function getCartTotal() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Wishlist Management
function getWishlist() {
    return JSON.parse(localStorage.getItem('wishlist')) || [];
}

function addToWishlist(productId) {
    const wishlist = getWishlist();
    const product = products.find(p => p.id === productId);
    
    if (!product) return false;
    
    if (wishlist.find(item => item.id === productId)) {
        return false; // Already in wishlist
    }
    
    wishlist.push({
        id: product.id,
        name: product.name,
        description: product.description,
        price: product.price,
        image: product.image
    });
    
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
    return true;
}

function removeFromWishlist(productId) {
    let wishlist = getWishlist();
    wishlist = wishlist.filter(item => item.id !== productId);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
    if (window.location.pathname.includes('wishlist.html')) {
        displayWishlist();
    }
}

function isInWishlist(productId) {
    const wishlist = getWishlist();
    return wishlist.some(item => item.id === productId);
}

// Update UI Counts
function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
        el.textContent = count;
    });
}

function updateWishlistCount() {
    const wishlist = getWishlist();
    const count = wishlist.length;
    document.querySelectorAll('.wishlist-count').forEach(el => {
        el.textContent = count;
    });
}

function updateUserUI() {
    const currentUser = getCurrentUser();
    const userNameElements = document.querySelectorAll('#user-name');
    const logoutButtons = document.querySelectorAll('#logout-btn');
    const loginLinks = document.querySelectorAll('#login-link');
    
    if (currentUser) {
        userNameElements.forEach(el => {
            el.textContent = `Hello, ${currentUser.name}`;
            el.style.display = 'inline';
        });
        logoutButtons.forEach(btn => {
            btn.style.display = 'inline-block';
        });
        loginLinks.forEach(link => {
            link.style.display = 'none';
        });
    } else {
        userNameElements.forEach(el => {
            el.style.display = 'none';
        });
        logoutButtons.forEach(btn => {
            btn.style.display = 'none';
        });
        loginLinks.forEach(link => {
            link.style.display = 'inline-block';
        });
    }
}

// Display Products
function displayProducts() {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = products.map(product => {
        const inWishlist = isInWishlist(product.id);
        return `
            <div class="product-card">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/500x500/667eea/ffffff?text=${encodeURIComponent(product.name)}'">
                    <div class="product-actions">
                        <button class="action-btn wishlist-btn ${inWishlist ? 'active' : ''}" 
                                onclick="toggleWishlist(${product.id})" 
                                title="Add to Wishlist">
                            <i class="fas fa-heart"></i>
                        </button>
                    </div>
                </div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-footer">
                        <span class="product-price">₹${product.price.toLocaleString('en-IN')}</span>
                        <button class="add-to-cart-btn" onclick="handleAddToCart(${product.id})">
                            <i class="fas fa-shopping-cart"></i> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Display Cart
function displayCart() {
    const cartItems = document.getElementById('cart-items');
    const emptyCart = document.getElementById('empty-cart');
    const cartContent = document.getElementById('cart-content');
    const cart = getCart();
    
    if (!cartItems) return;
    
    if (cart.length === 0) {
        if (emptyCart) emptyCart.style.display = 'block';
        if (cartContent) cartContent.style.display = 'none';
        return;
    }
    
    if (emptyCart) emptyCart.style.display = 'none';
    if (cartContent) cartContent.style.display = 'grid';
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/500x500/667eea/ffffff?text=${encodeURIComponent(item.name)}'">
            </div>
            <div class="cart-item-info">
                <h3 class="cart-item-name">${item.name}</h3>
                <p class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</p>
                <div class="cart-item-controls">
                    <div class="quantity-control">
                        <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    updateCartSummary();
}

/* ============================================
   TASK 6: UPDATED COST CALCULATION WITH DISCOUNT LOGIC
   ============================================
   CHANGES MADE:
   - Added discount calculation logic
   - Applies 10% discount when subtotal > ₹1000
   - Dynamically shows/hides discount row in cart summary
   - Updated total calculation to include discount deduction
   
   HOW IT WORKS:
   1. Calculates subtotal from cart items
   2. Checks if subtotal exceeds ₹1000
   3. If yes, applies 10% discount
   4. Calculates final total: subtotal + shipping - discount
   5. Updates UI to display discount amount and final total
   ============================================ */
function updateCartSummary() {
    const subtotal = getCartTotal();
    const shipping = subtotal > 0 ? 100 : 0;
    
    // TASK 6: Apply 10% discount if total is more than 1000
    // NEW CODE: Discount calculation logic
    let discount = 0;
    let discountAmount = 0;
    if (subtotal > 1000) {
        discount = 10;
        discountAmount = (subtotal * discount) / 100;
    }
    
    // NEW CODE: Updated total calculation to subtract discount
    const total = subtotal + shipping - discountAmount;
    
    const subtotalEl = document.getElementById('subtotal');
    const shippingEl = document.getElementById('shipping');
    // NEW CODE: Added discount elements
    const discountEl = document.getElementById('discount');
    const discountRow = document.getElementById('discount-row');
    const totalEl = document.getElementById('total');
    
    if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    if (shippingEl) shippingEl.textContent = `₹${shipping.toLocaleString('en-IN')}`;
    
    // NEW CODE: Show/hide discount row based on discount eligibility
    if (discountRow) {
        if (discount > 0) {
            discountRow.style.display = 'flex';
            if (discountEl) discountEl.textContent = `-₹${discountAmount.toLocaleString('en-IN')} (${discount}% off)`;
        } else {
            discountRow.style.display = 'none';
        }
    }
    
    if (totalEl) totalEl.textContent = `₹${total.toLocaleString('en-IN')}`;
}

// Display Wishlist
function displayWishlist() {
    const wishlistItems = document.getElementById('wishlist-items');
    const emptyWishlist = document.getElementById('empty-wishlist');
    const wishlistContent = document.getElementById('wishlist-content');
    const wishlist = getWishlist();
    
    if (!wishlistItems) return;
    
    if (wishlist.length === 0) {
        if (emptyWishlist) emptyWishlist.style.display = 'block';
        if (wishlistContent) wishlistContent.style.display = 'none';
        return;
    }
    
    if (emptyWishlist) emptyWishlist.style.display = 'none';
    if (wishlistContent) wishlistContent.style.display = 'block';
    
    wishlistItems.innerHTML = wishlist.map(item => `
        <div class="product-card wishlist-item">
            <div class="product-image">
                <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/500x500/667eea/ffffff?text=${encodeURIComponent(item.name)}'">
                <div class="product-actions">
                    <button class="action-btn wishlist-btn active" 
                            onclick="removeFromWishlist(${item.id})" 
                            title="Remove from Wishlist">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-name">${item.name}</h3>
                <p class="product-description">${item.description}</p>
                <div class="product-footer">
                    <span class="product-price">₹${item.price.toLocaleString('en-IN')}</span>
                    <button class="add-to-cart-btn" onclick="handleAddToCart(${item.id})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Event Handlers
function handleAddToCart(productId) {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        alert('Please login to add items to cart');
        window.location.href = 'login.html';
        return;
    }
    
    if (addToCart(productId)) {
        // Visual feedback
        const btn = event.target.closest('.add-to-cart-btn');
        if (btn) {
            btn.classList.add('added');
            btn.innerHTML = '<i class="fas fa-check"></i> Added!';
            setTimeout(() => {
                btn.classList.remove('added');
                btn.innerHTML = '<i class="fas fa-shopping-cart"></i> Add to Cart';
            }, 2000);
        }
    }
}

function toggleWishlist(productId) {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        alert('Please login to add items to wishlist');
        window.location.href = 'login.html';
        return;
    }
    
    if (isInWishlist(productId)) {
        removeFromWishlist(productId);
        if (!window.location.pathname.includes('wishlist.html')) {
            displayProducts();
        }
    } else {
        if (addToWishlist(productId)) {
            if (!window.location.pathname.includes('wishlist.html')) {
                displayProducts();
            }
        }
    }
}

// Authentication Handlers
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const errorDiv = document.getElementById('login-error');
    
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        setCurrentUser(user);
        updateUserUI();
        errorDiv.classList.remove('show');
        window.location.href = 'index.html';
    } else {
        errorDiv.textContent = 'Invalid email or password';
        errorDiv.classList.add('show');
    }
}

function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;
    const errorDiv = document.getElementById('signup-error');
    const successDiv = document.getElementById('signup-success');
    
    // Validation
    if (password !== confirmPassword) {
        errorDiv.textContent = 'Passwords do not match';
        errorDiv.classList.add('show');
        successDiv.classList.remove('show');
        return;
    }
    
    if (password.length < 6) {
        errorDiv.textContent = 'Password must be at least 6 characters';
        errorDiv.classList.add('show');
        successDiv.classList.remove('show');
        return;
    }
    
    const users = getUsers();
    if (users.find(u => u.email === email)) {
        errorDiv.textContent = 'Email already registered';
        errorDiv.classList.add('show');
        successDiv.classList.remove('show');
        return;
    }
    
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password
    };
    
    saveUser(newUser);
    setCurrentUser(newUser);
    updateUserUI();
    
    errorDiv.classList.remove('show');
    successDiv.textContent = 'Account created successfully! Redirecting...';
    successDiv.classList.add('show');
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

function handleCheckout() {
    const cart = getCart();
    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }
    
    alert('Thank you for your purchase! This is a demo site, so no actual order was placed.');
    localStorage.setItem('cart', JSON.stringify([]));
    updateCartCount();
    displayCart();
}

// Feedback Management
function getFeedback() {
    return JSON.parse(localStorage.getItem('feedback')) || [];
}

function saveFeedback(feedback) {
    const feedbacks = getFeedback();
    feedbacks.push(feedback);
    localStorage.setItem('feedback', JSON.stringify(feedbacks));
}

function downloadFeedbackAsText(feedback) {
    // Format the feedback data as a readable text file
    const date = new Date(feedback.date);
    const formattedDate = date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    const stars = '★'.repeat(feedback.rating) + '☆'.repeat(5 - feedback.rating);
    
    // TASK 3: NEW CODE - Include mobile number if available
    const mobileInfo = feedback.userMobile ? `Mobile: ${feedback.userMobile}` : '';
    
    const textContent = `EarphoneHub - Customer Feedback
========================================

Feedback ID: ${feedback.id}
Date: ${formattedDate}

Customer Information:
---------------------
Name: ${feedback.userName}
Email: ${feedback.userEmail}
${mobileInfo}

Feedback Details:
-----------------
Rating: ${feedback.rating}/5 ${stars}
Subject: ${feedback.subject}

Message:
${feedback.message}

========================================
Thank you for your feedback!
EarphoneHub Team
`;

    // Create a Blob with the text content
    const blob = new Blob([textContent], { type: 'text/plain' });
    
    // Create a download link
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    // Generate filename with timestamp
    const timestamp = date.toISOString().replace(/[:.]/g, '-').slice(0, -5);
    link.download = `feedback_${feedback.id}_${timestamp}.txt`;
    
    // Trigger download
    document.body.appendChild(link);
    link.click();
    
    // Clean up
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

function downloadAllFeedbacksAsText() {
    const feedbacks = getFeedback();
    
    if (feedbacks.length === 0) {
        alert('No feedback found to download.');
        return;
    }
    
    // Sort feedbacks by date (newest first)
    const sortedFeedbacks = [...feedbacks].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    let textContent = `EarphoneHub - All Customer Feedback
========================================
Total Feedbacks: ${feedbacks.length}
Generated: ${new Date().toLocaleString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
})}

========================================

`;

    sortedFeedbacks.forEach((feedback, index) => {
        const date = new Date(feedback.date);
        const formattedDate = date.toLocaleString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        const stars = '★'.repeat(feedback.rating) + '☆'.repeat(5 - feedback.rating);
        
        // TASK 3: NEW CODE - Include mobile number if available
        const mobileInfo = feedback.userMobile ? `Mobile: ${feedback.userMobile}` : '';
        
        textContent += `Feedback #${index + 1}
----------------------------------------
Feedback ID: ${feedback.id}
Date: ${formattedDate}

Customer Information:
Name: ${feedback.userName}
Email: ${feedback.userEmail}
${mobileInfo}

Feedback Details:
Rating: ${feedback.rating}/5 ${stars}
Subject: ${feedback.subject}

Message:
${feedback.message}

----------------------------------------

`;
    });
    
    textContent += `========================================
End of Feedback Report
EarphoneHub Team
`;

    // Create a Blob with the text content
    const blob = new Blob([textContent], { type: 'text/plain' });
    
    // Create a download link
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    // Generate filename with current date
    const now = new Date();
    const timestamp = now.toISOString().replace(/[:.]/g, '-').slice(0, -5);
    link.download = `all_feedbacks_${timestamp}.txt`;
    
    // Trigger download
    document.body.appendChild(link);
    link.click();
    
    // Clean up
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

/* ============================================
   TASK 3: EMAIL VALIDATION FUNCTION
   ============================================
   NEW FUNCTION ADDED:
   - Validates email format using regex pattern
   - Returns true if email is valid, false otherwise
   - Used in feedback form validation
   ============================================ */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/* ============================================
   TASK 3: MOBILE NUMBER VALIDATION FUNCTION
   ============================================
   NEW FUNCTION ADDED:
   - Validates mobile number format
   - Supports Indian mobile numbers (10 digits starting with 6-9)
   - Supports international formats (10-15 digits)
   - Handles country code +91 for Indian numbers
   - Removes spaces and special characters before validation
   ============================================ */
function validateMobile(mobile) {
    // Remove spaces and special characters for validation
    const cleanedMobile = mobile.replace(/[\s\-\(\)]/g, '');
    // Indian mobile: 10 digits starting with 6-9, or with country code +91
    // International: 10-15 digits
    const mobileRegex = /^(\+91)?[6-9]\d{9}$|^\d{10,15}$/;
    return mobileRegex.test(cleanedMobile);
}

function handleFeedback(event) {
    event.preventDefault();
    const currentUser = getCurrentUser();
    
    if (!currentUser) {
        alert('Please login to submit feedback');
        window.location.href = 'login.html';
        return;
    }
    
    // Get form values
    const rating = document.querySelector('input[name="rating"]:checked');
    const subject = document.getElementById('feedback-subject').value;
    const message = document.getElementById('feedback-message').value;
    const email = document.getElementById('feedback-email').value;
    // TASK 3: NEW CODE - Added mobile number field retrieval
    const mobile = document.getElementById('feedback-mobile').value;
    const successDiv = document.getElementById('feedback-success');
    const errorDiv = document.getElementById('feedback-error');
    
    // Validation: Rating
    if (!rating) {
        errorDiv.textContent = 'Please select a rating';
        errorDiv.classList.add('show');
        successDiv.classList.remove('show');
        return;
    }
    
    /* ============================================
       TASK 3: EMAIL VALIDATION
       ============================================
       NEW CODE: Added email validation check
       - Uses validateEmail() function
       - Shows error if email format is invalid
       ============================================ */
    if (!validateEmail(email)) {
        errorDiv.textContent = 'Please enter a valid email address';
        errorDiv.classList.add('show');
        successDiv.classList.remove('show');
        return;
    }
    
    /* ============================================
       TASK 3: MOBILE NUMBER VALIDATION
       ============================================
       NEW CODE: Added mobile number validation check
       - Uses validateMobile() function
       - Shows error if mobile format is invalid
       - Validates Indian and international formats
       ============================================ */
    if (!mobile || !validateMobile(mobile)) {
        errorDiv.textContent = 'Please enter a valid mobile number (10 digits, starting with 6-9)';
        errorDiv.classList.add('show');
        successDiv.classList.remove('show');
        return;
    }
    
    // Create feedback object
    const feedback = {
        id: Date.now(),
        userId: currentUser.id,
        userName: currentUser.name,
        userEmail: email,
        // TASK 3: NEW CODE - Added mobile number to feedback object
        userMobile: mobile,
        rating: parseInt(rating.value),
        subject: subject,
        message: message,
        date: new Date().toISOString()
    };
    
    // Save feedback to localStorage
    saveFeedback(feedback);
    
    /* ============================================
       TASK 7: BACKEND FILE SAVE FUNCTIONALITY
       ============================================
       NEW CODE: Added backend save functionality
       - Saves feedback as JSON file
       - Simulates backend API call
       - Downloads file automatically
       - In production, would send to server API
       ============================================ */
    saveFeedbackToBackend(feedback);
    
    // Download feedback as text file (Notepad format)
    downloadFeedbackAsText(feedback);
    
    errorDiv.classList.remove('show');
    successDiv.textContent = 'Thank you for your feedback! Your feedback has been saved successfully.';
    successDiv.classList.add('show');
    
    // Reset form
    document.getElementById('feedback-form').reset();
    
    // Re-fill user information after reset
    const nameInput = document.getElementById('feedback-name');
    const emailInput = document.getElementById('feedback-email');
    if (nameInput) nameInput.value = currentUser.name;
    if (emailInput) emailInput.value = currentUser.email;
    
    // Clear success message after 5 seconds
    setTimeout(() => {
        successDiv.classList.remove('show');
    }, 5000);
}

/* ============================================
   TASK 7: FUNCTION TO SAVE FEEDBACK TO BACKEND FILE
   ============================================
   NEW FUNCTION ADDED:
   - Simulates backend save by creating downloadable JSON file
   - Formats feedback data for backend storage
   - Creates JSON file with structured data
   - Automatically downloads file
   - In production, would make API call to server
   
   FILE FORMAT:
   - JSON format for easy parsing
   - Includes user info, feedback details, timestamps
   - Filename: backend_feedback_[id]_[timestamp].json
   ============================================ */
function saveFeedbackToBackend(feedback) {
    // Format feedback data for backend storage
    const date = new Date(feedback.date);
    const formattedDate = date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    const stars = '★'.repeat(feedback.rating) + '☆'.repeat(5 - feedback.rating);
    
    // Create backend file content (JSON format for easy parsing)
    const backendData = {
        feedbackId: feedback.id,
        timestamp: feedback.date,
        formattedDate: formattedDate,
        user: {
            name: feedback.userName,
            email: feedback.userEmail,
            mobile: feedback.userMobile
        },
        feedback: {
            rating: feedback.rating,
            ratingStars: stars,
            subject: feedback.subject,
            message: feedback.message
        }
    };
    
    // Convert to JSON string
    const jsonContent = JSON.stringify(backendData, null, 2);
    
    // Create a Blob with the JSON content
    const blob = new Blob([jsonContent], { type: 'application/json' });
    
    // Create a download link for backend file
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    // Generate filename with timestamp
    const timestamp = date.toISOString().replace(/[:.]/g, '-').slice(0, -5);
    link.download = `backend_feedback_${feedback.id}_${timestamp}.json`;
    
    // Trigger download (simulating backend save)
    document.body.appendChild(link);
    link.click();
    
    // Clean up
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    // COMMENT: In a real application, you would also send this to a server:
    // fetch('/api/feedback', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: jsonContent
    // });
}

/* ============================================
   TASK 4: FUNCTION TO CLEAR FEEDBACK FORM AND SHOW THANK-YOU MESSAGE
   ============================================
   NEW FUNCTION ADDED:
   - Clears all form fields
   - Re-fills readonly fields (name, email) with user data
   - Hides error messages
   - Displays thank-you message
   - Auto-hides message after 5 seconds
   
   TRIGGERED BY:
   - "Clear Form" button click on feedback page
   ============================================ */
function clearFeedbackForm() {
    const form = document.getElementById('feedback-form');
    const currentUser = getCurrentUser();
    const successDiv = document.getElementById('feedback-success');
    const errorDiv = document.getElementById('feedback-error');
    
    if (!form) return;
    
    // Clear all form fields
    form.reset();
    
    // Re-fill user information (name and email are readonly)
    const nameInput = document.getElementById('feedback-name');
    const emailInput = document.getElementById('feedback-email');
    if (currentUser) {
        if (nameInput) nameInput.value = currentUser.name;
        if (emailInput) emailInput.value = currentUser.email;
    }
    
    // Hide any error messages
    errorDiv.classList.remove('show');
    
    // Show thank-you message
    successDiv.textContent = 'Thank you for visiting! The form has been cleared.';
    successDiv.classList.add('show');
    
    // Clear thank-you message after 5 seconds
    setTimeout(() => {
        successDiv.classList.remove('show');
    }, 5000);
}

/* ============================================
   TASK 5: FUNCTION TO TOGGLE SPECIAL OFFERS SECTION VISIBILITY
   ============================================
   NEW FUNCTION ADDED:
   - Shows/hides the Christmas/New Year Special Offers section
   - Updates button text between "Show" and "Hide"
   - Toggles section display style
   
   TRIGGERED BY:
   - "Show/Hide Special Offers" button click on feedback page
   ============================================ */
function toggleSpecialOffers() {
    const section = document.getElementById('special-offers-section');
    const toggleText = document.getElementById('toggle-text');
    
    if (!section || !toggleText) return;
    
    // Toggle display
    if (section.style.display === 'none' || !section.style.display) {
        section.style.display = 'block';
        toggleText.textContent = 'Hide';
    } else {
        section.style.display = 'none';
        toggleText.textContent = 'Show';
    }
}

function checkAuthAndLoadFeedback() {
    const currentUser = getCurrentUser();
    
    if (!currentUser) {
        alert('Please login to access the feedback page');
        window.location.href = 'login.html';
        return;
    }
    
    // Pre-fill user information
    const nameInput = document.getElementById('feedback-name');
    const emailInput = document.getElementById('feedback-email');
    
    if (nameInput) nameInput.value = currentUser.name;
    if (emailInput) emailInput.value = currentUser.email;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initStorage();
    updateCartCount();
    updateWishlistCount();
    updateUserUI();
    
    // Setup logout buttons
    document.querySelectorAll('#logout-btn').forEach(btn => {
        btn.addEventListener('click', logout);
    });
    
    // Setup forms
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    const feedbackForm = document.getElementById('feedback-form');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', handleFeedback);
        checkAuthAndLoadFeedback();
    }
    
    const downloadAllBtn = document.getElementById('download-all-feedback-btn');
    if (downloadAllBtn) {
        downloadAllBtn.addEventListener('click', downloadAllFeedbacksAsText);
    }
    
    /* ============================================
       TASK 4: SETUP CLEAR FEEDBACK FORM BUTTON
       ============================================
       NEW CODE: Event listener for clear form button
       - Attached to "Clear Form" button
       - Calls clearFeedbackForm() function on click
       ============================================ */
    const clearFeedbackBtn = document.getElementById('clear-feedback-btn');
    if (clearFeedbackBtn) {
        clearFeedbackBtn.addEventListener('click', clearFeedbackForm);
    }
    
    /* ============================================
       TASK 5: SETUP TOGGLE SPECIAL OFFERS BUTTON
       ============================================
       NEW CODE: Event listener for toggle offers button
       - Attached to "Show/Hide Special Offers" button
       - Calls toggleSpecialOffers() function on click
       ============================================ */
    const toggleOffersBtn = document.getElementById('toggle-offers-btn');
    if (toggleOffersBtn) {
        toggleOffersBtn.addEventListener('click', toggleSpecialOffers);
    }
    
    // Setup checkout button
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', handleCheckout);
    }
    
    // Display appropriate content based on page
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/')) {
        displayProducts();
    } else if (window.location.pathname.includes('cart.html')) {
        displayCart();
    } else if (window.location.pathname.includes('wishlist.html')) {
        displayWishlist();
    }
});

// Make functions globally available
window.handleAddToCart = handleAddToCart;
window.toggleWishlist = toggleWishlist;
window.removeFromCart = removeFromCart;
window.removeFromWishlist = removeFromWishlist;
window.updateCartQuantity = updateCartQuantity;

