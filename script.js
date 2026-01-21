// Search functionality (optional)
document.querySelector('.search-icon').addEventListener('click', function() {
    const searchInput = document.querySelector('.search-input').value;
    if (searchInput.trim()) {
        alert('Searching for: ' + searchInput);
        // You can modify this to implement actual search functionality
    } else {
        alert('Please enter a search term.');
    }
});

// Navbar toggle functionality for mobile view
const panelAll = document.querySelector('.panel-all');
const panelOptions = document.querySelector('.panel-options');

panelAll.addEventListener('click', function() {
    panelOptions.classList.toggle('active');
});

// Adding hover effects to boxes
const boxes = document.querySelectorAll('.box');
boxes.forEach(function(box) {
    box.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.transition = 'transform 0.3s ease';
    });
    box.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Smooth scroll to top functionality
const backToTop = document.querySelector('.foot-panel1');
backToTop.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Cart button interaction
const cartButton = document.querySelector('.nav-cart');
cartButton.addEventListener('click', function() {
    alert('Opening Cart...');
    // You can modify this to show cart details or redirect to a cart page
});
