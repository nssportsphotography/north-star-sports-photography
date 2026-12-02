
document.addEventListener('DOMContentLoaded', () => {

    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (!menuToggle || !mainNav) return;

    menuToggle.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('active');

        menuToggle.setAttribute('aria-expanded', isOpen);
        menuToggle.innerHTML = isOpen ? '&#10005;' : '&#9776;';
    });

    document.querySelectorAll('.nav-dropdown > a').forEach(link => {
        link.addEventListener('click', function(event) {
            if (window.innerWidth <= 1100) {
                const dropdown = this.parentElement;

                if (!dropdown.classList.contains('open') ||
                    this.getAttribute('href') === '#') {
                    event.preventDefault();
                    dropdown.classList.toggle('open');
                }
            }
        });
    });

});
