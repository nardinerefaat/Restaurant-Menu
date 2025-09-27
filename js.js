// Menu category toggle
const categoryButtons = document.querySelectorAll('.category-btn');
const menuCategories = document.querySelectorAll('.menu-category');

function toggleMenu(category) {
  menuCategories.forEach(menu => menu.classList.add('hidden'));
  document.getElementById(category).classList.remove('hidden');
}

categoryButtons.forEach(button => {
  button.addEventListener('click', e => {
    e.preventDefault();
    const category = button.dataset.category;
    toggleMenu(category);

    categoryButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
  });
});

// Show pizza by default
toggleMenu('pizza');

// Smooth scroll
document.querySelectorAll('nav a, .openMenu').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const sectionId = link.getAttribute('href');
    document.querySelector(sectionId).scrollIntoView({ behavior: 'smooth' });
  });
});
