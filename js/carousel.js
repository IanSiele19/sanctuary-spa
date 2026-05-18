// ============================================
// CAROUSEL FUNCTIONALITY
// ============================================

const carouselData = [
  {
    id: 1,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663591878697/5x2ynXdQkbEaTNwGRshBNB/sanctuary-soaking-therapy-Ji52yfVcro37Kd4ceDAbwW.webp',
    title: 'Soaking Therapy',
    description: 'Our signature experience: Scripture, worship, and rest in warm waters infused with essential oils and rose petals.',
  },
  {
    id: 2,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663591878697/5x2ynXdQkbEaTNwGRshBNB/sanctuary-massage-therapy-fNxTtXQoZuyP6JY6rCh7ju.webp',
    title: 'Therapeutic Massage',
    description: 'Professional massage therapy designed to release tension, restore balance, and reconnect you with your body.',
  },
  {
    id: 3,
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663591878697/5x2ynXdQkbEaTNwGRshBNB/sanctuary-facial-treatment-Rm2efk94W3oT5T9Y65dUS3.webp',
    title: 'Premium Facial Treatment',
    description: 'Luxurious skincare treatments that nourish your skin while calming your mind and spirit.',
  },
];

let currentSlide = 0;
let autoPlayInterval;

// Initialize carousel
function initCarousel() {
  renderDots();
  updateCarousel();
  startAutoPlay();
}

// Render carousel dots
function renderDots() {
  const dotsContainer = document.getElementById('carouselDots');
  dotsContainer.innerHTML = '';
  
  carouselData.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.className = `carousel-dot ${index === currentSlide ? 'active' : ''}`;
    dot.onclick = () => goToSlide(index);
    dotsContainer.appendChild(dot);
  });
}

// Update carousel display
function updateCarousel() {
  const data = carouselData[currentSlide];
  document.getElementById('carouselImage').src = data.image;
  document.getElementById('carouselTitle').textContent = data.title;
  document.getElementById('carouselDescription').textContent = data.description;
  renderDots();
}

// Go to specific slide
function goToSlide(index) {
  currentSlide = index;
  updateCarousel();
  resetAutoPlay();
}

// Next slide
function nextSlide() {
  currentSlide = (currentSlide + 1) % carouselData.length;
  updateCarousel();
  resetAutoPlay();
}

// Previous slide
function prevSlide() {
  currentSlide = (currentSlide - 1 + carouselData.length) % carouselData.length;
  updateCarousel();
  resetAutoPlay();
}

// Auto-play carousel
function startAutoPlay() {
  autoPlayInterval = setInterval(() => {
    nextSlide();
  }, 5000);
}

// Reset auto-play
function resetAutoPlay() {
  clearInterval(autoPlayInterval);
  startAutoPlay();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initCarousel);
