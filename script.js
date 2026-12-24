const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const dropdown = document.getElementById('menuDropdown');
const dropdownToggle = document.getElementById('menuDropdownToggle');

// Mobile navigation
menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('active');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.innerHTML = open
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

// Services/menu dropdown works on click as well as hover.
dropdownToggle.addEventListener('click', () => {
  const open = dropdown.classList.toggle('open');
  dropdownToggle.setAttribute('aria-expanded', String(open));
});

// Close mobile navigation after choosing a section.
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    dropdown.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
    dropdownToggle.setAttribute('aria-expanded', 'false');
  });
});

// Menu category filters.
const filterButtons = document.querySelectorAll('.tab');
const menuCards = document.querySelectorAll('.menu-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle('active', item === button));
    menuCards.forEach((card) => {
      const shouldShow = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !shouldShow);
    });
  });
});
