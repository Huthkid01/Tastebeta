// Sample food data
const sampleFoods = [
    {
        id: 1,
        name: 'Jollof Rice',
        price: 1500,
        image_url: 'https://images.unsplash.com/photo-1664992960082-0ea299a9c53e?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8am9sbG9mJTIwcmljZXxlbnwwfHwwfHx8MA%3D%3D',
        category: 'nigerian'
    },
    {
        id: 2,
        name: 'Burger',
        price: 2000,
        image_url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
        category: 'fast-food'
    },
    {
        id: 3,
        name: 'Pizza',
        price: 3000,
        image_url: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop',
        category: 'fast-food'
    },
    {
        id: 4,
        name: 'Fried Rice',
        price: 1200,
        image_url: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop',
        category: 'nigerian'
    },
    {
        id: 5,
        name: 'Chicken Shawarma',
        price: 1800,
        image_url: 'https://plus.unsplash.com/premium_photo-1731512475641-191f7841512e?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y2hpY2tlbiUyMHNoYXdhcm1hfGVufDB8fDB8fHww',
        category: 'fast-food'
    },
    {
        id: 6,
        name: 'Egusi Soup',
        price: 2200,
        image_url: 'https://media.istockphoto.com/id/498310840/photo/egusi-soup-nigerian-cuisine.webp?a=1&b=1&s=612x612&w=0&k=20&c=2wv0Jy6LQ5oTc0Mh_t06wUkNMx8_R4ytvyMXuvNnw-c=',
        category: 'nigerian'
    },
    {
        id: 7,
        name: 'French Fries',
        price: 800,
        image_url: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop',
        category: 'fast-food'
    },
    {
        id: 8,
        name: 'Pounded Yam',
        price: 1600,
        image_url: 'https://media.istockphoto.com/id/1276898094/photo/pounded-yam-semovita-on-a-white-plate.webp?a=1&b=1&s=612x612&w=0&k=20&c=IJHFAFA9S1Voa5tgiCD-KaDm0V_HxVaRW9l1twW8iqE=',
        category: 'nigerian'
    },
    {
        id: 9,
        name: 'Grilled Chicken',
        price: 2500,
        image_url: 'https://images.unsplash.com/photo-1592011432621-f7f576f44484?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z3JpbGxlZCUyMGNoaWNrZW58ZW58MHx8MHx8fDA%3D',
        category: 'proteins'
    },
    {
        id: 10,
        name: 'Beef Suya',
        price: 1800,
        image_url: 'https://media.istockphoto.com/id/2245938019/photo/a-pack-of-spicy-tasty-nigerian-beef-suya.webp?a=1&b=1&s=612x612&w=0&k=20&c=cARfhqIyABYplk2HPUuYhQyGCEdQjCxD5v8visqTqao=',
        category: 'proteins'
    },
    {
        id: 11,
        name: 'Goat Meat',
        price: 2200,
        image_url: 'https://media.istockphoto.com/id/2213907837/photo/close-up-of-chinese-food-lamb-slices.webp?a=1&b=1&s=612x612&w=0&k=20&c=bw3WIn8Je1SyY3AFX_cqN0N0IQHKK_xuA8Lt_dkkGpE=',
        category: 'proteins'
    },
    {
        id: 12,
        name: 'Coca Cola',
        price: 300,
        image_url: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q29jYSUyMGNvbGF8ZW58MHx8MHx8fDA%3D',
        category: 'drinks'
    },
    {
        id: 13,
        name: 'Orange Juice',
        price: 500,
        image_url: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop',
        category: 'drinks'
    },
    {
        id: 14,
        name: 'Pepsi',
        price: 800,
        image_url: 'https://images.unsplash.com/photo-1629203849820-fdd70d49c38e?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8UGVwc2l8ZW58MHx8MHx8fDA%3D',
        category: 'drinks'
    },
];

// Global variables
let cart = [];
let currentPackIndex = 0; // Current pack being edited in build-pack page
let orders = []; // Store all orders for admin
let isAdminLoggedIn = false; // Admin login status
let paymentCompleted = false; // Track if payment was completed successfully

// User preferences and personalization
let userProfile = {};
let favoriteItems = [];
let recentOrders = [];

// Load user preferences from localStorage
function loadUserPreferences() {
    const savedProfile = localStorage.getItem('tastebeta_user_profile');
    const savedFavorites = localStorage.getItem('tastebeta_favorites');
    const savedRecentOrders = localStorage.getItem('tastebeta_recent_orders');

    if (savedProfile) {
        userProfile = JSON.parse(savedProfile);
    }

    if (savedFavorites) {
        favoriteItems = JSON.parse(savedFavorites);
    }

    if (savedRecentOrders) {
        recentOrders = JSON.parse(savedRecentOrders);
    }
}

// Save user preferences to localStorage
function saveUserPreferences() {
    localStorage.setItem('tastebeta_user_profile', JSON.stringify(userProfile));
    localStorage.setItem('tastebeta_favorites', JSON.stringify(favoriteItems));
    localStorage.setItem('tastebeta_recent_orders', JSON.stringify(recentOrders));
}

// Check if an item is favorited
function isFavorite(foodId) {
    return favoriteItems.includes(foodId);
}

// Toggle favorite status for an item
function toggleFavorite(foodId, name, price) {
    const index = favoriteItems.indexOf(foodId);

    if (index > -1) {
        // Remove from favorites
        favoriteItems.splice(index, 1);
        showNotification(`Removed ${name} from favorites`, 'info');
    } else {
        // Add to favorites
        favoriteItems.push(foodId);
        showNotification(`Added ${name} to favorites`, 'success');
    }

    saveUserPreferences();
    updateFavoriteDisplay(foodId);
}

// Update favorite button display
function updateFavoriteDisplay(foodId) {
    const foodCard = document.querySelector(`[data-food-id="${foodId}"]`);
    if (foodCard) {
        const favoriteBtn = foodCard.querySelector('.favorite-btn');
        if (favoriteBtn) {
            favoriteBtn.classList.toggle('active', isFavorite(foodId));
        }
    }
}

// Add order to recent orders
function addToRecentOrders(order) {
    // Add to beginning of array
    recentOrders.unshift(order);

    // Keep only last 10 orders
    if (recentOrders.length > 10) {
        recentOrders = recentOrders.slice(0, 10);
    }

    saveUserPreferences();
}

// Get favorite food items
function getFavoriteFoods() {
    return sampleFoods.filter(food => isFavorite(food.id));
}

// Save user profile information
function saveUserProfile(profileData) {
    userProfile = { ...userProfile, ...profileData };
    saveUserPreferences();
}

// Get user profile information
function getUserProfile() {
    return userProfile;
}

// Pre-fill checkout form with saved profile
function prefillCheckoutForm() {
    const nameField = document.querySelector('input[name="name"]');
    const phoneField = document.querySelector('input[name="phone"]');
    const emailField = document.querySelector('input[name="email"]');
    const deliveryRadios = document.querySelectorAll('input[name="delivery_method"]');

    if (nameField && userProfile.name) {
        nameField.value = userProfile.name;
    }

    if (phoneField && userProfile.phone) {
        phoneField.value = userProfile.phone;
    }

    if (emailField && userProfile.email) {
        emailField.value = userProfile.email;
    }

    if (deliveryRadios.length > 0 && userProfile.preferredDelivery) {
        const preferredRadio = document.querySelector(`input[name="delivery_method"][value="${userProfile.preferredDelivery}"]`);
        if (preferredRadio) {
            preferredRadio.checked = true;
            updateAddressFieldVisibility(userProfile.preferredDelivery);
        }
    }
}

// Loader functionality
window.addEventListener('load', function() {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.classList.add('hidden');
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500); // Wait for fade out animation to complete
    }
});

// Admin loader functions
function showAdminLoader(text = 'Loading...') {
    const loader = document.getElementById('loader');
    const loaderText = document.querySelector('.loader-text');
    if (loader && loaderText) {
        loaderText.textContent = text;
        loader.style.display = 'flex';
        loader.classList.remove('hidden');
    }
}

function hideAdminLoader() {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.classList.add('hidden');
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }
}

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    // Update copyright year
    updateCopyrightYear();

    // Load cart and orders from localStorage
    loadCart();
    loadOrders();

    // Load user preferences
    loadUserPreferences();

    // Check if user is returning from WhatsApp after order confirmation FIRST
    if (checkWhatsAppReturn()) {
        // User is returning from WhatsApp, don't load any page content
        return;
    }

    // Initialize page-specific functions (only if not returning from WhatsApp)
    if (document.querySelector('.hero')) {
        initHeroCarousel();
    }

    if (document.getElementById('food-grid')) {
        loadMenu();
    }

    if (document.getElementById('cart-items')) {
        displayCartItems();
        updateCartTotal();
        initDeliveryOptions(); // Initialize delivery options for cart page
    }

    if (document.getElementById('checkout-summary')) {
        loadCheckoutSummary();
    }

    if (document.getElementById('checkout-form')) {
        initCheckoutForm();
    }

    if (document.querySelector('.build-pack')) {
        loadAvailableFoods();
    }

    // Mobile menu
    initMobileMenu();

    // Floating cart
    initFloatingCart();

    // Update cart count after initialization
    updateCartCount();

    // Check for payment success data (user was redirected back from successful payment)
    checkPaymentSuccessData();

    // Check for home page thank you popup (user came from successful payment)
    checkHomePageThankYou();

    // Check for pending order confirmation
    checkPendingOrderConfirmation();
});

// Floating Cart Functionality
function initFloatingCart() {
    const floatingCart = document.getElementById('floating-cart');
    if (!floatingCart) return;

    // Update cart count on initialization
    updateCartCount();

    // Add click event to navigate to cart
    floatingCart.addEventListener('click', function() {
        window.location.href = 'cart.html';
    });
}

function updateCartCount() {
    const cartCountElement = document.getElementById('cart-count');
    if (!cartCountElement) return;

    // Calculate total quantity of all items in cart
    const totalQuantity = cart.reduce((total, item) => {
        if (item.isPack) {
            // For packs, sum up quantities of all items in the pack
            return total + item.items.reduce((packTotal, packItem) => packTotal + packItem.quantity, 0);
        } else {
            // For individual items
            return total + item.quantity;
        }
    }, 0);

    // Update the display
    if (totalQuantity > 0) {
        cartCountElement.textContent = totalQuantity > 99 ? '99+' : totalQuantity;
        cartCountElement.style.display = 'flex';
    } else {
        cartCountElement.textContent = '';
        cartCountElement.style.display = 'none';
    }
}

// Hero Carousel - Only active on mobile
function initHeroCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const carousel = document.querySelector('.carousel');

    if (!slides.length || !carousel) return;

    // Mobile detection with more reliable method
    const isMobile = () => {
        // Check multiple methods for reliable mobile detection
        const userAgent = navigator.userAgent.toLowerCase();
        const isMobileUserAgent = /mobile|android|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent);
        const isMobileWidth = window.innerWidth <= 767;
        const isMobileScreen = window.screen.width <= 767;

        // If any of these indicate mobile, return true
        return isMobileWidth || isMobileScreen || isMobileUserAgent;
    };

    // Initial setup based on screen size
    const setupCarousel = () => {
        if (isMobile()) {
            // MOBILE: Enable carousel with auto-sliding
            carousel.classList.remove('desktop-static');

            // Ensure only one slide is active initially
            slides.forEach(slide => slide.classList.remove('active'));
            slides[0].classList.add('active');

            // Set up auto-sliding if not already set up
            if (!window.carouselInterval) {
                let currentSlide = 0;

                const nextSlide = () => {
                    slides[currentSlide].classList.remove('active');
                    currentSlide = (currentSlide + 1) % slides.length;
                    slides[currentSlide].classList.add('active');
                };

                // Auto-slide every 3 seconds
                window.carouselInterval = setInterval(nextSlide, 3000);
            }

        } else {
            // DESKTOP/TABLET: Static single image, no sliding
            carousel.classList.add('desktop-static');

            // Clear any existing interval
            if (window.carouselInterval) {
                clearInterval(window.carouselInterval);
                window.carouselInterval = null;
            }

            // Show only the first slide (index 0 - Nigerian Cuisine image)
            slides.forEach((slide, index) => {
                if (index === 0) { // Show first slide only
                    slide.classList.add('active');
                    slide.style.display = 'block';
                } else {
                    slide.classList.remove('active');
                    slide.style.display = 'none';
                }
            });
        }
    };

    // Run initial setup
    setupCarousel();

    // Also add resize listener to handle screen size changes
    window.addEventListener('resize', () => {
        // Clear previous interval
        if (window.carouselInterval) {
            clearInterval(window.carouselInterval);
            window.carouselInterval = null;
        }
        setupCarousel();
    });
}

// Mobile Menu
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navList = document.querySelector('.nav-list');

    if (hamburger && navList) {
        hamburger.addEventListener('click', function() {
            navList.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
}

// Delivery Options
function initDeliveryOptions() {
    const deliveryOptions = document.querySelectorAll('input[name="delivery"]');

    deliveryOptions.forEach(option => {
        option.addEventListener('change', function() {
            updateDeliveryTotal();
            updateCartFormVisibility();
        });
    });
}

function updateDeliveryTotal() {
    const deliveryRadio = document.querySelector('input[name="delivery"]:checked');
    let deliveryFee = 0;

    if (deliveryRadio && deliveryRadio.value === 'delivery') {
        deliveryFee = 2000;
    }

    updateCartTotal();
}

function updateCartFormVisibility() {
    const deliveryRadio = document.querySelector('input[name="delivery"]:checked');
    const addressField = document.getElementById('address-field');

    if (addressField) {
        if (deliveryRadio && deliveryRadio.value === 'delivery') {
            addressField.style.display = 'block';
        } else {
            addressField.style.display = 'none';
        }
    }
}

// Menu Loading
// Global search variables
let currentSearchTerm = '';
let currentCategoryFilter = 'all';

// Menu Loading with Search Integration
function loadMenu() {
    displayFoods(sampleFoods);
    initCategoryFilters();
    initSearchFunctionality();
}

function displayFoods(foods) {
    const foodGrid = document.getElementById('food-grid');
    if (!foodGrid) return;

    foodGrid.innerHTML = foods.map(food => `
        <div class="food-card" data-category="${food.category}" data-food-id="${food.id}">
            <img src="${food.image_url}" alt="${food.name}" loading="lazy">
            <div class="food-card-content">
                <div class="food-header">
                    <h3>${food.name}</h3>
                    <button class="favorite-btn ${isFavorite(food.id) ? 'active' : ''}" onclick="toggleFavorite(${food.id}, '${food.name.replace(/'/g, "\\'")}', ${food.price})" title="Add to favorites">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
                <p>₦${food.price.toLocaleString()}</p>
                <div class="quantity-selector">
                    <button class="quantity-btn" onclick="changeQuantity(this, -1)">−</button>
                    <input type="number" class="quantity-input" value="1" min="1" readonly>
                    <button class="quantity-btn" onclick="changeQuantity(this, 1)">+</button>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${food.id}, '${food.name.replace(/'/g, "\\'")}', ${food.price}, this)">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

function initCategoryFilters() {
    const categoryBtns = document.querySelectorAll('.category-btn');

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            categoryBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const category = this.getAttribute('data-category');
            filterFoods(category);
        });
    });
}

function filterFoods(category) {
    currentCategoryFilter = category;
    updateFoodDisplay();
}

function initSearchFunctionality() {
    const searchInput = document.getElementById('food-search');
    const clearButton = document.getElementById('clear-search');

    if (!searchInput) return;

    // Search input event listener
    searchInput.addEventListener('input', function() {
        currentSearchTerm = this.value.trim().toLowerCase();
        updateFoodDisplay();

        // Show/hide clear button
        if (clearButton) {
            clearButton.style.display = currentSearchTerm ? 'flex' : 'none';
        }
    });

    // Clear search button
    if (clearButton) {
        clearButton.addEventListener('click', function() {
            searchInput.value = '';
            currentSearchTerm = '';
            clearButton.style.display = 'none';
            updateFoodDisplay();
            searchInput.focus();
        });
    }

    // Search button (for mobile)
    const searchBtn = document.querySelector('.search-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            searchInput.focus();
        });
    }
}

function updateFoodDisplay() {
    const foodCards = document.querySelectorAll('.food-card');
    const searchResults = document.getElementById('search-results');
    const noResults = document.getElementById('no-results');
    const searchCount = document.getElementById('search-count');

    let visibleCount = 0;

    foodCards.forEach(card => {
        const foodName = card.querySelector('h3').textContent.toLowerCase();
        const foodCategory = card.getAttribute('data-category');
        const matchesSearch = !currentSearchTerm ||
            foodName.includes(currentSearchTerm) ||
            foodCategory.includes(currentSearchTerm);
        const matchesCategory = currentCategoryFilter === 'all' ||
            foodCategory === currentCategoryFilter;

        if (matchesSearch && matchesCategory) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.5s ease forwards';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });

    // Update search results info
    if (searchResults && searchCount) {
        if (currentSearchTerm) {
            searchResults.style.display = 'block';
            searchCount.textContent = visibleCount;
        } else {
            searchResults.style.display = 'none';
        }
    }

    // Show no results message
    if (noResults) {
        if (currentSearchTerm && visibleCount === 0) {
            noResults.style.display = 'block';
        } else {
            noResults.style.display = 'none';
        }
    }
}

function clearSearch() {
    const searchInput = document.getElementById('food-search');
    const clearButton = document.getElementById('clear-search');

    if (searchInput) {
        searchInput.value = '';
        currentSearchTerm = '';
    }

    if (clearButton) {
        clearButton.style.display = 'none';
    }

    updateFoodDisplay();

    if (searchInput) {
        searchInput.focus();
    }
}

// Pack Search Functionality
function initPackSearchFunctionality() {
    const packSearchInput = document.getElementById('pack-food-search');
    const packClearButton = document.getElementById('clear-pack-search');

    if (!packSearchInput) return;

    // Search input event listener for pack building
    packSearchInput.addEventListener('input', function() {
        packSearchTerm = this.value.trim().toLowerCase();
        updatePackFoodDisplay();

        // Show/hide clear button
        if (packClearButton) {
            packClearButton.style.display = packSearchTerm ? 'flex' : 'none';
        }
    });

    // Clear pack search button
    if (packClearButton) {
        packClearButton.addEventListener('click', function() {
            packSearchInput.value = '';
            packSearchTerm = '';
            packClearButton.style.display = 'none';
            updatePackFoodDisplay();
            packSearchInput.focus();
        });
    }

    // Search button for pack search
    const packSearchBtn = document.querySelector('.pack-search .search-btn');
    if (packSearchBtn) {
        packSearchBtn.addEventListener('click', function() {
            packSearchInput.focus();
        });
    }
}

function updatePackFoodDisplay() {
    const foodCards = document.querySelectorAll('#available-foods-grid .food-card');

    foodCards.forEach(card => {
        const foodName = card.querySelector('h3').textContent.toLowerCase();
        const foodPrice = card.querySelector('p').textContent.toLowerCase();

        // Search in food name and price
        const matchesSearch = !packSearchTerm ||
            foodName.includes(packSearchTerm) ||
            foodPrice.includes(packSearchTerm);

        if (matchesSearch) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.5s ease forwards';
        } else {
            card.style.display = 'none';
        }
    });
}

// Quantity Controls
function changeQuantity(button, change) {
    const input = button.parentElement.querySelector('.quantity-input');
    let quantity = parseInt(input.value);
    quantity += change;
    if (quantity < 1) quantity = 1;
    input.value = quantity;

    // Add visual feedback
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 100);
}

// Cart Functionality
function addToCart(foodId, name, price, button) {
    const quantity = parseInt(button.parentElement.querySelector('.quantity-input').value);

    // Check if there are any existing packs in cart
    const cartPacks = cart.filter(item => item.isPack);

    if (cartPacks.length === 0) {
        // No packs exist - create Pack 1 automatically
        createNewPack(foodId, name, price, quantity, 1);
        showNotification(`Pack 1 created with ${quantity}x ${name}!`, 'success');
    } else {
        // Packs exist - add to the current/first pack
        const targetPack = cartPacks[0]; // Add to first pack
        const existingItemIndex = targetPack.items.findIndex(item => item.id === foodId);

        if (existingItemIndex >= 0) {
            targetPack.items[existingItemIndex].quantity += quantity;
            // Recalculate pack price
            targetPack.price = targetPack.items.reduce((total, item) => total + (item.price * item.quantity), 0);
            showNotification(`${name} quantity updated in ${targetPack.name}`, 'info');
        } else {
            targetPack.items.push({
                id: foodId,
                name: name,
                price: price,
                quantity: quantity
            });
            // Recalculate pack price
            targetPack.price = targetPack.items.reduce((total, item) => total + (item.price * item.quantity), 0);
            showNotification(`${quantity}x ${name} added to ${targetPack.name}!`, 'success');
        }
        saveCart();
    }

    // Update floating cart count
    updateCartCount();

    // Add visual feedback to button
    const originalText = button.textContent;
    button.textContent = 'Added!';
    button.style.background = 'linear-gradient(45deg, #28a745, #20c997)';
    setTimeout(() => {
        button.textContent = originalText;
        button.style.background = '';
    }, 1000);
}

function saveCart() {
    localStorage.setItem('tastebeta_cart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('tastebeta_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

function loadOrders() {
    const savedOrders = localStorage.getItem('tastebeta_orders');
    if (savedOrders) {
        orders = JSON.parse(savedOrders);
    }
}

function saveOrders() {
    localStorage.setItem('tastebeta_orders', JSON.stringify(orders));
}

function displayCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align: center; color: #cccccc; padding: 2rem;">Your cart is empty</p>';
        return;
    }

    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item ${item.isPack ? 'pack-item' : ''}">
            <div class="item-info">
                <h4>${item.name}</h4>
                <p>₦${item.price.toLocaleString()} x ${item.quantity} = ₦${(item.price * item.quantity).toLocaleString()}</p>
                ${item.isPack ? `<small style="color: #ff6b35;">Includes ₦300 pack fee</small>` : ''}
                ${item.isPack ? `
                    <div class="pack-details">
                        <h5>Pack Contents:</h5>
                        <ul>
                            ${item.items.map(subItem => `<li>${subItem.name} x ${subItem.quantity}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}
            </div>
            <div class="item-actions">
                ${item.isPack ? `<button class="edit-pack-btn" onclick="editPackInCart(${index})">Edit Pack</button>` : ''}
                <button onclick="removeFromCart(${index})">Remove</button>
            </div>
        </div>
    `).join('');
}

function updateCartTotal() {
    const totalElement = document.getElementById('total-amount');
    if (!totalElement) return;

    const itemTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const packFee = cart.filter(item => item.isPack).length * 300;

    // Add delivery fee if delivery is selected
    const deliveryRadio = document.querySelector('input[name="delivery"]:checked');
    const deliveryFee = (deliveryRadio && deliveryRadio.value === 'delivery') ? 2000 : 0;

    const finalTotal = itemTotal + packFee + deliveryFee;

    totalElement.textContent = `₦${finalTotal.toLocaleString()}`;

    // Update delivery fee display if element exists
    const deliveryFeeElement = document.getElementById('delivery-fee-display');
    if (deliveryFeeElement) {
        deliveryFeeElement.textContent = deliveryFee > 0 ? `+ ₦${deliveryFee.toLocaleString()} delivery` : '';
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    displayCartItems();
    updateCartTotal();
    updateCartCount();
    showNotification('Item removed from cart', 'info');
}

function proceedToCheckout() {
    // Check if cart is empty
    if (cart.length === 0) {
        showNotification('Your cart is empty! Please add some items before proceeding to checkout.', 'warning');
        return;
    }

    // If cart has items, redirect to checkout
    window.location.href = 'checkout.html';
}

// Build Pack Functionality - Works with cart packs
let packSearchTerm = '';

function loadAvailableFoods() {
    displayAvailableFoods(sampleFoods);
    displayCartPacks();
    initPackSearchFunctionality();

    // Check if user came from cart to edit a specific pack
    const editPackIndex = localStorage.getItem('editPackIndex');
    if (editPackIndex !== null) {
        currentPackIndex = parseInt(editPackIndex);
        localStorage.removeItem('editPackIndex');
        displayCartPacks();
        showNotification(`Editing ${cart.filter(item => item.isPack)[currentPackIndex]?.name || 'Pack'}`, 'info');
    }
}

function displayAvailableFoods(foods) {
    const grid = document.getElementById('available-foods-grid');
    if (!grid) return;

    grid.innerHTML = foods.map(food => `
        <div class="food-card">
            <img src="${food.image_url}" alt="${food.name}" loading="lazy">
            <div class="food-card-content">
                <h3>${food.name}</h3>
                <p>₦${food.price.toLocaleString()}</p>
                <div class="quantity-selector">
                    <button class="quantity-btn" onclick="changePackQuantity(this, -1)">−</button>
                    <input type="number" class="quantity-input" value="1" min="1" onchange="validatePackQuantity(this)">
                    <button class="quantity-btn" onclick="changePackQuantity(this, 1)">+</button>
                </div>
                <button class="add-to-pack-btn" onclick="addToCurrentPack(${food.id}, '${food.name.replace(/'/g, "\\'")}', ${food.price}, this)">
                    Add to Pack
                </button>
            </div>
        </div>
    `).join('');
}

function displayCartPacks() {
    const packsContainer = document.getElementById('packs-container');
    if (!packsContainer) return;

    // Get only pack items from cart
    const cartPacks = cart.filter(item => item.isPack);

    if (cartPacks.length === 0) {
        packsContainer.innerHTML = '<div class="no-packs"><p style="text-align: center; color: #cccccc; padding: 2rem;">No packs yet. Add items to create your first pack!</p></div>';
        return;
    }

    packsContainer.innerHTML = cartPacks.map((pack, packIndex) => `
        <div class="pack-column ${packIndex === currentPackIndex ? 'active' : ''}" onclick="selectPack(${packIndex})">
            <div class="pack-header">
                <h3>${pack.name}</h3>
                <div class="pack-actions">
                    <button class="pack-action-btn edit-btn" onclick="editPack(${packIndex})">Edit</button>
                    <button class="pack-action-btn delete-btn" onclick="deletePack(${packIndex})">Delete</button>
                </div>
            </div>
            <div class="pack-items">
                ${pack.items.map((item, itemIndex) => `
                    <div class="pack-item">
                        <span>${item.name} - ₦${item.price.toLocaleString()}</span>
                        <div class="quantity-selector">
                            <button class="quantity-btn" onclick="changePackItemQuantity(${packIndex}, ${itemIndex}, -1)">−</button>
                            <input type="number" class="quantity-input" value="${item.quantity}" min="1" onchange="updatePackItemQuantity(${packIndex}, ${itemIndex}, this.value)">
                            <button class="quantity-btn" onclick="changePackItemQuantity(${packIndex}, ${itemIndex}, 1)">+</button>
                        </div>
                        <button onclick="removeFromPack(${packIndex}, ${itemIndex})">Remove</button>
                    </div>
                `).join('')}
            </div>
            <div class="pack-total">
                <p>Total: ₦${pack.price.toLocaleString()}</p>
                <p style="font-size: 0.8rem; color: #ff6b35;">+ ₦300 pack fee</p>
            </div>
        </div>
    `).join('');
}

function selectPack(packIndex) {
    currentPackIndex = packIndex;
    displayCartPacks();
}

function changePackQuantity(button, change) {
    const input = button.parentElement.querySelector('.quantity-input');
    let quantity = parseInt(input.value) || 1;
    quantity += change;
    if (quantity < 1) quantity = 1;
    input.value = quantity;

    // Add immediate visual feedback
    button.style.transform = 'scale(0.9)';
    button.style.background = 'var(--accent-orange)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
        button.style.background = '';
    }, 150);

    // Trigger input change event for consistency
    input.dispatchEvent(new Event('change'));
}

function validatePackQuantity(input) {
    let quantity = parseInt(input.value) || 1;
    if (quantity < 1) quantity = 1;
    input.value = quantity;

    // Add visual feedback for manual input
    input.style.borderColor = 'var(--accent-orange)';
    setTimeout(() => {
        input.style.borderColor = '';
    }, 300);
}

function addToCurrentPack(foodId, name, price, button) {
    // Get selected quantity from the quantity selector
    const quantitySelector = button.parentElement.querySelector('.quantity-input');
    const selectedQuantity = parseInt(quantitySelector.value);

    // Find existing packs in cart
    const cartPacks = cart.filter(item => item.isPack);

    // If no packs exist, create Pack 1
    if (cartPacks.length === 0) {
        createNewPack(foodId, name, price, selectedQuantity, 1);
        return;
    }

    // Add to current pack (or the last one if none selected)
    const packIndex = currentPackIndex < cartPacks.length ? currentPackIndex : cartPacks.length - 1;
    const targetPack = cartPacks[packIndex];

    // Check if item already exists in pack
    const existingItemIndex = targetPack.items.findIndex(item => item.id === foodId);
    if (existingItemIndex >= 0) {
        targetPack.items[existingItemIndex].quantity += selectedQuantity;
        // Recalculate pack price
        targetPack.price = targetPack.items.reduce((total, item) => total + (item.price * item.quantity), 0);
        saveCart();
        displayCartPacks();
        updateCartCount();
        showNotification(`${name} quantity updated in ${targetPack.name}`, 'info');
        return;
    }

    // Add new item to pack
    targetPack.items.push({
        id: foodId,
        name: name,
        price: price,
        quantity: selectedQuantity
    });

    // Recalculate pack price
    targetPack.price = targetPack.items.reduce((total, item) => total + (item.price * item.quantity), 0);

    saveCart();
    displayCartPacks();
    updateCartCount();
    showNotification(`${selectedQuantity}x ${name} added to ${targetPack.name}!`, 'success');
}

function createNewPack(foodId, name, price, selectedQuantity, packNumber) {
    const newPack = {
        id: Date.now(),
        name: `Pack ${packNumber}`,
        price: price * selectedQuantity,
        quantity: 1,
        isPack: true,
        items: [{
            id: foodId,
            name: name,
            price: price,
            quantity: selectedQuantity
        }]
    };

    cart.push(newPack);
    currentPackIndex = cart.filter(item => item.isPack).length - 1;
    saveCart();
    displayCartPacks();
    showNotification(`Pack ${packNumber} created with ${selectedQuantity}x ${name}!`, 'success');
}

function changePackItemQuantity(packIndex, itemIndex, change) {
    const cartPacks = cart.filter(item => item.isPack);
    const targetPack = cartPacks[packIndex];

    if (targetPack && targetPack.items[itemIndex]) {
        let quantity = targetPack.items[itemIndex].quantity + change;
        if (quantity < 1) quantity = 1;

        targetPack.items[itemIndex].quantity = quantity;

        // Recalculate pack price
        targetPack.price = targetPack.items.reduce((total, item) => total + (item.price * item.quantity), 0);

        saveCart();
        displayCartPacks();
        updateCartTotal();
        updateCartCount();

        // Add visual feedback to the button
        const button = event.target;
        button.style.transform = 'scale(0.9)';
        button.style.background = 'var(--accent-orange)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
            button.style.background = '';
        }, 150);

        showNotification('Pack quantity updated', 'info');
    }
}

function updatePackItemQuantity(packIndex, itemIndex, quantity) {
    const cartPacks = cart.filter(item => item.isPack);
    const targetPack = cartPacks[packIndex];

    if (targetPack) {
        targetPack.items[itemIndex].quantity = parseInt(quantity);
        // Recalculate pack price
        targetPack.price = targetPack.items.reduce((total, item) => total + (item.price * item.quantity), 0);
        saveCart();
        displayCartPacks();
        updateCartTotal();
        updateCartCount();
        showNotification('Pack quantity updated', 'info');
    }
}

function removeFromPack(packIndex, itemIndex) {
    const cartPacks = cart.filter(item => item.isPack);
    const targetPack = cartPacks[packIndex];

    if (targetPack) {
        const itemName = targetPack.items[itemIndex].name;
        targetPack.items.splice(itemIndex, 1);

        // If pack becomes empty, remove it entirely
        if (targetPack.items.length === 0) {
            const packCartIndex = cart.findIndex(item => item.id === targetPack.id);
            cart.splice(packCartIndex, 1);
            // Adjust current pack index
            if (currentPackIndex >= cart.filter(item => item.isPack).length) {
                currentPackIndex = Math.max(0, cart.filter(item => item.isPack).length - 1);
            }
        } else {
            // Recalculate pack price
            targetPack.price = targetPack.items.reduce((total, item) => total + (item.price * item.quantity), 0);
        }

        saveCart();
        displayCartPacks();
        displayCartItems();
        updateCartTotal();
        updateCartCount();
        showNotification(`${itemName} removed from ${targetPack.name}`, 'info');
    }
}

function addAnotherPack() {
    const existingPacks = cart.filter(item => item.isPack).length;
    const nextPackNumber = existingPacks + 1;

    // Create a new empty pack immediately
    const newPack = {
        id: Date.now(),
        name: `Pack ${nextPackNumber}`,
        price: 0,
        quantity: 1,
        isPack: true,
        items: []
    };

    cart.push(newPack);
    currentPackIndex = cart.filter(item => item.isPack).length - 1;
    saveCart();
    displayCartPacks();
    updateCartCount();
    showNotification(`Pack ${nextPackNumber} created! Add items to it.`, 'success');
}

function duplicatePack() {
    const cartPacks = cart.filter(item => item.isPack);

    if (cartPacks.length === 0 || currentPackIndex >= cartPacks.length) {
        showNotification('No pack selected to duplicate!', 'warning');
        return;
    }

    const sourcePack = cartPacks[currentPackIndex];
    const nextPackNumber = cartPacks.length + 1;

    const duplicatedPack = {
        id: Date.now(),
        name: `Pack ${nextPackNumber}`,
        price: sourcePack.price,
        quantity: 1,
        isPack: true,
        items: sourcePack.items.map(item => ({
            ...item,
            quantity: item.quantity
        }))
    };

    cart.push(duplicatedPack);
    currentPackIndex = cart.filter(item => item.isPack).length - 1;
    saveCart();
    displayCartPacks();
    displayCartItems();
    updateCartTotal();
    updateCartCount();
    showNotification(`Pack ${nextPackNumber} duplicated from ${sourcePack.name}!`, 'success');
}

function deletePack(packIndex) {
    const cartPacks = cart.filter(item => item.isPack);

    if (cartPacks.length <= 1) {
        showNotification('Cannot delete the last pack!', 'warning');
        return;
    }

    const packToDelete = cartPacks[packIndex];
    const packCartIndex = cart.findIndex(item => item.id === packToDelete.id);

    cart.splice(packCartIndex, 1);

    // Adjust current pack index
    if (currentPackIndex >= cart.filter(item => item.isPack).length) {
        currentPackIndex = Math.max(0, cart.filter(item => item.isPack).length - 1);
    }

    saveCart();
    displayCartPacks();
    displayCartItems();
    updateCartTotal();
    updateCartCount();
    showNotification(`${packToDelete.name} deleted!`, 'info');
}

function editPack(packIndex) {
    currentPackIndex = packIndex;
    displayCartPacks();
    const cartPacks = cart.filter(item => item.isPack);
    showNotification(`Now editing ${cartPacks[packIndex]?.name || 'Pack'}`, 'info');
}

function editPackInCart(cartIndex) {
    const packItem = cart[cartIndex];
    if (packItem && packItem.isPack) {
        // Find the pack index in the packs array
        const cartPacks = cart.filter(item => item.isPack);
        const packIndex = cartPacks.findIndex(pack => pack.id === packItem.id);

        if (packIndex >= 0) {
            // Store the pack index to edit in localStorage
            localStorage.setItem('editPackIndex', packIndex.toString());
            // Redirect to build-pack page
            window.location.href = 'build-pack.html';
        }
    }
}

// Checkout
function loadCheckoutSummary() {
    const summary = document.getElementById('checkout-summary');
    if (!summary) return;

    if (cart.length === 0) {
        summary.innerHTML = '<p style="text-align: center; color: #ff6b35; padding: 2rem;">Your cart is empty. Add some items first!</p>';
        return;
    }

    const itemTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const packFee = cart.filter(item => item.isPack).length * 300;

    // Get delivery method from radio buttons or saved value
    const deliveryRadio = document.querySelector('input[name="delivery_method"]:checked');
    const deliveryMethod = deliveryRadio ? deliveryRadio.value : localStorage.getItem('selectedDeliveryMethod') || 'pickup';
    const deliveryFee = deliveryMethod === 'delivery' ? 2000 : 0;

    const finalTotal = itemTotal + packFee + deliveryFee;

    summary.innerHTML = `
        <h3>Order Summary</h3>
        ${cart.map(item => `
            <p>${item.name} x ${item.quantity} = ₦${(item.price * item.quantity).toLocaleString()}</p>
        `).join('')}
        ${packFee > 0 ? `<p>Pack Fee (${cart.filter(item => item.isPack).length} packs): ₦${packFee.toLocaleString()}</p>` : ''}
        ${deliveryFee > 0 ? `<p>Delivery Fee: ₦${deliveryFee.toLocaleString()}</p>` : ''}
        <hr style="border-color: #333; margin: 1rem 0;">
        <p style="font-weight: 700; font-size: 1.2rem; color: #ffd700;">Total: ₦${finalTotal.toLocaleString()}</p>
    `;
}

function updateCheckoutSummary() {
    loadCheckoutSummary();
}

function initCheckoutForm() {
    const form = document.getElementById('checkout-form');
    if (!form) return;

    // Pre-fill form with saved user preferences
    prefillCheckoutForm();

    // Initialize delivery method selection
    initDeliveryMethodSelection();

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = new FormData(form);
        const orderData = Object.fromEntries(formData);

        // Validate form
        if (!orderData.name || !orderData.phone || !orderData.email) {
            showNotification('Please fill in all required fields!', 'warning');
            return;
        }

        // Check if delivery address is required
        if (orderData.delivery_method === 'delivery' && !orderData.address) {
            showNotification('Please provide a delivery address!', 'warning');
            return;
        }

        makePayment(orderData);
    });
}

function initDeliveryMethodSelection() {
    const deliveryRadios = document.querySelectorAll('input[name="delivery_method"]');

    if (deliveryRadios.length === 0) return;

    // Load saved delivery method from localStorage
    const savedDeliveryMethod = localStorage.getItem('selectedDeliveryMethod');
    if (savedDeliveryMethod) {
        const savedRadio = document.querySelector(`input[name="delivery_method"][value="${savedDeliveryMethod}"]`);
        if (savedRadio) {
            savedRadio.checked = true;
            updateAddressFieldVisibility(savedDeliveryMethod);
            updateCheckoutSummary();
        }
    } else {
        // Default to pickup if nothing saved
        const pickupRadio = document.querySelector('input[name="delivery_method"][value="pickup"]');
        if (pickupRadio) {
            pickupRadio.checked = true;
            updateAddressFieldVisibility('pickup');
        }
    }

    // Handle delivery method changes
    deliveryRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            const selectedMethod = this.value;
            localStorage.setItem('selectedDeliveryMethod', selectedMethod);
            updateAddressFieldVisibility(selectedMethod);
            updateCheckoutSummary(); // Update summary when delivery method changes
        });
    });
}

function updateAddressFieldVisibility(deliveryMethod) {
    const addressField = document.getElementById('address-field');
    if (addressField) {
        if (deliveryMethod === 'delivery') {
            addressField.style.display = 'block';
        } else {
            addressField.style.display = 'none';
        }
        // Make address required when delivery is selected
        const addressTextarea = addressField.querySelector('textarea');
        if (addressTextarea) {
            addressTextarea.required = deliveryMethod === 'delivery';
        }
    }
}

function makePayment(orderData) {
    const total = calculateTotal();

    // Check if we're running on HTTPS or localhost
    if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
        showNotification("Flutterwave requires HTTPS. Please run on a local server or deploy to HTTPS.", "error");
        return;
    }

    // Reset payment completed flag
    paymentCompleted = false;

    showNotification("Opening Flutterwave payment...", "info");

    try {
        FlutterwaveCheckout({
            public_key: "FLWPUBK_TEST-76ac011fcb3de484d28ef7b1f53f3cd4-X",
            tx_ref: "tastebeta_" + Date.now(),
            amount: total,
            currency: "NGN",
            payment_options: "card,mobilemoney,ussd",
            customer: {
                email: orderData.email,
                phone_number: orderData.phone,
                name: orderData.name,
            },
            customizations: {
                title: "TasteBeta Order",
                description: "Payment for food order",
                logo: "images/logo.png",
            },
            callback: function (data) {
                    // Payment callback triggered

                // CRITICAL: Add a delay to ensure this isn't a false callback
                setTimeout(() => {
                    // SUPER AGGRESSIVE VALIDATION: Only accept payments that are clearly successful
                    const isValidPayment = data &&
                        data.status &&
                        (data.status.toLowerCase() === 'successful' || data.status.toLowerCase() === 'completed') &&
                        data.transaction_id &&
                        typeof data.transaction_id === 'string' &&
                        data.transaction_id.length > 5 &&
                        data.amount &&
                        Number(data.amount) > 0 &&
                        data.amount === calculateTotal() && // Amount must match our calculation
                        data.currency === 'NGN' &&
                        data.tx_ref &&
                        typeof data.tx_ref === 'string' &&
                        data.tx_ref.includes('tastebeta') &&
                        !data.cancelled &&
                        !data.failed &&
                        window.paymentModalOpened && // Modal must have been opened
                        !paymentCompleted; // Don't process if already completed

                    if (isValidPayment) {
                        paymentCompleted = true;

                        // Process the order and store success data for home page
                        handlePaymentSuccess(data, orderData);

                        // Redirect to home page
                        setTimeout(() => {
                            window.location.href = 'index.html';
                        }, 500);
                    } else {
                        // Payment rejected - validation failed or cancelled
                        // Clear modal flag to prevent false processing
                        window.paymentModalOpened = false;
                    }
                }, 2000); // 2 second delay to prevent race conditions
            },
            onclose: function (incomplete) {
                // Clear the modal opened flag
                window.paymentModalOpened = false;

                // CRITICAL: Check if payment was actually completed (even if user closes modal)
                if (paymentCompleted) {
                    return; // handlePaymentSuccess already handled everything
                }

                // SPECIAL CASE: If user closes modal after seeing "successful" in Flutterwave
                // Process order and redirect to home page for popup
                if (incomplete === false) {
                    // Get the order data from the form
                    const formData = new FormData(document.getElementById('checkout-form'));
                    const orderData = Object.fromEntries(formData);

                    // Validate form data
                    if (!orderData.name || !orderData.phone || !orderData.email) {
                        showNotification('Please fill in all required fields!', 'warning');
                        return;
                    }

                    if (orderData.delivery_method === 'delivery' && !orderData.address) {
                        showNotification('Please provide a delivery address!', 'warning');
                        return;
                    }

                    // Process the order for home page popup (similar to handlePaymentSuccess but without WhatsApp redirect)
                    processOrderForHomePage({
                        transaction_id: 'FW-' + Date.now(),
                        status: 'successful',
                        amount: calculateTotal(),
                        currency: 'NGN'
                    }, orderData);

                    // Show success notification and redirect to home page
                    showNotification('Payment successful!', 'success');
                    setTimeout(() => {
                        window.location.href = 'index.html';
                    }, 500);

                    return;
                }

                // If modal closes with incomplete=true, payment was definitely cancelled
                if (incomplete === true) {
                    showNotification('Payment was cancelled.', 'info');
                } else {
                    showNotification('Payment process closed.', 'info');
                }

                // Reset the flag for next payment attempt
                setTimeout(() => {
                    paymentCompleted = false;
                }, 3000);
            },
        });
    } catch (error) {
        showNotification("Payment initialization failed. Please try again.", "error");
    }
}

function calculateTotal() {
    const itemTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const packFee = cart.filter(item => item.isPack).length * 300;

    // Add delivery fee if delivery is selected
    const deliveryRadio = document.querySelector('input[name="delivery_method"]:checked');
    const deliveryMethod = deliveryRadio ? deliveryRadio.value : localStorage.getItem('selectedDeliveryMethod') || 'pickup';
    const deliveryFee = deliveryMethod === 'delivery' ? 2000 : 0;

    return itemTotal + packFee + deliveryFee;
}

function processOrderForHomePage(paymentData, orderData) {
    // Delivery method is already in orderData from the form
    const deliveryMethod = orderData.delivery_method || 'pickup';

    // Calculate final total including delivery fee
    const itemTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const packFee = cart.filter(item => item.isPack).length * 300;
    const deliveryFee = deliveryMethod === 'delivery' ? 2000 : 0;
    const finalTotal = itemTotal + packFee + deliveryFee;

    // Simulate order processing (in production, this would be saved to a database)
    const order = {
        id: Date.now(),
        customer_name: orderData.name,
        phone: orderData.phone,
        email: orderData.email,
        address: orderData.address,
        instructions: orderData.instructions || 'None',
        total_amount: finalTotal, // Include delivery fee in total
        payment_reference: paymentData.transaction_id,
        delivery_method: deliveryMethod,
        items: cart
    };

    // Clear cart
    cart = [];
    saveCart();
    updateCartCount();

    // Save order to orders array
    orders.push(order);
    saveOrders();

    // Store order data for home page popup
    localStorage.setItem('homePageOrderData', JSON.stringify({
        orderData: orderData,
        order: order
    }));
}

function handlePaymentSuccess(paymentData, orderData) {
    // Delivery method is already in orderData from the form
    const deliveryMethod = orderData.delivery_method || 'pickup';

    // Calculate final total including delivery fee
    const itemTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const packFee = cart.filter(item => item.isPack).length * 300;
    const deliveryFee = deliveryMethod === 'delivery' ? 2000 : 0;
    const finalTotal = itemTotal + packFee + deliveryFee;

    // Simulate order processing (in production, this would be saved to a database)
    const order = {
        id: Date.now(),
        customer_name: orderData.name,
        phone: orderData.phone,
        email: orderData.email,
        address: orderData.address,
        instructions: orderData.instructions || 'None',
        total_amount: finalTotal, // Include delivery fee in total
        payment_reference: paymentData.transaction_id,
        delivery_method: deliveryMethod,
        items: cart
    };

    // Clear cart
    cart = [];
    saveCart();
    updateCartCount();

    // Save order to orders array
    orders.push(order);
    saveOrders();

    // Store order data for home page popup
    localStorage.setItem('homePageOrderData', JSON.stringify({
        orderData: orderData,
        order: order
    }));
}

function redirectToWhatsApp(orderData, order) {
    const deliveryInfo = order.delivery_method === 'delivery'
        ? `🚚 Delivery\n• Address: ${orderData.address || 'N/A'}`
        : '🏪 Pickup';

    // Calculate item total and pack fee for subtotal
    const itemTotal = order.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    const packFee = order.items.filter(item => item.isPack).length * 300;
    const subtotal = itemTotal + packFee;
    const deliveryFee = order.delivery_method === 'delivery' ? 2000 : 0;

    const message = encodeURIComponent(`
Hello! I just placed an order on your website. 👋

📱 *Contact Details:*
• Name: ${orderData.name}
• Phone: ${orderData.phone}
• Email: ${orderData.email}

🏠 *Delivery Information:*
${deliveryInfo}

📋 *Order Details:*
${order.items.map(item => {
    if (item.isPack) {
        return `📦 ${item.name}\n${item.items.map(subItem => `   • ${subItem.name} x ${subItem.quantity}`).join('\n')}\n   💰 Subtotal: ₦${item.price.toLocaleString()}`;
    } else {
        return `• ${item.name} x ${item.quantity} = ₦${(item.price * item.quantity).toLocaleString()}`;
    }
}).join('\n\n')}${order.delivery_method === 'delivery' ? `\n   delivery: ₦${deliveryFee.toLocaleString()}` : ''}

💰 *Total Amount Paid:* ₦${order.total_amount.toLocaleString()}
✅ *Payment Status:* Successful

${orderData.instructions ? `📝 *Special Instructions:* ${orderData.instructions}` : ''}

Please confirm my order. Thank you! 🙏
    `);

    const whatsappUrl = `https://wa.me/2348144170968?text=${message}`;
    window.location.href = whatsappUrl;
}

// Copyright Year Update
function updateCopyrightYear() {
    const copyrightElements = document.querySelectorAll('.footer-bottom p');
    const currentYear = new Date().getFullYear();

    copyrightElements.forEach(element => {
        element.innerHTML = `&copy; ${currentYear} TasteBeta. All rights reserved.`;
    });
}

// Utility Functions
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    // Style based on type
    const colors = {
        success: '#28a745',
        warning: '#ffc107',
        info: '#17a2b8',
        error: '#dc3545'
    };

    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${colors[type] || colors.info};
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        font-weight: 600;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
    `;

    document.body.appendChild(notification);

    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Add notification animations to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }

    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Event listeners for pack actions
document.addEventListener('DOMContentLoaded', function() {
    const addPackBtn = document.getElementById('add-pack-btn');
    const duplicatePackBtn = document.getElementById('duplicate-pack-btn');
    const deletePackBtn = document.getElementById('delete-pack-btn');

    if (addPackBtn) {
        addPackBtn.addEventListener('click', addPackToCart);
    }

    if (duplicatePackBtn) {
        duplicatePackBtn.addEventListener('click', duplicatePack);
    }

    if (deletePackBtn) {
        deletePackBtn.addEventListener('click', deletePack);
    }
});

// Admin Dashboard Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize admin functionality if on admin page
    if (document.getElementById('admin-login-form')) {
        initAdminLogin();
    }

    if (document.getElementById('admin-dashboard')) {
        initAdminDashboard();
    }
});

function initAdminLogin() {
    const loginForm = document.getElementById('admin-login-form');
    const loginError = document.getElementById('login-error');
    const togglePasswordBtn = document.getElementById('toggle-password');
    const passwordInput = document.getElementById('admin-password');

    // Password toggle functionality
    if (togglePasswordBtn && passwordInput) {
        togglePasswordBtn.addEventListener('click', function() {
            const isPassword = passwordInput.type === 'password';
            passwordInput.type = isPassword ? 'text' : 'password';

            // Update icon
            const icon = this.querySelector('i');
            icon.className = isPassword ? 'fas fa-eye-slash' : 'fas fa-eye';
        });
    }

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = document.getElementById('admin-email').value;
        const password = document.getElementById('admin-password').value;

        // Show loader
        showAdminLoader('Logging in...');

        // Simulate login delay (longer for slow networks)
        setTimeout(() => {
            // Check credentials
            if (email === 'admin@tastebeta.com' && password === 'Tastebeta2025') {
                isAdminLoggedIn = true;
                localStorage.setItem('admin_logged_in', 'true');
                hideAdminLoader(); // Hide loader before showing dashboard
                showAdminDashboard();
            } else {
                hideAdminLoader();
                loginError.textContent = 'Invalid email or password';
                loginError.style.display = 'block';
            }
        }, 4000); // Increased from 1500ms to 4000ms for slow networks
    });
}

function initAdminDashboard() {
    // Check if admin is logged in
    if (localStorage.getItem('admin_logged_in')) {
        // Admin is logged in, show dashboard
        isAdminLoggedIn = true;
        document.getElementById('login-container').style.display = 'none';
        document.getElementById('admin-dashboard').style.display = 'block';

        // Initialize dashboard
        displayOrders();
        updateDashboardStats();

        // Setup event listeners after a short delay to ensure DOM is ready
        setTimeout(() => {
            setupAdminEventListeners();
        }, 100);
    } else {
        // Admin is not logged in, ensure login form is visible
        document.getElementById('login-container').style.display = 'block';
        document.getElementById('admin-dashboard').style.display = 'none';
    }
}

function setupAdminEventListeners() {
    // Logout functionality
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.onclick = function() {
            showAdminLoader('Logging out...');
            setTimeout(() => {
                localStorage.removeItem('admin_logged_in');
                isAdminLoggedIn = false;
                location.reload(); // Reload to show login form
            }, 1000);
        };
    }

    // Refresh functionality
    const refreshBtn = document.getElementById('refresh-orders');
    if (refreshBtn) {
        refreshBtn.onclick = function() {
            showAdminLoader('Refreshing orders...');
            setTimeout(() => {
                loadOrders();
                displayOrders(); // Reset to show all orders
                updateDashboardStats();
                hideAdminLoader();
                showNotification('Orders refreshed!', 'success');
            }, 3000); // Increased from 1500ms to 3000ms for slow networks
        };
    }

    // Filter functionality for stat cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        card.addEventListener('click', function() {
            // Remove active class from all cards
            statCards.forEach(c => c.classList.remove('active'));

            // Add active class to clicked card
            this.classList.add('active');

            // Filter orders based on clicked card
            let filter = 'all';
            if (index === 1) { // Delivery Orders card
                filter = 'delivery';
            } else if (index === 2) { // Pickup Orders card
                filter = 'pickup';
            }
            // index 0 is Total Orders, index 3 is Revenue - both show all

            displayOrders(filter);
        });
    });
}

function showAdminDashboard() {
    document.getElementById('login-container').style.display = 'none';
    document.getElementById('admin-dashboard').style.display = 'block';

    // Initialize dashboard
    displayOrders();
    updateDashboardStats();
}

function displayOrders(filter = 'all') {
    const ordersContainer = document.getElementById('orders-container');
    const ordersHeading = document.querySelector('.orders-section h2');
    if (!ordersContainer) return;

    // Display orders with filter

    // Update heading based on filter
    if (ordersHeading) {
        switch(filter) {
            case 'pickup':
                ordersHeading.textContent = 'Pickup Orders';
                break;
            case 'delivery':
                ordersHeading.textContent = 'Delivery Orders';
                break;
            default:
                ordersHeading.textContent = 'All Orders';
        }
    }

    let filteredOrders = orders;

    // Apply filter
    if (filter === 'pickup') {
        filteredOrders = orders.filter(order => order.delivery_method === 'pickup');
    } else if (filter === 'delivery') {
        filteredOrders = orders.filter(order => order.delivery_method === 'delivery');
    }

    if (filteredOrders.length === 0) {
        const filterText = filter === 'all' ? '' : ` ${filter}`;
        ordersContainer.innerHTML = `<p style="text-align: center; color: #cccccc; padding: 2rem;">No${filterText} orders yet</p>`;
        return;
    }

    // Sort orders by date (newest first)
    const sortedOrders = filteredOrders.sort((a, b) => b.id - a.id);

    ordersContainer.innerHTML = sortedOrders.map(order => {
        const orderDate = new Date(order.id).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        return `
            <div class="order-card">
                <div class="order-header">
                    <div class="order-id">#${order.id}</div>
                    <div class="order-date">${orderDate}</div>
                </div>

                <div class="customer-info">
                    <h3>👤 Customer Information</h3>
                    <div class="customer-detail">
                        <span class="customer-label">Name:</span>
                        <span class="customer-value">${order.customer_name}</span>
                    </div>
                    <div class="customer-detail">
                        <span class="customer-label">Phone:</span>
                        <span class="customer-value">${order.phone}</span>
                    </div>
                    <div class="customer-detail">
                        <span class="customer-label">Email:</span>
                        <span class="customer-value">${order.email}</span>
                    </div>
                    <div class="customer-detail">
                        <span class="customer-label">Address:</span>
                        <span class="customer-value">${order.address || 'N/A'}</span>
                    </div>
                    <div class="customer-detail">
                        <span class="customer-label">Delivery:</span>
                        <span class="delivery-badge ${order.delivery_method}">${order.delivery_method === 'delivery' ? 'Delivery' : 'Pickup'}</span>
                    </div>
                    ${order.instructions && order.instructions !== 'None' ? `
                    <div class="customer-detail">
                        <span class="customer-label">Instructions:</span>
                        <span class="customer-value">${order.instructions}</span>
                    </div>
                    ` : ''}
                </div>

                <div class="order-items">
                    <h3>📋 Order Items</h3>
                    ${order.items.map(item => `
                        <div class="order-item">
                            <span class="item-name">${item.name}</span>
                            <span class="item-quantity">×${item.quantity}</span>
                        </div>
                        ${item.isPack ? `
                            <div class="pack-details" style="margin-left: 1rem; font-size: 0.9rem; color: #cccccc;">
                                ${item.items.map(subItem => `• ${subItem.name} × ${subItem.quantity}`).join('<br>')}
                            </div>
                        ` : ''}
                    `).join('')}
                </div>

                <div class="order-total">
                    <p><strong>Total: ₦${order.total_amount.toLocaleString()}</strong></p>
                    <small style="color: #cccccc;">Payment Ref: ${order.payment_reference}</small>
                </div>
            </div>
        `;
    }).join('');
}

function updateDashboardStats() {
    const totalOrdersElement = document.getElementById('total-orders');
    const deliveryOrdersElement = document.getElementById('delivery-orders');
    const pickupOrdersElement = document.getElementById('pickup-orders');
    const totalRevenueElement = document.getElementById('total-revenue');

    if (!totalOrdersElement || !deliveryOrdersElement || !pickupOrdersElement || !totalRevenueElement) return;

    // Calculate statistics
    const totalOrders = orders.length;
    const deliveryOrders = orders.filter(order => order.delivery_method === 'delivery').length;
    const pickupOrders = orders.filter(order => order.delivery_method === 'pickup').length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.total_amount, 0);

    // Update display
    totalOrdersElement.textContent = totalOrders;
    deliveryOrdersElement.textContent = deliveryOrders;
    pickupOrdersElement.textContent = pickupOrders;
    totalRevenueElement.textContent = `₦${totalRevenue.toLocaleString()}`;
}

// Modified payment success to save orders
function handlePaymentSuccess(paymentData, orderData) {
    // Process order data
    const deliveryMethod = orderData.delivery_method || 'pickup';
    const itemTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const packFee = cart.filter(item => item.isPack).length * 300;
    const deliveryFee = deliveryMethod === 'delivery' ? 2000 : 0;
    const finalTotal = itemTotal + packFee + deliveryFee;

    // Create order object
    const order = {
        id: Date.now(),
        customer_name: orderData.name,
        phone: orderData.phone,
        email: orderData.email,
        address: orderData.address,
        instructions: orderData.instructions || 'None',
        total_amount: finalTotal,
        payment_reference: paymentData.transaction_id || 'N/A',
        delivery_method: deliveryMethod,
        items: JSON.parse(JSON.stringify(cart)), // Deep copy cart items
        timestamp: new Date().toISOString()
    };

    // Save order to orders array
    orders.push(order);
    saveOrders();

    // Clear cart
    cart = [];
    saveCart();
    updateCartCount();

    // Show success notification and redirect to WhatsApp
    showNotification('Payment successful! Redirecting to WhatsApp...', 'success');

    // Set flag to indicate user is going to WhatsApp
    localStorage.setItem('goingToWhatsApp', 'true');

    // Automatically redirect to WhatsApp after a short delay
    setTimeout(() => {
        redirectToWhatsApp(orderData, order);
    }, 2000);
}

function checkPaymentSuccessData() {
    const paymentSuccessData = localStorage.getItem('paymentSuccessData');
    if (paymentSuccessData && window.location.pathname.includes('checkout.html')) {
        try {
            const { paymentData, orderData } = JSON.parse(paymentSuccessData);

            // Clear the payment success data
            localStorage.removeItem('paymentSuccessData');

            // Show success notification
            showNotification('Payment successful!', 'success');

            // Show thank you popup with WhatsApp button after a short delay
            setTimeout(() => {
                showThankYouAfterSuccess(orderData);
            }, 1500);

        } catch (error) {
            console.error('Error processing payment success data:', error);
            localStorage.removeItem('paymentSuccessData');
        }
    }
}

function checkPendingOrderConfirmation() {
    const pendingOrder = localStorage.getItem('pendingOrderConfirmation');
    if (pendingOrder) {
        try {
            const { orderData, order } = JSON.parse(pendingOrder);

            // Show thank you popup
            showOrderConfirmation(orderData, order);

            // Clear the pending order
            localStorage.removeItem('pendingOrderConfirmation');
        } catch (error) {
            console.error('Error processing pending order confirmation:', error);
            localStorage.removeItem('pendingOrderConfirmation');
        }
    }
}

function checkWhatsAppReturn() {
    const goingToWhatsApp = localStorage.getItem('goingToWhatsApp');
    if (goingToWhatsApp && !window.location.pathname.includes('admin.html')) {
        // User is returning from WhatsApp, show thank you popup
        localStorage.removeItem('goingToWhatsApp');
        showThankYouPopup();
        return true; // Return true to indicate popup was shown
    } else if (window.location.pathname.includes('admin.html')) {
        // Clear the WhatsApp flag when accessing admin page
        localStorage.removeItem('goingToWhatsApp');
    }
    return false; // Return false if no popup was shown
}

function showThankYouAfterSuccess(orderData) {
    // Create modal overlay
    const modal = document.createElement('div');
    modal.id = 'thank-you-success-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10001;
        animation: fadeIn 0.3s ease;
    `;

    modal.innerHTML = `
        <div style="
            background: var(--card-bg);
            padding: 2rem;
            border-radius: 20px;
            box-shadow: var(--shadow);
            border: 1px solid var(--border-color);
            max-width: 500px;
            width: 90%;
            text-align: center;
            animation: slideInUp 0.3s ease;
            position: relative;
        ">
            <div style="margin-bottom: 2rem;">
                <i class="fas fa-check-circle" style="font-size: 4rem; color: var(--accent-green); margin-bottom: 1rem;"></i>
                <h2 style="color: var(--accent-gold); margin-bottom: 1rem;">Thank you for your order!</h2>
                <p style="color: var(--text-secondary); margin-bottom: 1.5rem; line-height: 1.6; font-size: 1.1rem;">
                    Kindly confirm on WhatsApp.
                </p>
            </div>
            <button id="goto-whatsapp-success-btn" style="
                background: linear-gradient(45deg, var(--accent-orange), var(--accent-gold));
                color: var(--text-primary);
                border: none;
                padding: 1rem 2rem;
                border-radius: 50px;
                font-weight: 600;
                font-size: 1rem;
                cursor: pointer;
                transition: all 0.3s ease;
                box-shadow: 0 4px 15px rgba(255, 107, 53, 0.3);
            ">Go to WhatsApp</button>
        </div>
    `;

    document.body.appendChild(modal);

    // Add event listener to the WhatsApp button
    document.getElementById('goto-whatsapp-success-btn').addEventListener('click', function() {
        // Process the order and redirect to WhatsApp
        handlePaymentSuccess({
            transaction_id: 'FW-' + Date.now(), // Generate a fallback transaction ID
            status: 'successful',
            amount: calculateTotal(),
            currency: 'NGN'
        }, orderData);
    });
}

function showThankYouAfterClose(orderData) {
    // Create modal overlay
    const modal = document.createElement('div');
    modal.id = 'thank-you-close-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10001;
        animation: fadeIn 0.3s ease;
    `;

    modal.innerHTML = `
        <div style="
            background: var(--card-bg);
            padding: 2rem;
            border-radius: 20px;
            box-shadow: var(--shadow);
            border: 1px solid var(--border-color);
            max-width: 500px;
            width: 90%;
            text-align: center;
            animation: slideInUp 0.3s ease;
            position: relative;
        ">
            <div style="margin-bottom: 2rem;">
                <i class="fas fa-check-circle" style="font-size: 4rem; color: var(--accent-green); margin-bottom: 1rem;"></i>
                <h2 style="color: var(--accent-gold); margin-bottom: 1rem;">Thank you for your order!</h2>
                <p style="color: var(--text-secondary); margin-bottom: 1.5rem; line-height: 1.6; font-size: 1.1rem;">
                    Kindly confirm on WhatsApp.
                </p>
            </div>
            <button id="goto-whatsapp-btn" style="
                background: linear-gradient(45deg, var(--accent-orange), var(--accent-gold));
                color: var(--text-primary);
                border: none;
                padding: 1rem 2rem;
                border-radius: 50px;
                font-weight: 600;
                font-size: 1rem;
                cursor: pointer;
                transition: all 0.3s ease;
                box-shadow: 0 4px 15px rgba(255, 107, 53, 0.3);
            ">Go to WhatsApp</button>
        </div>
    `;

    document.body.appendChild(modal);

    // Add event listener to the WhatsApp button
    document.getElementById('goto-whatsapp-btn').addEventListener('click', function() {
        // Process the order and redirect to WhatsApp
        handlePaymentSuccess({
            transaction_id: 'FW-' + Date.now(), // Generate a fallback transaction ID
            status: 'successful',
            amount: calculateTotal(),
            currency: 'NGN'
        }, orderData);
    });
}

function showThankYouPopup() {
    // Create modal overlay
    const modal = document.createElement('div');
    modal.id = 'thank-you-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10001;
        animation: fadeIn 0.3s ease;
    `;

    modal.innerHTML = `
        <div style="
            background: var(--card-bg);
            padding: 2rem;
            border-radius: 20px;
            box-shadow: var(--shadow);
            border: 1px solid var(--border-color);
            max-width: 500px;
            width: 90%;
            text-align: center;
            animation: slideInUp 0.3s ease;
            position: relative;
        ">
            <div style="margin-bottom: 2rem;">
                <i class="fas fa-check-circle" style="font-size: 4rem; color: var(--accent-green); margin-bottom: 1rem;"></i>
                <h2 style="color: var(--accent-gold); margin-bottom: 1rem;">Thank you for your order!</h2>
                <p style="color: var(--text-secondary); margin-bottom: 1.5rem; line-height: 1.6; font-size: 1.1rem;">
                    Kindly confirm on WhatsApp.
                </p>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Auto-redirect to home page after 5 seconds
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 5000);
}

function showOrderConfirmation(orderData, order) {
    // Create modal overlay
    const modal = document.createElement('div');
    modal.id = 'order-confirmation-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10001;
        animation: fadeIn 0.3s ease;
    `;

    modal.innerHTML = `
        <div style="
            background: var(--card-bg);
            padding: 2rem;
            border-radius: 20px;
            box-shadow: var(--shadow);
            border: 1px solid var(--border-color);
            max-width: 500px;
            width: 90%;
            text-align: center;
            animation: slideInUp 0.3s ease;
            position: relative;
        ">
            <div style="margin-bottom: 2rem;">
                <i class="fas fa-check-circle" style="font-size: 4rem; color: var(--accent-green); margin-bottom: 1rem;"></i>
                <h2 style="color: var(--accent-gold); margin-bottom: 1rem;">Thank you for your order!</h2>
                <p style="color: var(--text-secondary); margin-bottom: 1.5rem; line-height: 1.6;">
                    Your order has been confirmed. Click the button below to continue to WhatsApp and finalize your order.
                </p>
            </div>
            <button id="confirm-whatsapp-btn" style="
                background: linear-gradient(45deg, var(--accent-orange), var(--accent-gold));
                color: var(--text-primary);
                border: none;
                padding: 1rem 2rem;
                border-radius: 50px;
                font-weight: 600;
                font-size: 1rem;
                cursor: pointer;
                transition: all 0.3s ease;
                box-shadow: 0 4px 15px rgba(255, 107, 53, 0.3);
            ">Continue to WhatsApp</button>
        </div>
    `;

    document.body.appendChild(modal);

    // Add event listener to the WhatsApp button - MANUAL ONLY
    document.getElementById('confirm-whatsapp-btn').addEventListener('click', function() {
        // Set flag to indicate user is going to WhatsApp
        localStorage.setItem('goingToWhatsApp', 'true');
        redirectToWhatsApp(orderData, order);
    });

    // NO AUTO-REDIRECT - User must manually click the button
}

function checkHomePageThankYou() {
    const homePageOrderData = localStorage.getItem('homePageOrderData');
    if (homePageOrderData && window.location.pathname.includes('index.html')) {
        try {
            const { orderData, order } = JSON.parse(homePageOrderData);

            // Clear the home page order data
            localStorage.removeItem('homePageOrderData');

            // Show thank you popup after a short delay
            setTimeout(() => {
                showHomePageThankYouPopup(orderData, order);
            }, 1000);

        } catch (error) {
            console.error('Error processing home page order data:', error);
            localStorage.removeItem('homePageOrderData');
        }
    }
}

function showHomePageThankYouPopup(orderData, order) {
    // Create modal overlay
    const modal = document.createElement('div');
    modal.id = 'home-page-thank-you-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10001;
        animation: fadeIn 0.3s ease;
    `;

    // Countdown timer
    let countdown = 10;

    modal.innerHTML = `
        <div style="
            background: var(--card-bg);
            padding: 2rem;
            border-radius: 20px;
            box-shadow: var(--shadow);
            border: 1px solid var(--border-color);
            max-width: 500px;
            width: 90%;
            text-align: center;
            animation: slideInUp 0.3s ease;
            position: relative;
        ">
            <div style="margin-bottom: 2rem;">
                <i class="fas fa-check-circle" style="font-size: 4rem; color: var(--accent-green); margin-bottom: 1rem;"></i>
                <h2 style="color: var(--accent-gold); margin-bottom: 1rem;">Thank you for your order!</h2>
                <p style="color: var(--text-secondary); margin-bottom: 1rem; line-height: 1.6; font-size: 1.1rem;">
                    Kindly please confirm on WhatsApp.
                </p>
                <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 1.5rem;">
                    This will clear in <span id="countdown-timer" style="font-weight: bold; color: var(--accent-orange);">10</span>s
                </p>
            </div>
            <button id="home-whatsapp-btn" style="
                background: linear-gradient(45deg, var(--accent-orange), var(--accent-gold));
                color: var(--text-primary);
                border: none;
                padding: 1rem 2rem;
                border-radius: 50px;
                font-weight: 600;
                font-size: 1rem;
                cursor: pointer;
                transition: all 0.3s ease;
                box-shadow: 0 4px 15px rgba(255, 107, 53, 0.3);
            ">Go to WhatsApp</button>
        </div>
    `;

    document.body.appendChild(modal);

    // Update countdown timer
    const countdownElement = document.getElementById('countdown-timer');
    const countdownInterval = setInterval(() => {
        countdown--;
        if (countdownElement) {
            countdownElement.textContent = countdown;
        }

        if (countdown <= 0) {
            clearInterval(countdownInterval);
            // Auto-redirect to WhatsApp if button not clicked
            redirectToWhatsApp(orderData, order);
            // Auto-close the modal
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }
    }, 1000);

    // Add event listener to the WhatsApp button
    document.getElementById('home-whatsapp-btn').addEventListener('click', function() {
        clearInterval(countdownInterval); // Stop countdown
        modal.parentNode.removeChild(modal); // Close modal
        redirectToWhatsApp(orderData, order); // Go to WhatsApp
    });
}
