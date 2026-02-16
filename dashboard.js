// ============================================
// DASHBOARD APP JAVASCRIPT
// Handles modals, sidebar, and interactive features
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initMobileSidebar();
    initModals();
    initBalanceUpdate();
    console.log('📊 Dashboard loaded successfully!');
});

// ============================================
// MOBILE SIDEBAR TOGGLE
// ============================================

function initMobileSidebar() {
    const sidebarToggle = document.getElementById('mobileSidebarToggle');
    const sidebar = document.querySelector('.app-sidebar');
    
    if (!sidebarToggle || !sidebar) return;
    
    sidebarToggle.addEventListener('click', function() {
        sidebar.classList.toggle('active');
        this.classList.toggle('active');
    });
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
                sidebar.classList.remove('active');
                sidebarToggle.classList.remove('active');
            }
        }
    });
}

// ============================================
// MODAL FUNCTIONALITY
// Handles send and receive money modals
// ============================================

function initModals() {
    // Send Money Modal
    const sendBtn = document.getElementById('sendMoneyBtn');
    const sendModal = document.getElementById('sendModal');
    const closeSendModal = document.getElementById('closeSendModal');
    const sendModalOverlay = document.getElementById('sendModalOverlay');
    
    // Receive Money Modal
    const receiveBtn = document.getElementById('receiveMoneyBtn');
    const receiveModal = document.getElementById('receiveModal');
    const closeReceiveModal = document.getElementById('closeReceiveModal');
    const receiveModalOverlay = document.getElementById('receiveModalOverlay');
    
    // Copy Address Button
    const copyAddressBtn = document.getElementById('copyAddressBtn');
    const walletAddress = document.getElementById('walletAddress');
    
    // Open Send Modal
    if (sendBtn) {
        sendBtn.addEventListener('click', function() {
            sendModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    // Close Send Modal
    if (closeSendModal) {
        closeSendModal.addEventListener('click', function() {
            sendModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }
    
    if (sendModalOverlay) {
        sendModalOverlay.addEventListener('click', function() {
            sendModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }
    
    // Open Receive Modal
    if (receiveBtn) {
        receiveBtn.addEventListener('click', function() {
            receiveModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    // Close Receive Modal
    if (closeReceiveModal) {
        closeReceiveModal.addEventListener('click', function() {
            receiveModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }
    
    if (receiveModalOverlay) {
        receiveModalOverlay.addEventListener('click', function() {
            receiveModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }
    
    // Copy Wallet Address
    if (copyAddressBtn && walletAddress) {
        copyAddressBtn.addEventListener('click', function() {
            walletAddress.select();
            walletAddress.setSelectionRange(0, 99999); // For mobile devices
            
            navigator.clipboard.writeText(walletAddress.value).then(function() {
                // Show success feedback
                const originalText = copyAddressBtn.innerHTML;
                copyAddressBtn.innerHTML = '✓ Copied!';
                copyAddressBtn.style.background = '#10B981';
                
                setTimeout(function() {
                    copyAddressBtn.innerHTML = originalText;
                    copyAddressBtn.style.background = '';
                }, 2000);
            }).catch(function(err) {
                console.error('Failed to copy: ', err);
                alert('Failed to copy address. Please copy manually.');
            });
        });
    }
    
    // Handle Send Money Form Submission
    const sendMoneyForm = document.getElementById('sendMoneyForm');
    if (sendMoneyForm) {
        sendMoneyForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show success notification
            showNotification('💸 Money sent successfully!');
            
            // Close modal
            sendModal.classList.remove('active');
            document.body.style.overflow = 'auto';
            
            // Reset form
            sendMoneyForm.reset();
            
            // Update balance (decrease by sent amount for demo)
            updateBalance(-100);
        });
    }
    
    // Handle Share Buttons in Receive Modal
    const shareButtons = document.querySelectorAll('.share-btn');
    shareButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const shareMethod = this.textContent.trim();
            showNotification(`📤 Sharing via ${shareMethod}...`);
        });
    });
}

// ============================================
// BALANCE UPDATE FUNCTIONALITY
// Adds $300 to the balance as requested
// ============================================

function initBalanceUpdate() {
    // Current balance is $45,978.90
    // Adding $300 to make it $46,278.90
    const balanceElement = document.getElementById('totalBalance');
    
    if (balanceElement) {
        // Update the balance with the $300 addition
        const currentBalance = 45978.90;
        const newBalance = currentBalance + 300;
        
        // Format with commas and decimal
        balanceElement.textContent = '$' + formatCurrency(newBalance);
        
        // Add a subtle animation to highlight the change
        balanceElement.style.animation = 'balancePulse 1s ease';
        setTimeout(() => {
            balanceElement.style.animation = '';
        }, 1000);
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Update balance by a specific amount
 * @param {number} amount - Amount to add (positive) or subtract (negative)
 */
function updateBalance(amount) {
    const balanceElement = document.getElementById('totalBalance');
    if (!balanceElement) return;
    
    // Get current balance
    const currentText = balanceElement.textContent.replace(/[$,]/g, '');
    const currentBalance = parseFloat(currentText);
    
    // Calculate new balance
    const newBalance = currentBalance + amount;
    
    // Update display
    balanceElement.textContent = '$' + formatCurrency(newBalance);
    
    // Animate the change
    balanceElement.style.animation = 'balancePulse 0.5s ease';
    setTimeout(() => {
        balanceElement.style.animation = '';
    }, 500);
}

/**
 * Format number as currency with commas
 * @param {number} amount - Amount to format
 * @returns {string} - Formatted currency string
 */
function formatCurrency(amount) {
    return amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/**
 * Show notification message
 * @param {string} message - Message to display
 */
function showNotification(message) {
    // Check if notification already exists
    let notification = document.getElementById('dashboardNotification');
    
    if (!notification) {
        // Create notification element
        notification = document.createElement('div');
        notification.id = 'dashboardNotification';
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            color: #0F172A;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            font-weight: 500;
            max-width: 350px;
            animation: slideInFromRight 0.3s ease;
            border-left: 4px solid #3B82F6;
        `;
        document.body.appendChild(notification);
    }
    
    // Set message
    notification.textContent = message;
    notification.style.display = 'block';
    
    // Auto-hide after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutToRight 0.3s ease';
        setTimeout(() => {
            notification.style.display = 'none';
        }, 300);
    }, 3000);
}

// ============================================
// ADD ANIMATIONS
// ============================================

const style = document.createElement('style');
style.textContent = `
    @keyframes slideInFromRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutToRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    @keyframes balancePulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
    }
    
    /* Mobile sidebar toggle animation */
    .mobile-sidebar-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .mobile-sidebar-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .mobile-sidebar-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
`;
document.head.appendChild(style);

// ============================================
// ADDITIONAL INTERACTIVE FEATURES
// ============================================

// Highlight active nav item
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function(e) {
        if (!this.getAttribute('href').startsWith('#')) return;
        
        e.preventDefault();
        
        // Remove active class from all items
        document.querySelectorAll('.nav-item').forEach(nav => {
            nav.classList.remove('active');
        });
        
        // Add active class to clicked item
        this.classList.add('active');
        
        // Show notification
        const pageName = this.querySelector('.nav-text').textContent;
        showNotification(`📱 ${pageName} page coming soon!`);
    });
});

// Make transaction items clickable
document.querySelectorAll('.transaction-item').forEach(item => {
    item.addEventListener('click', function() {
        const transactionName = this.querySelector('.transaction-name').textContent;
        showNotification(`📋 Viewing details for: ${transactionName}`);
    });
    
    // Change cursor to pointer
    item.style.cursor = 'pointer';
});

// Make wallet items clickable
document.querySelectorAll('.wallet-item').forEach(item => {
    item.addEventListener('click', function() {
        const walletName = this.querySelector('.wallet-name').textContent;
        showNotification(`👛 Viewing ${walletName}`);
    });
    
    // Change cursor to pointer
    item.style.cursor = 'pointer';
});

// Close modals with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const activeModal = document.querySelector('.modal.active');
        if (activeModal) {
            activeModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }
});

console.log('✨ All dashboard features initialized!');
console.log('💵 Balance updated with +$300 addition!');