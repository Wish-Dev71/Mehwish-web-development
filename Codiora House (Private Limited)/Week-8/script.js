// ================= MOCK DATA REPOSITORY =================
const servicesData = [
    {
        id: 1,
        title: "Full-Stack Responsive Web Application",
        category: "Web Development",
        price: 350,
        rating: 4.9,
        reviews: 28,
        freelancer: "Ali Raza",
        avatar: "https://i.pravatar.cc/100?img=12",
        image: "https://picsum.photos/400/250?random=1",
        description: "Complete modern web app built using HTML5, CSS3, JavaScript, and Node backend integrations."
    },
    {
        id: 2,
        title: "Modern UI/UX Dashboard Design in Figma",
        category: "UI/UX Design",
        price: 200,
        rating: 4.8,
        reviews: 42,
        freelancer: "Sara Khan",
        avatar: "https://i.pravatar.cc/100?img=5",
        image: "https://picsum.photos/400/250?random=2",
        description: "Pixel-perfect mobile & desktop user interfaces with comprehensive design systems."
    },
    {
        id: 3,
        title: "Cross-Platform Mobile App (React Native)",
        category: "Mobile Apps",
        price: 500,
        rating: 4.7,
        reviews: 19,
        freelancer: "Hamza Ahmed",
        avatar: "https://i.pravatar.cc/100?img=11",
        image: "https://picsum.photos/400/250?random=3",
        description: "High performance iOS and Android app development tailored for startups."
    },
    {
        id: 4,
        title: "SEO & Digital Growth Marketing Campaign",
        category: "Digital Marketing",
        price: 150,
        rating: 4.6,
        reviews: 15,
        freelancer: "Ayesha Malik",
        avatar: "https://i.pravatar.cc/100?img=9",
        image: "https://picsum.photos/400/250?random=4",
        description: "Complete organic traffic growth strategy with technical SEO audits."
    }
];

const jobsData = [
    {
        id: 101,
        title: "Looking for Frontend Developer to Refactor SPA",
        category: "Web Development",
        budget: 400,
        proposals: 8,
        description: "We need an expert to clean up modular JS and build responsive CSS layouts."
    },
    {
        id: 102,
        title: "Mobile App Wireframe & Design System Needed",
        category: "UI/UX Design",
        budget: 250,
        proposals: 5,
        description: "Design 10 screens for a modern fitness tracking application."
    }
];

let favorites = [];

// ================= INITIALIZATION & ROUTING =================
document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    renderFeaturedServices();
    renderMarketplaceServices(servicesData);
    renderJobs();
    initFilters();
    initModals();
    initDashboardTabs();
    initChat();
});

// Single Page Application (SPA) View Router
function navigateTo(pageId) {
    document.querySelectorAll(".page-view").forEach(page => page.classList.remove("active"));
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add("active");
        window.scrollTo(0, 0);
    }

    document.querySelectorAll(".nav-link").forEach(link => {
        if (link.getAttribute("data-target") === pageId) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
}

function initNavigation() {
    document.querySelectorAll("[data-target]").forEach(element => {
        element.addEventListener("click", (e) => {
            e.preventDefault();
            const target = element.getAttribute("data-target");
            navigateTo(target);
        });
    });

    // Mobile Hamburger
    const hamburger = document.getElementById("hamburger-btn");
    const navLinks = document.getElementById("nav-menu");
    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("mobile-active");
    });

    // Notifications toggle
    const notifBtn = document.getElementById("notifications-btn");
    const notifPopover = document.getElementById("notifications-popover");
    notifBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        notifPopover.classList.toggle("hidden");
    });

    document.addEventListener("click", () => {
        notifPopover.classList.add("hidden");
    });
}

// ================= RENDER FUNCTIONS =================
function renderFeaturedServices() {
    const container = document.getElementById("home-featured-services");
    container.innerHTML = servicesData.slice(0, 3).map(service => createServiceCard(service)).join('');
    bindCardEvents();
}

function renderMarketplaceServices(data) {
    const container = document.getElementById("marketplace-services-grid");
    const emptyState = document.getElementById("no-services-found");
    const countDisplay = document.getElementById("results-count");

    if (data.length === 0) {
        container.innerHTML = "";
        emptyState.classList.remove("hidden");
        countDisplay.textContent = "0 services found";
        return;
    }

    emptyState.classList.add("hidden");
    countDisplay.textContent = `Showing ${data.length} services`;
    container.innerHTML = data.map(service => createServiceCard(service)).join('');
    bindCardEvents();
}

function createServiceCard(service) {
    const isFav = favorites.includes(service.id);
    return `
        <div class="card" data-id="${service.id}">
            <img src="${service.image}" alt="${service.title}" class="card-img">
            <div class="card-body">
                <div class="card-freelancer">
                    <img src="${service.avatar}" alt="${service.freelancer}">
                    <span>${service.freelancer}</span>
                </div>
                <h4 class="card-title">${service.title}</h4>
                <div class="card-footer">
                    <span class="card-price">$${service.price}</span>
                    <div>
                        <button class="icon-btn fav-card-btn ${isFav ? 'fav-active' : ''}" data-fav-id="${service.id}">
                            <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart" style="color: ${isFav ? '#ef4444' : 'inherit'}"></i>
                        </button>
                        <button class="btn btn-outline view-details-btn" data-id="${service.id}">View</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderJobs() {
    const container = document.getElementById("jobs-list-container");
    container.innerHTML = jobsData.map(job => `
        <div class="card" style="margin-bottom: 1rem; padding: 1.2rem;">
            <div style="display: flex; justify-content: space-between;">
                <h3>${job.title}</h3>
                <span class="card-price">$${job.budget}</span>
            </div>
            <p style="color: var(--text-muted); margin: 0.5rem 0;">${job.description}</p>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1rem;">
                <small>${job.proposals} proposals received</small>
                <button class="btn btn-primary submit-proposal-btn" data-job="${job.title}">Submit Proposal</button>
            </div>
        </div>
    `).join('');

    document.querySelectorAll(".submit-proposal-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            showToast(`Proposal submission opened for "${btn.getAttribute("data-job")}"!`);
        });
    });
}

// ================= INTERACTION & FILTERS =================
function bindCardEvents() {
    document.querySelectorAll(".view-details-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = parseInt(btn.getAttribute("data-id"));
            openServiceDetails(id);
        });
    });

    document.querySelectorAll(".fav-card-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = parseInt(btn.getAttribute("data-fav-id"));
            toggleFavorite(id);
        });
    });
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(favId => favId !== id);
        showToast("Removed from favorites");
    } else {
        favorites.push(id);
        showToast("Added to favorites!");
    }
    document.getElementById("fav-count").textContent = favorites.length;
    renderMarketplaceServices(servicesData);
}

function initFilters() {
    const categoryFilter = document.getElementById("filter-category");
    const priceFilter = document.getElementById("filter-price");
    const ratingFilter = document.getElementById("filter-rating");
    const searchInput = document.getElementById("marketplace-search");
    const priceValDisplay = document.getElementById("price-val");
    const resetBtn = document.getElementById("reset-filters-btn");

    function applyFilters() {
        const selectedCat = categoryFilter.value;
        const maxPrice = parseFloat(priceFilter.value);
        const minRating = parseFloat(ratingFilter.value);
        const query = searchInput.value.toLowerCase().trim();

        priceValDisplay.textContent = maxPrice;

        const filtered = servicesData.filter(item => {
            const matchesCat = selectedCat === "all" || item.category === selectedCat;
            const matchesPrice = item.price <= maxPrice;
            const matchesRating = item.rating >= minRating;
            const matchesQuery = item.title.toLowerCase().includes(query) || item.description.toLowerCase().includes(query);

            return matchesCat && matchesPrice && matchesRating && matchesQuery;
        });

        renderMarketplaceServices(filtered);
    }

    categoryFilter.addEventListener("change", applyFilters);
    priceFilter.addEventListener("input", applyFilters);
    ratingFilter.addEventListener("change", applyFilters);
    searchInput.addEventListener("input", applyFilters);

    resetBtn.addEventListener("click", () => {
        categoryFilter.value = "all";
        priceFilter.value = 1000;
        ratingFilter.value = "0";
        searchInput.value = "";
        applyFilters();
    });
}

function openServiceDetails(id) {
    const item = servicesData.find(s => s.id === id);
    if (!item) return;

    const detailsContainer = document.getElementById("details-view-container");
    detailsContainer.innerHTML = `
        <div style="flex: 2;">
            <h2>${item.title}</h2>
            <img src="${item.image}" alt="${item.title}" style="width: 100%; height: 320px; object-fit: cover; border-radius: var(--radius); margin: 1rem 0;">
            <h3>Service Overview</h3>
            <p style="margin-top: 0.5rem; color: var(--text-muted);">${item.description}</p>
        </div>
        <div style="flex: 1; background: white; padding: 1.5rem; border-radius: var(--radius); border: 1px solid var(--border-color); height: fit-content;">
            <div style="display: flex; align-items: center; gap: 0.8rem; margin-bottom: 1rem;">
                <img src="${item.avatar}" style="width: 45px; height: 45px; border-radius: 50%;">
                <div>
                    <h4>${item.freelancer}</h4>
                    <small>Rating: ${item.rating} ★ (${item.reviews} reviews)</small>
                </div>
            </div>
            <h2 class="card-price" style="font-size: 1.8rem; margin-bottom: 1rem;">$${item.price}</h2>
            <button class="btn btn-primary" id="order-now-btn" style="width: 100%; padding: 0.8rem;">Order Service Now</button>
        </div>
    `;

    document.getElementById("order-now-btn").addEventListener("click", () => {
        showToast("Order placed successfully!");
    });

    navigateTo("service-details-page");
}

document.getElementById("back-to-market-btn").addEventListener("click", () => {
    navigateTo("marketplace-page");
});

// ================= MODALS & FORM HANDLING =================
function initModals() {
    // Login Modal
    const loginModal = document.getElementById("login-modal");
    document.getElementById("login-modal-btn").addEventListener("click", () => loginModal.classList.remove("hidden"));
    document.getElementById("close-login-modal").addEventListener("click", () => loginModal.classList.add("hidden"));
    document.getElementById("login-form").addEventListener("submit", (e) => {
        e.preventDefault();
        loginModal.classList.add("hidden");
        showToast("Logged in successfully!");
    });

    // Post Job Modal
    const jobModal = document.getElementById("post-job-modal");
    const openJobBtn = document.getElementById("open-post-job-modal");
    const navJobBtn = document.getElementById("post-job-nav-btn");

    if (openJobBtn) openJobBtn.addEventListener("click", () => jobModal.classList.remove("hidden"));
    if (navJobBtn) navJobBtn.addEventListener("click", () => jobModal.classList.remove("hidden"));
    document.getElementById("close-post-job-modal").addEventListener("click", () => jobModal.classList.add("hidden"));

    document.getElementById("post-job-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const title = document.getElementById("job-title-input").value;
        const category = document.getElementById("job-cat-input").value;
        const budget = document.getElementById("job-budget-input").value;
        const description = document.getElementById("job-desc-input").value;

        jobsData.unshift({
            id: Date.now(),
            title, category, budget: parseFloat(budget), proposals: 0, description
        });

        renderJobs();
        jobModal.classList.add("hidden");
        e.target.reset();
        showToast("New job posted successfully!");
    });
}

// ================= DASHBOARD TABS & CHAT =================
function initDashboardTabs() {
    const tabBtns = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            tabBtns.forEach(b => b.classList.remove("active"));
            tabContents.forEach(c => c.classList.remove("active"));

            btn.classList.add("active");
            document.getElementById(btn.getAttribute("data-tab")).classList.add("active");
        });
    });
}

function initChat() {
    const sendBtn = document.getElementById("send-msg-btn");
    const chatInput = document.getElementById("chat-input");
    const chatMessages = document.getElementById("chat-messages");

    function sendMessage() {
        const text = chatInput.value.trim();
        if (!text) return;

        const msgDiv = document.createElement("div");
        msgDiv.className = "msg msg-sent";
        msgDiv.textContent = text;
        chatMessages.appendChild(msgDiv);
        chatInput.value = "";
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    sendBtn.addEventListener("click", sendMessage);
    chatInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") sendMessage();
    });
}

// ================= UTILITY: TOAST NOTIFICATIONS =================
function showToast(message) {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}