// ========================================
// Shopping Cart Module
// Handles cart functionality with XSS protection
// ========================================

// Cart state
let cart = JSON.parse(localStorage.getItem('portfolio-cart')) || [];

// Sanitize HTML to prevent XSS attacks
function sanitizeHTML(str) {
    const temp = document.createElement('div');
    temp.textContent = str;
    return temp.innerHTML;
}

// Format price
function formatPrice(price) {
    return `$${parseFloat(price).toFixed(2)}`;
}

// Add item to cart
function addToCart(item) {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: sanitizeHTML(item.id),
            name: sanitizeHTML(item.name),
            price: parseFloat(item.price),
            quantity: 1
        });
    }

    localStorage.setItem('portfolio-cart', JSON.stringify(cart));
    updateCartDisplay();

    // Dispatch custom event for cart update
    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { cart } }));
}

// Remove item from cart
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem('portfolio-cart', JSON.stringify(cart));
    updateCartDisplay();

    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { cart } }));
}

// Update cart quantity
function updateCartQuantity(id, quantity) {
    const item = cart.find(cartItem => cartItem.id === id);
    if (item) {
        item.quantity = Math.max(0, parseInt(quantity));
        if (item.quantity === 0) {
            removeFromCart(id);
        } else {
            localStorage.setItem('portfolio-cart', JSON.stringify(cart));
            updateCartDisplay();

            window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { cart } }));
        }
    }
}

// Update cart display
function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartFooter = document.getElementById('cart-footer');
    const cartTotal = document.getElementById('cart-total');

    if (!cartItems) return;

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Update cart count badge
    if (cartCount) {
        if (totalItems > 0) {
            cartCount.textContent = totalItems;
            cartCount.classList.remove('hidden');
        } else {
            cartCount.classList.add('hidden');
        }
    }

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="text-center text-gray-500 py-12">
                <svg class="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m0 0h9"></path>
                </svg>
                <p data-i18n="cart.empty">Your cart is empty</p>
            </div>
        `;
        if (cartFooter) cartFooter.classList.add('hidden');
    } else {
        // Build cart items HTML safely
        const itemsHTML = cart.map(item => {
            const div = document.createElement('div');
            div.className = 'flex items-center justify-between py-4 border-b border-gray-200';

            div.innerHTML = `
                <div class="flex-1">
                    <h4 class="font-medium text-sm">${item.name}</h4>
                    <p class="text-gray-600 text-sm">${formatPrice(item.price)}</p>
                </div>
                <div class="flex items-center space-x-2">
                    <button onclick="window.cartModule.updateQuantity('${item.id}', ${item.quantity - 1})"
                            class="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-sm"
                            aria-label="Decrease quantity">-</button>
                    <span class="w-8 text-center text-sm">${item.quantity}</span>
                    <button onclick="window.cartModule.updateQuantity('${item.id}', ${item.quantity + 1})"
                            class="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-sm"
                            aria-label="Increase quantity">+</button>
                    <button onclick="window.cartModule.remove('${item.id}')"
                            class="w-8 h-8 rounded-full bg-red-100 hover:bg-red-200 flex items-center justify-center text-sm text-red-600"
                            aria-label="Remove item">×</button>
                </div>
            `;

            return div.outerHTML;
        }).join('');

        cartItems.innerHTML = itemsHTML;

        if (cartTotal) {
            cartTotal.textContent = formatPrice(totalPrice);
        }
        if (cartFooter) {
            cartFooter.classList.remove('hidden');
        }
    }

    // Update translations if i18n is available
    if (window.i18n) {
        window.i18n.init();
    }
}

// Initialize cart
function initializeCart() {
    const cartBtn = document.getElementById('cart-btn');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const closeCart = document.getElementById('close-cart');
    const checkoutBtn = document.getElementById('checkout-btn');
    const addToCartButtons = document.querySelectorAll('.add-to-cart');

    if (!cartBtn || !cartSidebar) return;

    // Open cart
    cartBtn.addEventListener('click', function() {
        cartSidebar.classList.remove('translate-x-full');
        if (cartOverlay) cartOverlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    });

    // Close cart
    function closeCartSidebar() {
        cartSidebar.classList.add('translate-x-full');
        if (cartOverlay) cartOverlay.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }

    if (closeCart) {
        closeCart.addEventListener('click', closeCartSidebar);
    }

    if (cartOverlay) {
        cartOverlay.addEventListener('click', closeCartSidebar);
    }

    // Add to cart functionality
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();

            const id = this.getAttribute('data-id');
            const name = this.getAttribute('data-name');
            const price = this.getAttribute('data-price');

            addToCart({ id, name, price });

            // Visual feedback
            const originalText = this.textContent;
            const addedText = window.i18n ? window.i18n.t('cart.added') : 'Added!';
            this.textContent = addedText;
            this.style.backgroundColor = '#10b981';

            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = '';
            }, 1500);
        });
    });

    // Checkout functionality
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) return;

            // Simple checkout simulation
            const lang = window.i18n ? window.i18n.getCurrentLang() : 'en';
            const message = lang === 'th'
                ? 'ฟังก์ชันการชำระเงินจะถูกนำไปใช้ที่นี่ สำหรับตอนนี้เป็นเพียงการสาธิต'
                : 'Checkout functionality would be implemented here. For now, this is a demo.';

            alert(message);

            // In a real implementation, this would:
            // 1. Send cart data to payment processor (Stripe, PayPal, etc.)
            // 2. Handle payment confirmation
            // 3. Send confirmation email
            // 4. Clear cart
            // 5. Redirect to success page
        });
    }

    // Initial cart display update
    updateCartDisplay();
}

// Export cart module
window.cartModule = {
    add: addToCart,
    remove: removeFromCart,
    updateQuantity: updateCartQuantity,
    getCart: () => cart,
    init: initializeCart
};
