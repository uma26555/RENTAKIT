remaining = """: rgba(239, 68, 68, 0.1);
    color: var(--danger);
    border: 1px solid rgba(239, 68, 68, 0.2);
    padding: 0.5rem 1rem;
    font-size: 0.8rem;
    border-radius: var(--radius-sm);
    cursor: pointer;
    transition: var(--transition);
}

.kit-card .btn-delete:hover {
    background: var(--danger);
    color: var(--white);
}

.empty-listings {
    text-align: center;
    padding: 4rem 2rem;
    color: var(--gray);
}

.empty-listings i {
    font-size: 4rem;
    margin-bottom: 1rem;
    opacity: 0.3;
}

/* ========== SCROLL REVEAL ANIMATIONS ========== */
.scroll-reveal {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease, transform 0.6s ease;
}

.scroll-reveal.revealed {
    opacity: 1;
    transform: translateY(0);
}

/* ========== TOAST NOTIFICATIONS ========== */
.toast-container {
    position: fixed;
    top: 2rem;
    right: 2rem;
    z-index: 9999;
    transform: translateX(120%);
    transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.toast-container.show {
    transform: translateX(0);
}

.toast {
    background: var(--dark-light);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: var(--radius);
    padding: 1rem 1.5rem;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    box-shadow: var(--shadow-xl);
    min-width: 280px;
}

.toast i {
    font-size: 1.25rem;
}

.toast span {
    font-size: 0.95rem;
    font-weight: 500;
}

/* ========== MOBILE MENU ========== */
.hamburger.active span:nth-child(1) {
    transform: rotate(45deg) translate(5px, 5px);
}

.hamburger.active span:nth-child(2) {
    opacity: 0;
}

.hamburger.active span:nth-child(3) {
    transform: rotate(-45deg) translate(5px, -5px);
}

@media (max-width: 768px) {
    .nav-links.active {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: rgba(15, 15, 26, 0.95);
        backdrop-filter: blur(20px);
        padding: 1.5rem 2rem;
        gap: 1.25rem;
        border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        animation: slide-down 0.3s ease;
    }

    .nav-buttons.active {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: calc(100% + 180px);
        left: 0;
        right: 0;
        background: rgba(15, 15, 26, 0.95);
        backdrop-filter: blur(20px);
        padding: 1rem 2rem 1.5rem;
        gap: 0.75rem;
        animation: slide-down 0.3s ease;
    }

    @keyframes slide-down {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
    }
}

/* ========== NOTIFICATION SYSTEM ========== */
.notification-wrapper {
    position: relative;
    display: flex;
    align-items: center;
}

.notification-bell {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: var(--white);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: var(--transition);
    position: relative;
    font-size: 1rem;
}

.notification-bell:hover {
    background: rgba(99, 102, 241, 0.2);
    border-color: var(--primary-light);
    transform: scale(1.05);
}

.notification-badge {
    position: absolute;
    top: -4px;
    right: -4px;
    min-width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--danger);
    color: var(--white);
    font-size: 0.65rem;
    font-weight: 700;
    display: none;
    align-items: center;
    justify-content: center;
    padding: 0 4px;
    box-shadow: 0 2px 6px rgba(239, 68, 68, 0.4);
}

.notification-dropdown {
    position: absolute;
    top: calc(100% + 12px);
    right: 0;
    width: 360px;
    max-height: 420px;
    background: var(--dark-light);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: var(--radius);
    box-shadow: var(--shadow-xl);
    z-index: 2001;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    animation: dropdown-fade 0.25s ease;
}

.notification-dropdown.hidden {
    display: none;
}

@keyframes dropdown-fade {
    from { opacity: 0; transform: translateY(-8px); }
    to { opacity: 1; transform: translateY(0); }
}

.notification-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 1.25rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.notification-header h4 {
    font-size: 1rem;
    font-weight: 600;
}

.mark-all-read {
    background: none;
    border: none;
    color: var(--primary-light);
    font-size: 0.75rem;
    font-weight: 500;
    cursor: pointer;
    transition: var(--transition);
}

.mark-all-read:hover {
    color: var(--white);
    text-decoration: underline;
}

.notification-list {
    overflow-y: auto;
    max-height: 340px;
    padding: 0.5rem;
}

.notification-empty {
    text-align: center;
    padding: 2.5rem 1rem;
    color: var(--gray);
    font-size: 0.9rem;
}

.notification-item {
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
    padding: 0.875rem;
    border-radius: var(--radius-sm);
    cursor: pointer;
    transition: var(--transition);
    position: relative;
}

.notification-item:hover {
    background: rgba(255, 255, 255, 0.04);
}

.notification-item.unread {
    background: rgba(99, 102, 241, 0.06);
}

.notification-item.unread:hover {
    background: rgba(99, 102, 241, 0.1);
}

.notification-item.read {
    opacity: 0.7;
}

.notification-item.read .notification-title {
    font-weight: 500;
}

.notification-icon {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: var(--gradient-hero);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.85rem;
    color: var(--white);
    flex-shrink: 0;
}

.notification-body {
    flex: 1;
    min-width: 0;
}

.notification-title {
    font-size: 0.85rem;
    font-weight: 600;
    margin-bottom: 0.15rem;
    color: var(--white);
}

.notification-message {
    font-size: 0.8rem;
    color: var(--gray);
    line-height: 1.4;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.notification-time {
    font-size: 0.7rem;
    color: var(--gray-dark);
    margin-top: 0.25rem;
}

.notification-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--primary);
    flex-shrink: 0;
    margin-top: 6px;
}

/* Auth page notification wrapper (fixed top-right) */
.auth-notification-wrapper {
    position: fixed;
    top: 1.5rem;
    right: 1.5rem;
    z-index: 3000;
}

/* ========== RESPONSIVE ========== */
@media (max-width: 768px) {
    .nav-links {
        display: none;
    }

    .nav-buttons {
        display: none;
    }

    .hamburger {
        display: flex;
    }

    .hero {
        flex-direction: column;
        text-align: center;
        padding-top: 6rem;
    }

    .hero-image {
        margin-left: 0;
        margin-top: 3rem;
    }

    .visual-circle {
        width: 200px;
        height: 200px;
        font-size: 5rem;
    }

    .hero-stats {
        justify-content: center;
    }

    .footer-grid {
        grid-template-columns: 1fr 1fr;
    }

    .form-row {
        grid-template-columns: 1fr;
    }

    .pickup-actions {
        flex-direction: column;
    }

    .notification-dropdown {
        width: 300px;
        right: -60px;
    }
}
"""

with open('style.css', 'a', encoding='utf-8') as f:
    f.write(remaining)
print('Appended CSS successfully')
