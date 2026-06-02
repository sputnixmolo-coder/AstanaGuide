window.addEventListener('scroll', function() {
    const header = document.querySelector('header');

    if (window.scrollY > 50) {
        header.classList.add('sticky');
    } else {
        header.classList.remove('sticky');
    }
});

console.log('Hello, world!');

// Подсветка активного пункта меню по имени файла
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('nav ul li a');
    const current = window.location.pathname.split('/').pop() || 'index.html';
    links.forEach(a => {
        const href = a.getAttribute('href');
        if (!href) return;
        const name = href.split('/').pop();
        if (name === current) {
            a.classList.add('active');
        }
    });
});
