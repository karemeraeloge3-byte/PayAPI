// Mobile Menu Toggle
const mobileBtn = document.getElementById('mobile-menu-btn');
const closeBtn = document.getElementById('close-menu-btn');
const mobileNav = document.getElementById('mobile-nav');
const overlay = document.getElementById('overlay');

function toggleMenu() {
    mobileNav.classList.toggle('active');
    overlay.classList.toggle('active');
}

mobileBtn.addEventListener('click', toggleMenu);
closeBtn.addEventListener('click', toggleMenu);
overlay.addEventListener('click', toggleMenu);

// Prevent default form submission for demo
const forms = document.querySelectorAll('form');
forms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input');
        if (input.value) {
            alert('Thank you! We will contact you at ' + input.value);
            input.value = '';
        }
    });
});
