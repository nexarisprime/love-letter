document.addEventListener('DOMContentLoaded', function() {
    const mainContent = document.querySelector('.main-content');
    const navLinks = document.querySelectorAll('.main-nav a');
    const hamburger = document.querySelector('.hamburger');
    const mainNav = document.querySelector('.main-nav');

    // Toggle mobile navigation
    hamburger.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });

    // Function to load page content
    function loadPage(page) {
        fetch(page)
            .then(response => response.text())
            .then(data => {
                mainContent.innerHTML = data;
                // Animate the new content
                gsap.from('.page-section > *', {
                    duration: 0.8,
                    y: 50,
                    opacity: 0,
                    stagger: 0.2,
                    ease: 'power3.out'
                });
            })
            .catch(error => console.error('Error loading page:', error));
    }

    // Load home page by default
    loadPage('home.html');

    // Handle navigation clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');

            // Remove active class from all links
            navLinks.forEach(link => link.classList.remove('active'));

            // Add active class to the clicked link
            this.classList.add('active');

            loadPage(page);
        });
    });
});
