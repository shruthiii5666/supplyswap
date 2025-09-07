// Application Data
const appData = {
  "retailers": [
    {
      "id": "R001",
      "name": "Green Valley Grocery",
      "type": "Grocery Store",
      "location": { "lat": 40.7128, "lng": -74.0060, "address": "123 Main St, New York, NY" },
      "trustScore": 4.8,
      "transactionCount": 127,
      "joinDate": "2024-03-15",
      "specialties": ["Fresh Produce", "Dairy", "Bakery"],
      "phone": "(555) 123-4567",
      "verified": true
    },
    {
      "id": "R002", 
      "name": "MediCare Pharmacy",
      "type": "Pharmacy",
      "location": { "lat": 40.7589, "lng": -73.9851, "address": "456 Health Ave, New York, NY" },
      "trustScore": 4.9,
      "transactionCount": 89,
      "joinDate": "2024-01-22",
      "specialties": ["Medicines", "Health Products", "Supplements"],
      "phone": "(555) 987-6543",
      "verified": true
    },
    {
      "id": "R003",
      "name": "Bella's Bakery",
      "type": "Bakery",
      "location": { "lat": 40.7505, "lng": -73.9934, "address": "789 Baker St, New York, NY" },
      "trustScore": 4.7,
      "transactionCount": 156,
      "joinDate": "2024-02-08",
      "specialties": ["Fresh Breads", "Pastries", "Cakes"],
      "phone": "(555) 456-7890",
      "verified": true
    }
  ],
  "inventory": [
    {
      "id": "I001",
      "retailerId": "R001",
      "productName": "Organic Avocados",
      "category": "Fresh Produce",
      "quantity": 24,
      "unit": "pieces",
      "originalPrice": 2.50,
      "discountPrice": 1.80,
      "expiryDate": "2025-09-12",
      "freshnessLevel": "Good",
      "description": "Premium organic avocados, perfect ripeness",
      "images": ["avocado1.jpg"],
      "listedDate": "2025-09-06T10:30:00Z",
      "status": "available"
    },
    {
      "id": "I002",
      "retailerId": "R002",
      "productName": "Vitamin C Tablets",
      "category": "Health Products",
      "quantity": 15,
      "unit": "bottles",
      "originalPrice": 12.99,
      "discountPrice": 9.99,
      "expiryDate": "2026-03-15",
      "freshnessLevel": "Excellent",
      "description": "100mg Vitamin C tablets, 60 count bottles",
      "images": ["vitamin-c.jpg"],
      "listedDate": "2025-09-05T14:20:00Z",
      "status": "available"
    },
    {
      "id": "I003",
      "retailerId": "R003",
      "productName": "Sourdough Bread",
      "category": "Bakery",
      "quantity": 8,
      "unit": "loaves",
      "originalPrice": 4.99,
      "discountPrice": 3.49,
      "expiryDate": "2025-09-08",
      "freshnessLevel": "Good",
      "description": "Artisan sourdough bread, baked this morning",
      "images": ["sourdough.jpg"],
      "listedDate": "2025-09-06T08:00:00Z",
      "status": "available"
    }
  ],
  "transactions": [
    {
      "id": "T001",
      "buyerId": "R002",
      "sellerId": "R001",
      "productName": "Organic Tomatoes",
      "quantity": 12,
      "price": 18.60,
      "transactionDate": "2025-09-05T16:45:00Z",
      "status": "completed",
      "hashId": "a7f2c8e9d1b4c5a8f3e6d2b9c4e7f1a5",
      "wasteReduced": 2.1,
      "carbonSaved": 3.4
    },
    {
      "id": "T002",
      "buyerId": "R003",
      "sellerId": "R002",
      "productName": "Hand Sanitizer",
      "quantity": 6,
      "price": 23.94,
      "transactionDate": "2025-09-04T11:30:00Z",
      "status": "completed",
      "hashId": "b8e3d9f0a2c5b6e9f4a7c3d0b5e8f2a6",
      "wasteReduced": 0.8,
      "carbonSaved": 1.2
    }
  ],
  "demandForecasting": {
    "weeklyTrends": [
      { "week": "Week 1", "groceryDemand": 85, "pharmacyDemand": 72, "bakeryDemand": 68 },
      { "week": "Week 2", "groceryDemand": 92, "pharmacyDemand": 78, "bakeryDemand": 74 },
      { "week": "Week 3", "groceryDemand": 88, "pharmacyDemand": 81, "bakeryDemand": 71 },
      { "week": "Week 4", "groceryDemand": 95, "pharmacyDemand": 85, "bakeryDemand": 79 }
    ],
    "seasonalPatterns": [
      { "month": "Jan", "demand": 78 },
      { "month": "Feb", "demand": 82 },
      { "month": "Mar", "demand": 88 },
      { "month": "Apr", "demand": 85 },
      { "month": "May", "demand": 91 },
      { "month": "Jun", "demand": 94 }
    ],
    "aiRecommendations": [
      {
        "category": "Fresh Produce",
        "recommendation": "Increase avocado stock by 15% due to predicted high demand this weekend",
        "confidence": 87,
        "impactFactors": ["Weather forecast shows sunny weekend", "Local food festival approaching"]
      },
      {
        "category": "Health Products",
        "recommendation": "Stock vitamin supplements before flu season peaks",
        "confidence": 92,
        "impactFactors": ["Historical flu season data", "Current health trends"]
      }
    ]
  },
  "environmentalImpact": {
    "totalWasteReduced": 847.3,
    "carbonFootprintSaved": 1284.7,
    "transactionsCompleted": 342,
    "retailersHelped": 89,
    "monthlyProgress": [
      { "month": "Jan", "waste": 121.5, "carbon": 183.2 },
      { "month": "Feb", "waste": 136.7, "carbon": 205.1 },
      { "month": "Mar", "waste": 142.8, "carbon": 214.3 },
      { "month": "Apr", "waste": 158.9, "carbon": 238.4 },
      { "month": "May", "waste": 164.2, "carbon": 246.3 },
      { "month": "Jun", "waste": 123.2, "carbon": 197.4 }
    ]
  },
  "userProfile": {
    "id": "R001",
    "name": "Green Valley Grocery",
    "role": "Small Retailer",
    "memberSince": "2024-03-15",
    "totalTransactions": 127,
    "trustScore": 4.8,
    "wasteReduced": 45.2,
    "carbonSaved": 68.7,
    "notifications": [
      { "id": "N001", "message": "New surplus avocados available 0.3 miles away", "time": "5 mins ago", "type": "opportunity" },
      { "id": "N002", "message": "Your organic tomatoes listing has 3 interested buyers", "time": "12 mins ago", "type": "interest" },
      { "id": "N003", "message": "AI recommends stocking vitamin C - demand expected to rise 15%", "time": "1 hour ago", "type": "forecast" }
    ]
  }
};

// Global state
let currentUser = null;
let currentPage = 'dashboard';
let charts = {};

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing app...');
    initializeEventListeners();
    showLoginPage();
});

// Event Listeners
function initializeEventListeners() {
    console.log('Setting up event listeners...');
    
    // Login form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            console.log('Login form submitted');
            handleLogin(e);
        });
    }
    
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', handleNavigation);
    });
    
    // Notifications
    const notificationBell = document.querySelector('.notification-bell');
    if (notificationBell) {
        notificationBell.addEventListener('click', toggleNotificationPanel);
    }
    
    // Logout
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    
    // Marketplace filters - will be set up when marketplace loads
    
    // Add inventory
    const addInventoryBtn = document.getElementById('add-inventory-btn');
    if (addInventoryBtn) {
        addInventoryBtn.addEventListener('click', showAddInventoryModal);
    }
    
    const addInventoryForm = document.getElementById('add-inventory-form');
    if (addInventoryForm) {
        addInventoryForm.addEventListener('submit', handleAddInventory);
    }
    
    // Modal close buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', closeModal);
    });
    
    // Register link
    const registerLink = document.getElementById('register-link');
    if (registerLink) {
        registerLink.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Registration feature would be implemented here. For demo purposes, use the login form with any values.');
        });
    }
    
    // Global click handler
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeModal();
        }
        
        const notificationPanel = document.getElementById('notification-panel');
        const notificationBell = document.querySelector('.notification-bell');
        
        if (notificationPanel && notificationBell && 
            !notificationPanel.contains(e.target) && 
            !notificationBell.contains(e.target)) {
            notificationPanel.classList.add('hidden');
        }
    });
    
    console.log('Event listeners set up complete');
}

// Authentication
function handleLogin(e) {
    e.preventDefault();
    console.log('Handling login...');
    
    const retailerType = document.getElementById('retailer-type').value;
    const businessName = document.getElementById('business-name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    console.log('Form values:', { retailerType, businessName, email, password });
    
    // Basic validation
    if (!retailerType) {
        alert('Please select your retailer type');
        return;
    }
    
    if (!businessName.trim()) {
        alert('Please enter your business name');
        return;
    }
    
    if (!email.trim()) {
        alert('Please enter your email');
        return;
    }
    
    if (!password.trim()) {
        alert('Please enter your password');
        return;
    }
    
    // Create user profile
    currentUser = {
        name: businessName,
        type: retailerType,
        email: email,
        id: 'R001' // Default to current user for demo
    };
    
    console.log('User created:', currentUser);
    
    showApp();
    loadDashboard();
}

function handleLogout() {
    currentUser = null;
    currentPage = 'dashboard';
    showLoginPage();
}

function showLoginPage() {
    const loginPage = document.getElementById('login-page');
    const app = document.getElementById('app');
    
    if (loginPage && app) {
        loginPage.classList.add('active');
        app.classList.add('hidden');
        
        // Reset form
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.reset();
        }
    }
}

function showApp() {
    const loginPage = document.getElementById('login-page');
    const app = document.getElementById('app');
    const userName = document.getElementById('user-name');
    
    if (loginPage && app) {
        loginPage.classList.remove('active');
        app.classList.remove('hidden');
        
        if (userName && currentUser) {
            userName.textContent = currentUser.name;
        }
    }
    
    // Set up marketplace filters now that app is loaded
    setupMarketplaceFilters();
}

function setupMarketplaceFilters() {
    const searchBtn = document.getElementById('search-btn');
    const categoryFilter = document.getElementById('category-filter');
    const freshnessFilter = document.getElementById('freshness-filter');
    const searchInput = document.getElementById('search-input');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', filterInventory);
    }
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterInventory);
    }
    if (freshnessFilter) {
        freshnessFilter.addEventListener('change', filterInventory);
    }
    if (searchInput) {
        searchInput.addEventListener('input', filterInventory);
    }
}

// Navigation
function handleNavigation(e) {
    e.preventDefault();
    const page = e.target.dataset.page;
    
    if (!page) return;
    
    console.log('Navigating to page:', page);
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    e.target.classList.add('active');
    
    // Show page content
    document.querySelectorAll('.page-content').forEach(content => {
        content.classList.remove('active');
    });
    
    const targetPage = document.getElementById(`${page}-page`);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    currentPage = page;
    
    // Load page-specific content
    switch(page) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'marketplace':
            loadMarketplace();
            break;
        case 'forecasting':
            loadForecasting();
            break;
        case 'inventory':
            loadMyInventory();
            break;
        case 'transactions':
            loadTransactions();
            break;
        case 'impact':
            loadEnvironmentalImpact();
            break;
        case 'network':
            loadNetwork();
            break;
    }
}

// Dashboard
function loadDashboard() {
    console.log('Loading dashboard...');
    loadDashboardMetrics();
    loadAIInsights();
    loadRecentActivity();
    loadNotifications();
}

function loadDashboardMetrics() {
    const availableItems = document.getElementById('available-items');
    const totalTransactions = document.getElementById('total-transactions');
    const wasteReduced = document.getElementById('waste-reduced');
    const trustScore = document.getElementById('trust-score');
    
    if (availableItems) availableItems.textContent = appData.inventory.length;
    if (totalTransactions) totalTransactions.textContent = appData.userProfile.totalTransactions;
    if (wasteReduced) wasteReduced.textContent = `${appData.userProfile.wasteReduced}kg`;
    if (trustScore) trustScore.textContent = appData.userProfile.trustScore;
}

function loadAIInsights() {
    const container = document.getElementById('ai-insights');
    if (!container) return;
    
    container.innerHTML = '';
    
    appData.demandForecasting.aiRecommendations.forEach(insight => {
        const insightCard = document.createElement('div');
        insightCard.className = 'insight-card';
        
        insightCard.innerHTML = `
            <div class="insight-header">
                <span class="insight-category">${insight.category}</span>
                <span class="confidence-badge">${insight.confidence}% Confidence</span>
            </div>
            <div class="insight-recommendation">${insight.recommendation}</div>
            <div class="impact-factors">
                ${insight.impactFactors.map(factor => `<span class="impact-factor">${factor}</span>`).join('')}
            </div>
        `;
        
        container.appendChild(insightCard);
    });
}

function loadRecentActivity() {
    const container = document.getElementById('recent-activity');
    if (!container) return;
    
    container.innerHTML = '';
    
    const activities = [
        { icon: '🛒', title: 'Purchase completed: Hand Sanitizer', time: '2 hours ago' },
        { icon: '📦', title: 'New listing: Organic Avocados', time: '4 hours ago' },
        { icon: '💰', title: 'Sold: Organic Tomatoes', time: '1 day ago' }
    ];
    
    activities.forEach(activity => {
        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        
        activityItem.innerHTML = `
            <div class="activity-icon">${activity.icon}</div>
            <div class="activity-content">
                <div class="activity-title">${activity.title}</div>
                <div class="activity-time">${activity.time}</div>
            </div>
        `;
        
        container.appendChild(activityItem);
    });
}

function loadNotifications() {
    const container = document.getElementById('notifications-list');
    if (!container) return;
    
    container.innerHTML = '';
    
    appData.userProfile.notifications.forEach(notification => {
        const notificationItem = document.createElement('div');
        notificationItem.className = `notification-item ${notification.type}`;
        
        notificationItem.innerHTML = `
            <div class="notification-message">${notification.message}</div>
            <div class="notification-time">${notification.time}</div>
        `;
        
        container.appendChild(notificationItem);
    });
}

function toggleNotificationPanel() {
    const notificationPanel = document.getElementById('notification-panel');
    if (notificationPanel) {
        notificationPanel.classList.toggle('hidden');
    }
}

// Marketplace
function loadMarketplace() {
    console.log('Loading marketplace...');
    renderInventoryGrid(appData.inventory);
}

function renderInventoryGrid(inventory) {
    const container = document.getElementById('inventory-grid');
    if (!container) return;
    
    container.innerHTML = '';
    
    inventory.forEach(item => {
        const retailer = appData.retailers.find(r => r.id === item.retailerId);
        const distance = (Math.random() * 2 + 0.1).toFixed(1); // Simulate distance
        
        const itemCard = document.createElement('div');
        itemCard.className = 'inventory-item';
        
        itemCard.innerHTML = `
            <div class="retailer-info">
                <span class="retailer-name">${retailer ? retailer.name : 'Unknown Retailer'}</span>
                <span class="retailer-distance">${distance} miles away</span>
            </div>
            <div class="item-header">
                <h3 class="item-title">${item.productName}</h3>
                <span class="freshness-badge freshness-${item.freshnessLevel.toLowerCase()}">${item.freshnessLevel}</span>
            </div>
            <div class="item-description">${item.description}</div>
            <div class="item-details">
                <div class="item-detail">
                    <span>Category:</span>
                    <span>${item.category}</span>
                </div>
                <div class="item-detail">
                    <span>Quantity:</span>
                    <span>${item.quantity} ${item.unit}</span>
                </div>
                <div class="item-detail">
                    <span>Expires:</span>
                    <span>${new Date(item.expiryDate).toLocaleDateString()}</span>
                </div>
            </div>
            <div class="item-pricing">
                <span class="original-price">$${item.originalPrice.toFixed(2)}</span>
                <span class="discount-price">$${item.discountPrice.toFixed(2)}</span>
            </div>
            <div class="item-actions">
                <button class="btn btn--primary btn--sm" onclick="requestItem('${item.id}')">Request Item</button>
                <button class="btn btn--outline btn--sm" onclick="makeOffer('${item.id}')">Make Offer</button>
            </div>
        `;
        
        container.appendChild(itemCard);
    });
}

function filterInventory() {
    const categoryFilter = document.getElementById('category-filter');
    const freshnessFilter = document.getElementById('freshness-filter');
    const searchInput = document.getElementById('search-input');
    
    if (!categoryFilter || !freshnessFilter || !searchInput) return;
    
    const category = categoryFilter.value;
    const freshness = freshnessFilter.value;
    const search = searchInput.value.toLowerCase();
    
    let filtered = appData.inventory.filter(item => {
        const matchesCategory = !category || item.category === category;
        const matchesFreshness = !freshness || item.freshnessLevel === freshness;
        const matchesSearch = !search || 
            item.productName.toLowerCase().includes(search) ||
            item.description.toLowerCase().includes(search);
        
        return matchesCategory && matchesFreshness && matchesSearch;
    });
    
    renderInventoryGrid(filtered);
}

function requestItem(itemId) {
    alert(`Item request sent! The retailer will be notified of your interest.`);
    updateNotificationCount();
}

function makeOffer(itemId) {
    const offer = prompt('Enter your offer amount:');
    if (offer && !isNaN(offer)) {
        alert(`Offer of $${parseFloat(offer).toFixed(2)} submitted! The retailer will review your offer.`);
        updateNotificationCount();
    }
}

function updateNotificationCount() {
    const count = document.querySelector('.notification-count');
    if (count) {
        const currentCount = parseInt(count.textContent);
        count.textContent = currentCount + 1;
    }
}

// AI Forecasting
function loadForecasting() {
    console.log('Loading forecasting...');
    // Delay chart creation to ensure DOM is ready
    setTimeout(() => {
        createDemandChart();
        createSeasonalChart();
        loadForecastingRecommendations();
    }, 100);
}

function createDemandChart() {
    const canvas = document.getElementById('demand-chart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    if (charts.demandChart) {
        charts.demandChart.destroy();
    }
    
    charts.demandChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: appData.demandForecasting.weeklyTrends.map(d => d.week),
            datasets: [
                {
                    label: 'Grocery Demand',
                    data: appData.demandForecasting.weeklyTrends.map(d => d.groceryDemand),
                    backgroundColor: '#1FB8CD',
                    borderColor: '#1FB8CD',
                    fill: false
                },
                {
                    label: 'Pharmacy Demand',
                    data: appData.demandForecasting.weeklyTrends.map(d => d.pharmacyDemand),
                    backgroundColor: '#FFC185',
                    borderColor: '#FFC185',
                    fill: false
                },
                {
                    label: 'Bakery Demand',
                    data: appData.demandForecasting.weeklyTrends.map(d => d.bakeryDemand),
                    backgroundColor: '#B4413C',
                    borderColor: '#B4413C',
                    fill: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Demand Index'
                    }
                }
            }
        }
    });
}

function createSeasonalChart() {
    const canvas = document.getElementById('seasonal-chart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    if (charts.seasonalChart) {
        charts.seasonalChart.destroy();
    }
    
    charts.seasonalChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: appData.demandForecasting.seasonalPatterns.map(d => d.month),
            datasets: [{
                label: 'Seasonal Demand',
                data: appData.demandForecasting.seasonalPatterns.map(d => d.demand),
                backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Demand Index'
                    }
                }
            }
        }
    });
}

function loadForecastingRecommendations() {
    const container = document.getElementById('forecasting-recommendations');
    if (!container) return;
    
    container.innerHTML = '';
    
    appData.demandForecasting.aiRecommendations.forEach(rec => {
        const recCard = document.createElement('div');
        recCard.className = 'insight-card';
        
        recCard.innerHTML = `
            <div class="insight-header">
                <span class="insight-category">${rec.category}</span>
                <span class="confidence-badge">${rec.confidence}% Confidence</span>
            </div>
            <div class="insight-recommendation">${rec.recommendation}</div>
            <div class="impact-factors">
                ${rec.impactFactors.map(factor => `<span class="impact-factor">${factor}</span>`).join('')}
            </div>
        `;
        
        container.appendChild(recCard);
    });
}

// My Inventory
function loadMyInventory() {
    console.log('Loading my inventory...');
    const userInventory = appData.inventory.filter(item => item.retailerId === appData.userProfile.id);
    renderMyInventoryGrid(userInventory);
}

function renderMyInventoryGrid(inventory) {
    const container = document.getElementById('my-inventory-grid');
    if (!container) return;
    
    container.innerHTML = '';
    
    inventory.forEach(item => {
        const itemCard = document.createElement('div');
        itemCard.className = 'inventory-item';
        
        itemCard.innerHTML = `
            <div class="item-header">
                <h3 class="item-title">${item.productName}</h3>
                <span class="freshness-badge freshness-${item.freshnessLevel.toLowerCase()}">${item.freshnessLevel}</span>
            </div>
            <div class="item-description">${item.description}</div>
            <div class="item-details">
                <div class="item-detail">
                    <span>Category:</span>
                    <span>${item.category}</span>
                </div>
                <div class="item-detail">
                    <span>Quantity:</span>
                    <span>${item.quantity} ${item.unit}</span>
                </div>
                <div class="item-detail">
                    <span>Listed:</span>
                    <span>${new Date(item.listedDate).toLocaleDateString()}</span>
                </div>
            </div>
            <div class="item-pricing">
                <span class="original-price">$${item.originalPrice.toFixed(2)}</span>
                <span class="discount-price">$${item.discountPrice.toFixed(2)}</span>
            </div>
            <div class="item-actions">
                <button class="btn btn--secondary btn--sm" onclick="editItem('${item.id}')">Edit</button>
                <button class="btn btn--outline btn--sm" onclick="removeItem('${item.id}')">Remove</button>
            </div>
        `;
        
        container.appendChild(itemCard);
    });
}

function showAddInventoryModal() {
    const modal = document.getElementById('add-inventory-modal');
    if (modal) {
        modal.classList.remove('hidden');
    }
}

function handleAddInventory(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    const newItem = {
        id: `I${Date.now()}`,
        retailerId: appData.userProfile.id,
        productName: formData.get('productName'),
        category: formData.get('category'),
        quantity: parseInt(formData.get('quantity')),
        unit: 'pieces',
        originalPrice: parseFloat(formData.get('originalPrice')),
        discountPrice: parseFloat(formData.get('discountPrice')),
        expiryDate: formData.get('expiryDate'),
        freshnessLevel: 'Good',
        description: `Fresh ${formData.get('productName')}`,
        listedDate: new Date().toISOString(),
        status: 'available'
    };
    
    appData.inventory.push(newItem);
    closeModal();
    loadMyInventory();
    alert('Inventory item added successfully!');
}

function editItem(itemId) {
    alert('Edit functionality would open a modal with pre-filled form');
}

function removeItem(itemId) {
    if (confirm('Are you sure you want to remove this item?')) {
        const index = appData.inventory.findIndex(item => item.id === itemId);
        if (index > -1) {
            appData.inventory.splice(index, 1);
            loadMyInventory();
            alert('Item removed successfully!');
        }
    }
}

// Transactions
function loadTransactions() {
    console.log('Loading transactions...');
    const container = document.getElementById('transactions-list');
    if (!container) return;
    
    container.innerHTML = '';
    
    appData.transactions.forEach(transaction => {
        const buyer = appData.retailers.find(r => r.id === transaction.buyerId);
        const seller = appData.retailers.find(r => r.id === transaction.sellerId);
        
        const transactionItem = document.createElement('div');
        transactionItem.className = 'transaction-item';
        
        transactionItem.innerHTML = `
            <div class="transaction-header">
                <span class="transaction-id">Transaction ID: ${transaction.id}</span>
                <span class="transaction-status">${transaction.status}</span>
            </div>
            <div class="transaction-details">
                <div class="transaction-detail">
                    <h4>Product</h4>
                    <p>${transaction.productName}</p>
                </div>
                <div class="transaction-detail">
                    <h4>Quantity</h4>
                    <p>${transaction.quantity}</p>
                </div>
                <div class="transaction-detail">
                    <h4>Price</h4>
                    <p>$${transaction.price.toFixed(2)}</p>
                </div>
                <div class="transaction-detail">
                    <h4>Date</h4>
                    <p>${new Date(transaction.transactionDate).toLocaleDateString()}</p>
                </div>
                <div class="transaction-detail">
                    <h4>Buyer</h4>
                    <p>${buyer ? buyer.name : 'Unknown'}</p>
                </div>
                <div class="transaction-detail">
                    <h4>Seller</h4>
                    <p>${seller ? seller.name : 'Unknown'}</p>
                </div>
            </div>
            <div class="hash-verification">
                <strong>Hash Verification:</strong> ${transaction.hashId}
            </div>
        `;
        
        container.appendChild(transactionItem);
    });
}

// Environmental Impact
function loadEnvironmentalImpact() {
    console.log('Loading environmental impact...');
    setTimeout(() => {
        createImpactChart();
    }, 100);
}

function createImpactChart() {
    const canvas = document.getElementById('impact-chart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    if (charts.impactChart) {
        charts.impactChart.destroy();
    }
    
    charts.impactChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: appData.environmentalImpact.monthlyProgress.map(d => d.month),
            datasets: [
                {
                    label: 'Waste Reduced (kg)',
                    data: appData.environmentalImpact.monthlyProgress.map(d => d.waste),
                    backgroundColor: '#1FB8CD',
                    yAxisID: 'y'
                },
                {
                    label: 'Carbon Saved (kg)',
                    data: appData.environmentalImpact.monthlyProgress.map(d => d.carbon),
                    backgroundColor: '#FFC185',
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top'
                }
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: {
                        display: true,
                        text: 'Waste Reduced (kg)'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Carbon Saved (kg)'
                    },
                    grid: {
                        drawOnChartArea: false,
                    },
                }
            }
        }
    });
}

// Network
function loadNetwork() {
    console.log('Loading network...');
    const container = document.getElementById('network-grid');
    if (!container) return;
    
    container.innerHTML = '';
    
    appData.retailers.forEach(retailer => {
        const retailerCard = document.createElement('div');
        retailerCard.className = 'retailer-card';
        
        const distance = (Math.random() * 2 + 0.1).toFixed(1);
        
        retailerCard.innerHTML = `
            <div class="retailer-header">
                <div>
                    <h3 class="retailer-title">${retailer.name}</h3>
                    <p class="retailer-type">${retailer.type}</p>
                </div>
                ${retailer.verified ? '<span class="verified-badge">✓ Verified</span>' : ''}
            </div>
            <div class="retailer-stats">
                <div class="stat">
                    <h4>${retailer.trustScore}</h4>
                    <p>Trust Score</p>
                </div>
                <div class="stat">
                    <h4>${retailer.transactionCount}</h4>
                    <p>Transactions</p>
                </div>
                <div class="stat">
                    <h4>${distance}mi</h4>
                    <p>Distance</p>
                </div>
            </div>
            <div class="retailer-specialties">
                <strong>Specialties:</strong>
                <div class="specialties-list">
                    ${retailer.specialties.map(specialty => `<span class="specialty-tag">${specialty}</span>`).join('')}
                </div>
            </div>
            <div class="retailer-actions">
                <button class="btn btn--primary btn--sm" onclick="contactRetailer('${retailer.id}')">Contact</button>
                <button class="btn btn--outline btn--sm" onclick="viewProfile('${retailer.id}')">View Profile</button>
            </div>
        `;
        
        container.appendChild(retailerCard);
    });
}

function contactRetailer(retailerId) {
    const retailer = appData.retailers.find(r => r.id === retailerId);
    if (retailer) {
        alert(`Contacting ${retailer.name} at ${retailer.phone}`);
    }
}

function viewProfile(retailerId) {
    const retailer = appData.retailers.find(r => r.id === retailerId);
    if (retailer) {
        alert(`Viewing profile for ${retailer.name}\nMember since: ${retailer.joinDate}\nLocation: ${retailer.location.address}`);
    }
}

// Modal Management
function closeModal() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.add('hidden');
    });
}

// Real-time updates simulation
function startRealTimeUpdates() {
    // Simulate inventory updates every 30 seconds
    setInterval(() => {
        if (currentPage === 'marketplace') {
            const randomItem = appData.inventory[Math.floor(Math.random() * appData.inventory.length)];
            if (randomItem && randomItem.quantity > 1) {
                randomItem.quantity = Math.max(1, randomItem.quantity - Math.floor(Math.random() * 3));
                renderInventoryGrid(appData.inventory);
            }
        }
    }, 30000);
    
    // Simulate new notifications every minute
    setInterval(() => {
        if (Math.random() > 0.7) { // 30% chance
            updateNotificationCount();
        }
    }, 60000);
}

// Start real-time updates when app loads
setTimeout(startRealTimeUpdates, 2000);