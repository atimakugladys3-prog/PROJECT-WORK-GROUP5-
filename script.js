
let listings = [
    {
        id: 1,
        type: 'offer',
        title: 'Professional Headshot Photography',
        category: 'design',
        description: 'I can take professional headshots for LinkedIn profiles, portfolios, or personal use. Have professional camera equipment and lighting setup.',
        contact: 'lydia.photo@muni.ac.ug',
        date: '2025-11-05',
        userId: 'lydia123'
    },
    {
        id: 2,
        type: 'need',
        title: 'Resume Writing and Editing Help',
        category: 'writing',
        description: 'Looking for someone to help me write and edit my resume for internship applications. Need guidance on formatting and content.',
        contact: 'lydia.photo@muni.ac.ug',
        date: '2025-11-05',
        userId: 'lydia123'
    },
    {
        id: 3,
        type: 'offer',
        title: 'Python Programming Tutoring',
        category: 'tutoring',
        description: 'I can help with Python programming concepts, data structures, and project guidance. Available weekends.',
        contact: 'john.doe@muni.ac.ug',
        date: '2025-11-06'
    },
    {
        id: 4,
        type: 'need',
        title: 'Spanish Language Practice Partner',
        category: 'language',
        description: 'Looking for a native Spanish speaker to practice conversation with. Can offer English practice in return.',
        contact: 'maria.g@muni.ac.ug',
        date: '2025-11-07'
    },
    {
        id: 5,
        type: 'offer',
        title: 'Web Design and Development',
        category: 'tech',
        description: 'Experienced in HTML, CSS, JavaScript. Can help with website projects, portfolio sites, or design feedback.',
        contact: 'alex.dev@muni.ac.ug',
        date: '2025-11-04'
    },
    {
        id: 6,
        type: 'need',
        title: 'Statistics Homework Help',
        category: 'tutoring',
        description: 'Need help with statistics problems and concepts. Can offer graphic design skills in exchange.',
        contact: 'sarah.m@muni.ac.ug',
        date: '2025-11-08'
    }
];

// User profile with Lydia's data from the user journey
let userProfile = {
    name: 'Lydia Chen',
    reputation: 42,
    offers: 1,
    requests: 1,
    exchanges: 3,
    listings: [1, 2], // Lydia's listings (photography offer and resume help request)
    userId: 'lydia123'
};

// DOM Elements
const listingsGrid = document.getElementById('listingsGrid');
const userListings = document.getElementById('userListings');
const listingForm = document.getElementById('listingForm');
const contactModal = document.getElementById('contactModal');
const contactInfo = document.getElementById('contactInfo');
const contactForm = document.getElementById('contactForm');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    loadListings();
    updateProfileStats();
    setupEventListeners();
    showSection('home');
    
    // Load data from localStorage if available
    loadFromLocalStorage();
}

function setupEventListeners() {
    // Mobile menu toggle
    document.querySelector('.hamburger').addEventListener('click', toggleMobileMenu);
    
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = e.target.getAttribute('href').substring(1);
            showSection(section);
            if (window.innerWidth <= 768) {
                toggleMobileMenu();
            }
        });
    });

    // Form submissions
    listingForm.addEventListener('submit', handleListingSubmit);
    contactForm.addEventListener('submit', handleContactSubmit);

    // Modal close events
    document.querySelector('.close').addEventListener('click', () => {
        contactModal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === contactModal) {
            contactModal.style.display = 'none';
        }
    });

    // Filter events
    document.getElementById('categoryFilter').addEventListener('change', filterListings);
    document.getElementById('searchInput').addEventListener('input', filterListings);
}

function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('section').forEach(section => {
        section.style.display = 'none';
    });

    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.style.display = 'block';
        
        // Refresh content if needed
        if (sectionId === 'listings') {
            loadListings();
        }
        
        if (sectionId === 'profile') {
            loadUserListings();
        }
    }

    // Scroll to top
    window.scrollTo(0, 0);
}

function loadListings(filteredListings = null) {
    const listingsToDisplay = filteredListings || listings;
    
    listingsGrid.innerHTML = '';
    
    if (listingsToDisplay.length === 0) {
        listingsGrid.innerHTML = '<div class="no-listings"><p>No listings found matching your criteria. Be the first to post!</p></div>';
        return;
    }

    listingsToDisplay.forEach(listing => {
        const listingCard = createListingCard(listing);
        listingsGrid.appendChild(listingCard);
    });
}

function createListingCard(listing) {
    const card = document.createElement('div');
    card.className = 'listing-card';
    
    const typeClass = listing.type === 'offer' ? 'type-offer' : 'type-need';
    const typeText = listing.type === 'offer' ? 'OFFERING' : 'NEEDS HELP';
    
    card.innerHTML = `
        <span class="listing-type ${typeClass}">${typeText}</span>
        <div class="listing-category">${getCategoryName(listing.category)}</div>
        <h3 class="listing-title">${listing.title}</h3>
        <p class="listing-description">${listing.description}</p>
        <div class="listing-contact">
            <span class="listing-date">${formatDate(listing.date)}</span>
            <button class="contact-btn" onclick="showContactModal('${listing.contact}', '${listing.title}', '${listing.description}')">
                <i class="fas fa-envelope"></i> Contact
            </button>
        </div>
    `;
    
    return card;
}

function filterListings() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    const filtered = listings.filter(listing => {
        const categoryMatch = categoryFilter === 'all' || listing.category === categoryFilter;
        const searchMatch = listing.title.toLowerCase().includes(searchTerm) || 
                           listing.description.toLowerCase().includes(searchTerm) ||
                           getCategoryName(listing.category).toLowerCase().includes(searchTerm);
        
        return categoryMatch && searchMatch;
    });
    
    loadListings(filtered);
}

function handleListingSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(listingForm);
    const newListing = {
        id: Date.now(), // Simple unique ID
        type: formData.get('type'),
        title: document.getElementById('title').value,
        category: document.getElementById('category').value,
        description: document.getElementById('description').value,
        contact: document.getElementById('contact').value,
        date: new Date().toISOString().split('T')[0],
        userId: userProfile.userId
    };
    
    // Add to listings array
    listings.unshift(newListing);
    
    // Update user profile
    userProfile.listings.push(newListing.id);
    if (newListing.type === 'offer') {
        userProfile.offers++;
    } else {
        userProfile.requests++;
    }
    userProfile.reputation += 10; // Bonus for posting
    
    // Save to localStorage
    saveToLocalStorage();
    
    // Update UI
    loadListings();
    updateProfileStats();
    loadUserListings();
    
    // Reset form and show success
    listingForm.reset();
    document.getElementById('offer').checked = true;
    showSection('listings');
    
    showNotification('Your listing has been posted successfully!', 'success');
}

function showContactModal(contact, title, description) {
    contactInfo.innerHTML = `
        <div class="contact-details">
            <p><strong>Skill:</strong> ${title}</p>
            <p><strong>Description:</strong> ${description}</p>
            <p><strong>Contact Email:</strong> ${contact}</p>
            <p class="contact-note">Send a message to arrange your skill exchange!</p>
        </div>
    `;
    
    contactModal.style.display = 'block';
    
    // Update reputation when someone shows interest
    userProfile.reputation += 5;
    userProfile.exchanges++;
    updateProfileStats();
    saveToLocalStorage();
}

function handleContactSubmit(e) {
    e.preventDefault();
    const message = document.getElementById('message').value;
    
    // In a real app, this would send an email or notification
    showNotification('Message sent successfully! The student will contact you soon.', 'success');
    
    contactForm.reset();
    contactModal.style.display = 'none';
}

function loadUserListings() {
    const userListingIds = userProfile.listings;
    const userListingsArray = listings.filter(listing => 
        userListingIds.includes(listing.id)
    );
    
    userListings.innerHTML = '';
    
    if (userListingsArray.length === 0) {
        userListings.innerHTML = '<div class="no-listings"><p>You haven\'t posted any listings yet.</p></div>';
        return;
    }
    
    userListingsArray.forEach(listing => {
        const listingCard = createListingCard(listing);
        userListings.appendChild(listingCard);
    });
}

function updateProfileStats() {
    document.getElementById('userName').textContent = userProfile.name;
    document.getElementById('repScore').textContent = userProfile.reputation;
    document.getElementById('offersCount').textContent = userProfile.offers;
    document.getElementById('requestsCount').textContent = userProfile.requests;
    document.getElementById('exchangesCount').textContent = userProfile.exchanges;
    
    // Update reputation badge
    const repBadge = document.querySelector('.badge.beginner');
    if (userProfile.reputation >= 100) {
        repBadge.textContent = 'Expert';
        repBadge.className = 'badge expert';
    } else if (userProfile.reputation >= 50) {
        repBadge.textContent = 'Intermediate';
        repBadge.className = 'badge intermediate';
    }
}

function getCategoryName(category) {
    const categories = {
        'tutoring': 'Tutoring',
        'tech': 'Tech Support',
        'design': 'Design',
        'language': 'Language Exchange',
        'writing': 'Writing/Editing',
        'other': 'Other'
    };
    return categories[category] || 'Other';
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        z-index: 3000;
        max-width: 300px;
        animation: slideIn 0.3s ease-out;
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-triangle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 3000);
}

// Local Storage functions
function saveToLocalStorage() {
    localStorage.setItem('skillListings', JSON.stringify(listings));
    localStorage.setItem('userProfile', JSON.stringify(userProfile));
}

function loadFromLocalStorage() {
    const savedListings = localStorage.getItem('skillListings');
    const savedProfile = localStorage.getItem('userProfile');
    
    if (savedListings) {
        listings = JSON.parse(savedListings);
    }
    
    if (savedProfile) {
        const loadedProfile = JSON.parse(savedProfile);
        // Merge with current profile to preserve any default data
        userProfile = { ...userProfile, ...loadedProfile };
    }
}

// Add CSS for notification animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);