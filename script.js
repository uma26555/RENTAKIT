// ========== CATEGORY FILTERING ==========
document.addEventListener('DOMContentLoaded', function() {
    // Map broad categories to sub-categories
    const categoryMapping = {
        'Tools and Equipment': ['Drawing Tools', 'Electronics', 'Lab'],
        'Notes': ['Engineering Notes', 'Notes'],
        'Wearing Things': ['Lab Coat', 'Safety Kit'],
        'Books': ['Textbooks', 'Reference Books'],
        'Cooking Things': ['Kitchen Appliances', 'Utensils'],
        'Cooler and Others': ['Electronics', 'Accessories']
    };

    const categoryCards = document.querySelectorAll('.category-card');
    const filterStatus = document.getElementById('category-filter-status');
    const filterLabel = document.getElementById('filter-label');
    const clearFilterBtn = document.getElementById('clear-category-filter');
    const featuredSection = document.getElementById('featured');

    if (categoryCards.length && featuredSection) {
        categoryCards.forEach(card => {
            card.addEventListener('click', () => {
                const category = card.dataset.category;
                if (!category) return;

                // Remove active from all cards
                categoryCards.forEach(c => c.classList.remove('active'));
                // Add active to clicked card
                card.classList.add('active');

                // Get sub-categories
                const subCategories = categoryMapping[category] || [category];

                // Filter kit cards
                let matchCount = 0;
                const allKitCards = document.querySelectorAll('#featured .kit-card, #community .kit-card');
                
allKitCards.forEach(kitCard => {
                    const kitCategory = kitCard.querySelector('.kit-category')?.textContent?.trim() || '';
                    const cardTitle = kitCard.querySelector('h3')?.textContent?.trim()?.toLowerCase() || '';
                    const categoryLower = category.toLowerCase();
                    
                    const matches = subCategories.some(sub => 
                        kitCategory.toLowerCase().includes(sub.toLowerCase()) ||
                        cardTitle.includes(sub.toLowerCase()) ||
                        categoryLower.includes(kitCategory.toLowerCase()) ||
                        kitCategory.toLowerCase().includes(categoryLower)
                    );
                    
                    // Special handling for specific categories
                    let shouldShow = matches;
                    
                    if (category === 'Tools and Equipment') {
                        // Show Drawing Tools, Electronics, Lab for Tools and Equipment
                        shouldShow = kitCategory === 'Drawing Tools' || kitCategory === 'Electronics' || kitCategory === 'Lab';
                    } else if (category === 'Notes') {
                        // Show any Notes category
                        shouldShow = kitCategory.toLowerCase().includes('notes');
                    } else if (category === 'Wearing Things') {
                        // Show Lab Coat, Safety Kit
                        shouldShow = kitCategory.toLowerCase().includes('lab coat') || kitCategory.toLowerCase().includes('safety');
                    } else if (category === 'Books') {
                        // Show Textbooks, Reference Books
                        shouldShow = kitCategory.toLowerCase().includes('textbook') || kitCategory.toLowerCase().includes('reference');
                    } else if (category === 'Cooking Things') {
                        // Show Kitchen Appliances, Utensils
                        shouldShow = kitCategory.toLowerCase().includes('kitchen') || kitCategory.toLowerCase().includes('utensil');
                    } else if (category === 'Cooler and Others') {
                        // Show Electronics, Accessories
                        shouldShow = kitCategory === 'Electronics' || kitCategory === 'Accessories';
                    }
                    
                    if (shouldShow || matches) {
                        kitCard.style.display = '';
                        kitCard.style.opacity = '1';
                        matchCount++;
                    } else {
                        // Hide non-matching cards
                        kitCard.style.display = 'none';
                    }
                });

                // Show filter status bar
                if (filterStatus && filterLabel) {
                    filterLabel.textContent = `Showing: ${category}`;
                    filterStatus.style.display = 'flex';
                    featuredSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }

                // Show toast notification
                showToast(`Filter: ${category} (${matchCount} kits found)`, 'success');
            });
        });

        // Clear filter
        if (clearFilterBtn) {
            clearFilterBtn.addEventListener('click', () => {
                categoryCards.forEach(c => c.classList.remove('active'));
                
                if (filterStatus) {
                    filterStatus.style.display = 'none';
                }

                // Reset all kit cards
                const allKitCards = document.querySelectorAll('#featured .kit-card, #community .kit-card');
                allKitCards.forEach(kitCard => {
                    kitCard.style.display = '';
                    kitCard.style.opacity = '1';
                });

                showToast('Filter cleared - showing all kits', 'info');
            });
        }
    }
});

// ========== AUTH PAGE FUNCTIONALITY ==========

document.addEventListener('DOMContentLoaded', function() {
    // Auth toggle (Sign In ↔ Sign Up)
    const toggleBtns = document.querySelectorAll('.auth-toggle-btn');
    const signinForm = document.getElementById('signin-form');
    const signupForm = document.getElementById('signup-form');

    if (toggleBtns.length && signinForm && signupForm) {
        toggleBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const target = btn.dataset.form;
                toggleBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                if (target === 'signup') {
                    signinForm.classList.remove('active');
                    setTimeout(() => signupForm.classList.add('active'), 150);
                } else {
                    signupForm.classList.remove('active');
                    setTimeout(() => signinForm.classList.add('active'), 150);
                }
            });
        });
    }

    // Toggle password visibility
    document.querySelectorAll('.toggle-password').forEach(btn => {
        btn.addEventListener('click', () => {
            const input = document.getElementById(btn.dataset.target);
            const icon = btn.querySelector('i');
            if (!input) return;
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.replace('fa-eye', 'fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.replace('fa-eye-slash', 'fa-eye');
            }
        });
    });

    // Password strength meter
    const signupPassword = document.getElementById('signup-password');
    const strengthFill = document.querySelector('.strength-fill');
    const strengthText = document.querySelector('.strength-text');
    if (signupPassword && strengthFill && strengthText) {
        signupPassword.addEventListener('input', () => {
            const val = signupPassword.value;
            let strength = 0;
            if (val.length >= 6) strength++;
            if (val.length >= 10) strength++;
            if (/[A-Z]/.test(val)) strength++;
            if (/[0-9]/.test(val)) strength++;
            if (/[^A-Za-z0-9]/.test(val)) strength++;
            strengthFill.style.width = Math.min((strength / 5) * 100, 100) + '%';
            const colors = ['#ef4444', '#f97316', '#f59e0b', '#84cc16', '#10b981'];
            const labels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
            strengthFill.style.background = colors[Math.min(strength, 4)];
            strengthText.textContent = strength > 0 ? labels[Math.min(strength - 1, 4)] : 'Password strength';
        });
    }

    // Form validation feedback + current user persistence
    document.querySelectorAll('.auth-form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('.btn-auth');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            btn.disabled = true;

            // Persist current user email
            const emailInput = form.querySelector('input[type="email"]');
            if (emailInput && emailInput.value) {
                localStorage.setItem('rentakit_current_user', JSON.stringify({
                    email: emailInput.value.trim().toLowerCase(),
                    signedInAt: new Date().toISOString()
                }));
            }

            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-check"></i> Success!';
                btn.style.background = 'var(--success)';
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                    form.reset();
                }, 1500);
            }, 1500);
        });
    });

// Rent Now buttons — redirect to sign-in with product name in URL
    document.querySelectorAll('.rent-now-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.kit-card');
            const titleEl = card?.querySelector('h3');
            const productName = titleEl ? titleEl.textContent.trim() : 'Selected Product';
            window.location.href = 'signin.html?product=' + encodeURIComponent(productName) + '&type=rent';
        });
    });

    // Buy Now buttons — redirect to sign-in with product name and buy type in URL
    document.querySelectorAll('.buy-now-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.kit-card');
            const titleEl = card?.querySelector('h3');
            const productName = titleEl ? titleEl.textContent.trim() : 'Selected Product';
            window.location.href = 'signin.html?product=' + encodeURIComponent(productName) + '&type=buy';
        });
    });

// Pickup location display on signin page after successful login
    const urlParams = new URLSearchParams(window.location.search);
    const productParam = urlParams.get('product');
    const typeParam = urlParams.get('type') || 'rent';
    const pickupCard = document.getElementById('pickup-card');
    const authContainer = document.querySelector('.auth-container');

    if (productParam && pickupCard) {
        // Fetch both rent and sell listings from localStorage
        const rentListings = JSON.parse(localStorage.getItem('rentakit_listings') || '[]');
        const sellListings = JSON.parse(localStorage.getItem('rentakit_sell_listings') || '[]');
        
        // Find product in both listings
        const communityKit = rentListings.find(k => k.name === productParam) || sellListings.find(k => k.name === productParam);

        let data;
        if (communityKit) {
            // Use actual lister details from community listing
            data = {
                owner: communityKit.owner,
                contact: communityKit.contact,
                location: communityKit.location,
                time: communityKit.time
            };
        } else {
            // Fallback to hardcoded featured kit data
            const locationData = {
                'Drafter Set': { owner: 'Uma Patidar', contact: '+91 98765 43210', location: 'Block A, Room 204, IIT Campus', time: '5:00 PM - 8:00 PM' },
                'Roller Scale Set': { owner: 'Priya Patel', contact: '+91 87654 32109', location: 'Main Library, 2nd Floor Study Room', time: '10:00 AM - 6:00 PM' },
                'French Curve Set': { owner: 'Amit Kumar', contact: '+91 76543 21098', location: 'Hostel 3, Common Room', time: '4:00 PM - 9:00 PM' },
                'Scientific Calculator': { owner: 'Sneha Gupta', contact: '+91 65432 10987', location: 'CSE Department, Lab 101', time: '9:00 AM - 5:00 PM' },
                'Lab Coat & Safety Kit': { owner: 'Dr. Mehta', contact: '+91 54321 09876', location: 'Chemistry Block, Store Room', time: '11:00 AM - 4:00 PM' },
                'Complete Drawing Kit': { owner: 'Vikram Rao', contact: '+91 43210 98765', location: 'Mechanical Workshop, Tool Counter', time: '3:00 PM - 7:00 PM' },
                'Engineering Chemistry Notes': { owner: 'Ananya Reddy', contact: '+91 99887 76655', location: 'Library Cafe, Corner Table', time: '2:00 PM - 6:00 PM' },
                'Engineering Mathematics Notes': { owner: 'Karthik Iyer', contact: '+91 88776 65544', location: 'Hostel 5, Room 112', time: '6:00 PM - 9:00 PM' },
                'Engineering Physics Notes': { owner: 'Neha Joshi', contact: '+91 77665 54433', location: 'Physics Department, Corridor', time: '12:00 PM - 3:00 PM' },
                'Engineering Graphics Notes': { owner: 'Arjun Nair', contact: '+91 66554 43322', location: 'Design Lab, Back Entrance', time: '4:00 PM - 8:00 PM' }
            };
            data = locationData[productParam] || { owner: 'Campus Manager', contact: '+91 99999 99999', location: 'Main Campus Gate, Security Desk', time: '9:00 AM - 6:00 PM' };
        }

        // Update pickup card title and subtitle based on type
        const pickupTitle = pickupCard.querySelector('h2');
        const pickupSubtitle = pickupCard.querySelector('#pickup-subtitle');
        const isBuy = typeParam === 'buy';
        
        if (pickupTitle) pickupTitle.textContent = isBuy ? 'Purchase Details' : 'Pickup Details';
        if (pickupSubtitle) pickupSubtitle.textContent = isBuy 
            ? 'Here is where you can collect your purchase' 
            : 'Here is where you can collect your rental';

        // Update pickup card
        const productTitleEl = pickupCard.querySelector('.pickup-product-name');
        if (productTitleEl) productTitleEl.textContent = productParam;
        const ownerEl = pickupCard.querySelector('.pickup-owner');
        const contactEl = pickupCard.querySelector('.pickup-contact');
        const locationEl = pickupCard.querySelector('.pickup-location');
        const timeEl = pickupCard.querySelector('.pickup-time');
        if (ownerEl) ownerEl.textContent = data.owner;
        if (contactEl) contactEl.textContent = data.contact;
        if (locationEl) locationEl.textContent = data.location;
        if (timeEl) timeEl.textContent = data.time;

// Show pickup card after form submission
        document.querySelectorAll('.auth-form').forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const btn = form.querySelector('.btn-auth');
                const originalText = btn.innerHTML;
                btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
                btn.disabled = true;

                // Auto-delete the listing after successful purchase/rental
                if (productParam && typeParam) {
                    const isBuy = typeParam === 'buy';
                    // Find and delete the listing from localStorage
                    if (isBuy) {
                        // Handle buy - delete from sell listings
                        let sellListings = JSON.parse(localStorage.getItem('rentakit_sell_listings') || '[]');
                        sellListings = sellListings.filter(k => k.name !== productParam);
                        localStorage.setItem('rentakit_sell_listings', JSON.stringify(sellListings));
                    } else {
                        // Handle rent - delete from rent listings
                        let rentListings = JSON.parse(localStorage.getItem('rentakit_listings') || '[]');
                        rentListings = rentListings.filter(k => k.name !== productParam);
                        localStorage.setItem('rentakit_listings', JSON.stringify(rentListings));
                    }
                    // Show confirmation message
                    showToast('Item ' + (isBuy ? 'purchased' : 'rented') + ' successfully! Listing removed.', 'success');
                }

                setTimeout(() => {
                    btn.innerHTML = '<i class="fas fa-check"></i> Success!';
                    btn.style.background = 'var(--success)';
                    setTimeout(() => {
                        if (authContainer) authContainer.style.display = 'none';
                        pickupCard.classList.remove('hidden');
                        pickupCard.classList.add('visible');
                    }, 800);
                }, 1500);
            });
        });
    }

// ========== LIST KIT FUNCTIONALITY ==========

    // Listing type toggle (Rent/Sell)
    const listingTypeBtns = document.querySelectorAll('.listing-type-btn');
    const rentPriceGroup = document.getElementById('rent-price-group');
    const sellPriceGroup = document.getElementById('sell-price-group');
    const submitBtnText = document.getElementById('submit-btn-text');

    if (listingTypeBtns.length) {
        listingTypeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const type = btn.dataset.type;
                listingTypeBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
// Move slider
                const slider = document.querySelector('.listing-type-slider');
                if (slider) {
                    // Calculate position based on button width
                    const btnWidth = btn.offsetWidth;
                    slider.style.width = (btnWidth - 10) + 'px';
                    slider.style.left = type === 'rent' ? '0.35rem' : ((btnWidth / 2) + 0.35) + 'px';
                }

                // Show/hide price fields
                if (rentPriceGroup && sellPriceGroup) {
                    if (type === 'rent') {
                        rentPriceGroup.style.display = '';
                        sellPriceGroup.style.display = 'none';
                        document.getElementById('kit-price').required = true;
                        document.getElementById('kit-sell-price').required = false;
                    } else {
                        rentPriceGroup.style.display = 'none';
                        sellPriceGroup.style.display = '';
                        document.getElementById('kit-price').required = false;
                        document.getElementById('kit-sell-price').required = true;
                    }
                }

                // Update button text
                if (submitBtnText) {
                    submitBtnText.textContent = type === 'rent' ? 'List My Kit' : 'Sell My Kit';
                }
            });
        });
    }

    const listKitForm = document.getElementById('list-kit-form');
    if (listKitForm) {
        listKitForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = listKitForm.querySelector('.btn-auth');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
            btn.disabled = true;

            // Check which listing type is active
            const isSell = document.querySelector('.listing-type-btn.active')?.dataset.type === 'sell';
            const sellPrice = document.getElementById('kit-sell-price')?.value;

            const kit = {
                id: Date.now().toString(),
                name: document.getElementById('kit-name').value.trim(),
                category: document.getElementById('kit-category').value,
                description: document.getElementById('kit-description').value.trim(),
                price: isSell ? sellPrice : document.getElementById('kit-price').value,
                listingType: isSell ? 'sell' : 'rent',
                owner: document.getElementById('kit-owner').value.trim(),
                email: document.getElementById('kit-email')?.value.trim() || '',
                contact: document.getElementById('kit-contact').value.trim(),
                time: document.getElementById('kit-time').value.trim(),
                location: document.getElementById('kit-location').value.trim(),
                listedAt: new Date().toISOString()
            };

            // Save to appropriate storage based on listing type
            if (isSell) {
                const sellListings = JSON.parse(localStorage.getItem('rentakit_sell_listings') || '[]');
                sellListings.push(kit);
                localStorage.setItem('rentakit_sell_listings', JSON.stringify(sellListings));
            } else {
                const listings = JSON.parse(localStorage.getItem('rentakit_listings') || '[]');
                listings.push(kit);
                localStorage.setItem('rentakit_listings', JSON.stringify(listings));
            }

            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-check"></i> ' + (isSell ? 'Listed for Sale!' : 'Listed Successfully!');
                btn.style.background = 'var(--success)';
                setTimeout(() => {
                    window.location.href = 'index.html#community';
                }, 1200);
            }, 1000);
        });
    }

// Render community listings on index.html
    const communityGrid = document.getElementById('community-grid');
    if (communityGrid) {
        function renderListings() {
            // Fetch both rent and sell listings
            const rentListings = JSON.parse(localStorage.getItem('rentakit_listings') || '[]');
            const sellListings = JSON.parse(localStorage.getItem('rentakit_sell_listings') || '[]');
            
            // Add listingType to each listing for identification
            const allListings = [
                ...rentListings.map(k => ({ ...k, listingType: 'rent' })),
                ...sellListings.map(k => ({ ...k, listingType: 'sell' }))
            ];
            
            communityGrid.innerHTML = '';

            if (allListings.length === 0) {
                communityGrid.innerHTML = `
                    <div class="empty-listings" style="grid-column: 1 / -1;">
                        <i class="fas fa-box-open"></i>
                        <h3>No community listings yet</h3>
                        <p>Be the first to list your kit and earn extra income!</p>
                        <a href="list-kit.html" class="btn btn-primary" style="margin-top:1.5rem;">List Your Kit</a>
                    </div>
                `;
                return;
            }

// Get current logged-in user for ownership check
            const currentUser = getCurrentUser();
            const currentUserEmail = currentUser?.email?.toLowerCase().trim() || '';

            allListings.forEach(kit => {
                const isSell = kit.listingType === 'sell';
                const card = document.createElement('div');
                card.className = 'kit-card';
                card.dataset.id = kit.id;
                card.dataset.type = kit.listingType;

                // Check if current user is the owner of this listing (using email field from listing)
                const ownerEmail = kit.email?.toLowerCase().trim() || '';
                const isOwner = currentUserEmail === ownerEmail;

                // Render different buttons based on listing type
                const actionButton = isSell
                    ? `<button class="btn btn-sm btn-buy-now buy-community-btn" data-id="${kit.id}" data-price="${kit.price}">Buy - ₹${kit.price}</button>`
                    : `<button class="btn btn-primary btn-sm rent-community-btn" data-id="${kit.id}">Rent Now</button>`;

                const priceDisplay = isSell
                    ? `<div class="buy-price"><strong>₹${escapeHtml(kit.price)}</strong><span>one-time</span></div>`
                    : `<div class="kit-price"><strong>₹${escapeHtml(kit.price)}</strong><span>/day</span></div>`;

                const badge = isSell
                    ? `<div class="kit-badge sell-badge">For Sale</div>`
                    : `<div class="kit-badge">Community</div>`;

                // Only show delete button if the current user is the owner of this listing
                const deleteButton = isOwner 
                    ? `<button class="btn-delete delete-listing-btn" data-id="${kit.id}" data-type="${kit.listingType}"><i class="fas fa-trash"></i></button>`
                    : '';

                card.innerHTML = `
                    <div class="kit-image">
                        <div class="kit-placeholder">
                            <i class="fas fa-box-open"></i>
                        </div>
                        ${badge}
                    </div>
                    <div class="kit-content">
                        <div class="kit-meta">
                            <span class="kit-category">${escapeHtml(kit.category)}</span>
                            <div class="kit-rating">
                                <i class="fas fa-star"></i>
                                <span>New</span>
                            </div>
                        </div>
                        <h3>${escapeHtml(kit.name)}</h3>
                        <p>${escapeHtml(kit.description)}</p>
                        <div class="kit-footer">
                            ${priceDisplay}
                            <div class="kit-actions">
                                ${actionButton}
                                ${deleteButton}
                            </div>
                        </div>
                    </div>
                `;
                communityGrid.appendChild(card);
            });

            // Rent Now button handler
            document.querySelectorAll('.rent-community-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = btn.dataset.id;
                    const kit = rentListings.find(k => k.id === id);
                    if (kit) {
                        window.location.href = 'signin.html?product=' + encodeURIComponent(kit.name) + '&type=rent';
                    }
                });
            });

            // Buy Now button handler
            document.querySelectorAll('.buy-community-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = btn.dataset.id;
                    const kit = sellListings.find(k => k.id === id);
                    if (kit) {
                        window.location.href = 'signin.html?product=' + encodeURIComponent(kit.name) + '&type=buy';
                    }
                });
            });

            // Delete listing handler
            document.querySelectorAll('.delete-listing-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = btn.dataset.id;
                    const type = btn.dataset.type;
                    if (confirm('Are you sure you want to remove this listing?')) {
                        if (type === 'sell') {
                            let updated = JSON.parse(localStorage.getItem('rentakit_sell_listings') || '[]');
                            updated = updated.filter(k => k.id !== id);
                            localStorage.setItem('rentakit_sell_listings', JSON.stringify(updated));
                        } else {
                            let updated = JSON.parse(localStorage.getItem('rentakit_listings') || '[]');
                            updated = updated.filter(k => k.id !== id);
                            localStorage.setItem('rentakit_listings', JSON.stringify(updated));
                        }
                        renderListings();
                    }
                });
            });
        }

        function escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }

        renderListings();
    }

    // ========== NOTIFICATION SYSTEM ==========

    // Helper: get/save notifications from localStorage
    function getNotifications() {
        try {
            return JSON.parse(localStorage.getItem('rentakit_notifications') || '[]');
        } catch (e) { return []; }
    }

    function saveNotifications(notifications) {
        localStorage.setItem('rentakit_notifications', JSON.stringify(notifications));
    }

    // Helper: get current signed-in user
    function getCurrentUser() {
        try {
            return JSON.parse(localStorage.getItem('rentakit_current_user') || 'null');
        } catch (e) { return null; }
    }

    // Create a notification when a rental is confirmed
    function createRentalNotification(productName, ownerEmail) {
        if (!ownerEmail) return;
        const notifications = getNotifications();
        const notification = {
            id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
            recipient: ownerEmail.toLowerCase().trim(),
            title: 'New Rental Request',
            message: `Someone wants to rent your "${productName}". Check pickup details.`,
            productName: productName,
            read: false,
            createdAt: new Date().toISOString()
        };
        notifications.unshift(notification);
        saveNotifications(notifications);
        renderNotifications();
    }

    // Render notification bell badge and dropdown
    function renderNotifications() {
        const bell = document.getElementById('notification-bell');
        const badge = document.getElementById('notification-badge');
        const dropdown = document.getElementById('notification-dropdown');
        const list = document.getElementById('notification-list');
        const markAllBtn = document.getElementById('mark-all-read');

        if (!bell || !badge || !dropdown || !list) return;

        const currentUser = getCurrentUser();
        const allNotifications = getNotifications();
        // Filter notifications for current user (if logged in), else show all
        const notifications = currentUser?.email
            ? allNotifications.filter(n => n.recipient === currentUser.email.toLowerCase().trim())
            : [];

        const unreadCount = notifications.filter(n => !n.read).length;

        // Update badge
        if (unreadCount > 0) {
            badge.textContent = unreadCount > 99 ? '99+' : unreadCount;
            badge.style.display = 'flex';
        } else {
            badge.style.display = 'none';
        }

        // Update list
        if (notifications.length === 0) {
            list.innerHTML = `
                <div class="notification-empty">
                    <i class="fas fa-bell-slash" style="font-size:2rem; margin-bottom:0.5rem; opacity:0.4;"></i>
                    <p>No notifications yet</p>
                </div>
            `;
            if (markAllBtn) markAllBtn.style.display = 'none';
        } else {
            if (markAllBtn) markAllBtn.style.display = unreadCount > 0 ? 'block' : 'none';
            list.innerHTML = notifications.map(n => `
                <div class="notification-item ${n.read ? 'read' : 'unread'}" data-id="${n.id}">
                    <div class="notification-icon"><i class="fas fa-handshake"></i></div>
                    <div class="notification-body">
                        <div class="notification-title">${escapeHtml(n.title)}</div>
                        <div class="notification-message">${escapeHtml(n.message)}</div>
                        <div class="notification-time">${formatTime(n.createdAt)}</div>
                    </div>
                    ${!n.read ? '<div class="notification-dot"></div>' : ''}
                </div>
            `).join('');

            // Click to mark as read
            list.querySelectorAll('.notification-item').forEach(item => {
                item.addEventListener('click', () => {
                    const id = item.dataset.id;
                    markNotificationRead(id);
                });
            });
        }
    }

    function markNotificationRead(id) {
        const notifications = getNotifications();
        const n = notifications.find(x => x.id === id);
        if (n) {
            n.read = true;
            saveNotifications(notifications);
            renderNotifications();
        }
    }

    function markAllNotificationsRead() {
        const currentUser = getCurrentUser();
        const notifications = getNotifications();
        notifications.forEach(n => {
            if (!currentUser?.email || n.recipient === currentUser.email.toLowerCase().trim()) {
                n.read = true;
            }
        });
        saveNotifications(notifications);
        renderNotifications();
    }

    function formatTime(isoString) {
        const date = new Date(isoString);
        const now = new Date();
        const diffMs = now - date;
        const diffSec = Math.floor(diffMs / 1000);
        const diffMin = Math.floor(diffSec / 60);
        const diffHr = Math.floor(diffMin / 60);
        const diffDay = Math.floor(diffHr / 24);

        if (diffSec < 60) return 'Just now';
        if (diffMin < 60) return `${diffMin}m ago`;
        if (diffHr < 24) return `${diffHr}h ago`;
        if (diffDay < 7) return `${diffDay}d ago`;
        return date.toLocaleDateString();
    }

    // Bell click toggle
    const bell = document.getElementById('notification-bell');
    const dropdown = document.getElementById('notification-dropdown');
    if (bell && dropdown) {
        bell.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('hidden');
        });

        document.addEventListener('click', (e) => {
            if (!dropdown.contains(e.target) && e.target !== bell) {
                dropdown.classList.add('hidden');
            }
        });
    }

    // Mark all as read
    const markAllBtn = document.getElementById('mark-all-read');
    if (markAllBtn) {
        markAllBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            markAllNotificationsRead();
        });
    }

    // Initial render
    renderNotifications();

    // ========== ENHANCEMENTS ==========

    // Mobile hamburger menu
    const hamburger = document.querySelector('.hamburger');
    const navLinksEl = document.querySelector('.nav-links');
    const navButtonsEl = document.querySelector('.nav-buttons');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinksEl?.classList.toggle('active');
            navButtonsEl?.classList.toggle('active');
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinksEl?.classList.remove('active');
                navButtonsEl?.classList.remove('active');
            });
        });
    }

    // Scroll spy — highlight active nav link
    const pageSections = document.querySelectorAll('section[id]');
    const navLinkEls = document.querySelectorAll('.nav-links a');
    if (pageSections.length && navLinkEls.length) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            pageSections.forEach(section => {
                const top = section.offsetTop - 120;
                const height = section.offsetHeight;
                const id = section.getAttribute('id');
                if (scrollY > top && scrollY <= top + height) {
                    navLinkEls.forEach(link => {
                        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
                    });
                }
            });
        });
    }

    // Scroll reveal animation
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.kit-card, .category-card, .step, .testimonial-card, .section-header').forEach(el => {
        el.classList.add('scroll-reveal');
        revealObserver.observe(el);
    });

    // Search functionality
    const searchInput = document.querySelector('.search-box input');
    const searchBtn = document.querySelector('.search-box .btn');

    function performSearch() {
        const query = searchInput?.value.trim().toLowerCase();
        if (!query) {
            document.querySelectorAll('.kit-card').forEach(c => {
                c.style.display = '';
                c.style.opacity = '1';
            });
            return;
        }

        const featured = document.getElementById('featured');
        if (featured) featured.scrollIntoView({ behavior: 'smooth' });

        let found = 0;
        document.querySelectorAll('.kit-card').forEach(card => {
            const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
            const category = card.querySelector('.kit-category')?.textContent.toLowerCase() || '';
            const desc = card.querySelector('.kit-content > p')?.textContent.toLowerCase() || '';
            if (title.includes(query) || category.includes(query) || desc.includes(query)) {
                card.style.display = '';
                card.style.opacity = '1';
                found++;
            } else {
                card.style.display = 'none';
            }
        });

        showToast(found === 0 ? 'No kits found for "' + searchInput.value + '"' : 'Found ' + found + ' kit(s)', found === 0 ? 'info' : 'success');
    }

    if (searchBtn) searchBtn.addEventListener('click', performSearch);
    if (searchInput) searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });

    // Favorite toggle with localStorage
    let favorites = JSON.parse(localStorage.getItem('rentakit_favorites') || '[]');
    document.querySelectorAll('.kit-favorite').forEach(btn => {
        const card = btn.closest('.kit-card');
        const title = card?.querySelector('h3')?.textContent.trim();
        if (title && favorites.includes(title)) {
            btn.querySelector('i')?.classList.replace('far', 'fas');
            btn.style.background = 'var(--danger)';
        }

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const title = btn.closest('.kit-card')?.querySelector('h3')?.textContent.trim();
            const icon = btn.querySelector('i');
            if (!title || !icon) return;

            if (favorites.includes(title)) {
                favorites = favorites.filter(f => f !== title);
                icon.classList.replace('fas', 'far');
                btn.style.background = '';
                showToast('Removed from favorites', 'info');
            } else {
                favorites.push(title);
                icon.classList.replace('far', 'fas');
                btn.style.background = 'var(--danger)';
                showToast('Added to favorites', 'success');
            }
            localStorage.setItem('rentakit_favorites', JSON.stringify(favorites));
        });
    });

    // Toast notification system
    function showToast(message, type) {
        type = type || 'success';
        const existing = document.querySelector('.toast-container');
        if (existing) existing.remove();

        const icons = { success: 'fa-check-circle', info: 'fa-info-circle', error: 'fa-exclamation-circle' };
        const colors = { success: '#10b981', info: '#6366f1', error: '#ef4444' };

        const container = document.createElement('div');
        container.className = 'toast-container';
        container.innerHTML = `
            <div class="toast" style="border-left: 4px solid ${colors[type]};">
                <i class="fas ${icons[type]}" style="color: ${colors[type]};"></i>
                <span>${message}</span>
            </div>
        `;
        document.body.appendChild(container);
        requestAnimationFrame(() => container.classList.add('show'));
        setTimeout(() => {
            container.classList.remove('show');
            setTimeout(() => container.remove(), 400);
        }, 3000);
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
});
