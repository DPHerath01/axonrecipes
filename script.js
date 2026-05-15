const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const themeToggle = document.getElementById('themeToggle');
const backToTop = document.getElementById('backToTop');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const latestGrid = document.getElementById('latestGrid');
const newsletterForm = document.getElementById('newsletterForm');
const commentForm = document.getElementById('commentForm');
const contactForm = document.getElementById('contactForm');
const saveRecipe = document.getElementById('saveRecipe');
const searchInput = document.getElementById('searchInput');
const categoryFilters = document.getElementById('categoryFilters');
const recipeGrid = document.getElementById('recipeGrid');
const sliderPrev = document.getElementById('sliderPrev');
const sliderNext = document.getElementById('sliderNext');
const slides = [...document.querySelectorAll('.slider-card')];
const progressBar = document.getElementById('progressBar');
let currentSlide = 0;
let loadCount = 1;

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('hidden');
  toast.classList.add('visible');
  setTimeout(() => {
    toast.classList.remove('visible');
    toast.classList.add('hidden');
  }, 2200);
}

function toggleMenu() {
  if (!mobileMenu) return;
  mobileMenu.classList.toggle('hidden');
}

function toggleTheme() {
  document.documentElement.classList.toggle('light-mode');
}

function updateSlide(index) {
  slides.forEach((slide, idx) => {
    slide.style.opacity = idx === index ? '1' : '0.45';
    slide.style.transform = idx === index ? 'scale(1)' : 'scale(0.98)';
  });
}

function rotateSlide(direction = 1) {
  if (!slides.length) return;
  currentSlide = (currentSlide + direction + slides.length) % slides.length;
  updateSlide(currentSlide);
}

function handleScroll() {
  if (!backToTop) return;
  backToTop.classList.toggle('hidden', window.scrollY < 400);
  if (progressBar) {
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = height ? (window.scrollY / height) * 100 : 0;
    progressBar.style.width = `${progress}%`;
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function loadMoreRecipes() {
  if (!latestGrid || loadCount >= 2) return;
  const cards = latestGrid.querySelectorAll('.recipe-card');
  cards.forEach(card => {
    const clone = card.cloneNode(true);
    latestGrid.appendChild(clone);
  });
  loadCount += 1;
  showToast('More recipes loaded');
  if (loadCount >= 2) {
    loadMoreBtn.textContent = 'No more recipes';
    loadMoreBtn.disabled = true;
  }
}

function handleNewsletter(event) {
  event.preventDefault();
  showToast('Thanks for subscribing!');
  newsletterForm?.reset();
}

function handleContact(event) {
  event.preventDefault();
  showToast('Message sent. Thank you!');
  contactForm?.reset();
  commentForm?.reset();
}

function handleSaveRecipe() {
  showToast('Recipe saved to favorites');
}

function filterRecipes(category = 'all') {
  if (!recipeGrid) return;
  const cards = recipeGrid.querySelectorAll('.recipe-card');
  cards.forEach(card => {
    const cardCategory = card.dataset.category;
    card.style.display = category === 'all' || cardCategory === category ? 'grid' : 'none';
  });
}

function handleCategoryClick(event) {
  if (!event.target.matches('.filter-pill')) return;
  const pills = categoryFilters.querySelectorAll('.filter-pill');
  pills.forEach(pill => pill.classList.remove('active'));
  event.target.classList.add('active');
  filterRecipes(event.target.dataset.filter);
}

function handleSearch(event) {
  if (event.key && event.key !== 'Enter') return;
  const query = searchInput.value.trim().toLowerCase();
  if (!recipeGrid) return;
  const cards = recipeGrid.querySelectorAll('.recipe-card');
  if (!query) {
    cards.forEach(card => card.style.display = 'grid');
    return;
  }
  cards.forEach(card => {
    const title = card.dataset.title.toLowerCase();
    const meta = card.dataset.meta.toLowerCase();
    const category = card.dataset.category.toLowerCase();
    const match = title.includes(query) || meta.includes(query) || category.includes(query);
    card.style.display = match ? 'grid' : 'none';
  });
}

function enforceBlankTargets() {
  document.querySelectorAll('a').forEach(link => {
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  enforceBlankTargets();
  updateSlide(0);
  menuToggle?.addEventListener('click', toggleMenu);
  themeToggle?.addEventListener('click', toggleTheme);
  backToTop?.addEventListener('click', scrollToTop);
  sliderPrev?.addEventListener('click', () => rotateSlide(-1));
  sliderNext?.addEventListener('click', () => rotateSlide(1));
  loadMoreBtn?.addEventListener('click', loadMoreRecipes);
  newsletterForm?.addEventListener('submit', handleNewsletter);
  commentForm?.addEventListener('submit', handleContact);
  contactForm?.addEventListener('submit', handleContact);
  saveRecipe?.addEventListener('click', handleSaveRecipe);
  window.addEventListener('scroll', handleScroll);
  categoryFilters?.addEventListener('click', handleCategoryClick);
  searchInput?.addEventListener('keypress', handleSearch);
});
