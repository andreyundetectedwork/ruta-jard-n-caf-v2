document.addEventListener('DOMContentLoaded', () => {

  // 1. Mobile Menu Toggle
  const burgerBtn = document.getElementById('burger-btn');
  const navMenu = document.getElementById('nav-menu');

  if (burgerBtn && navMenu) {
    burgerBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    // Close menu when link is clicked
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }

  // 2. Menu Category Tabs Filter
  const menuTabs = document.querySelectorAll('.menu-tab-btn');
  const categoryBlocks = document.querySelectorAll('.menu-category-block');

  if (menuTabs.length > 0 && categoryBlocks.length > 0) {
    menuTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Update active tab button
        menuTabs.forEach(btn => btn.classList.remove('active'));
        tab.classList.add('active');

        const selectedCategory = tab.getAttribute('data-category');

        categoryBlocks.forEach(block => {
          if (selectedCategory === 'all') {
            block.style.display = 'block';
          } else {
            const blockCat = block.getAttribute('data-cat');
            if (blockCat === selectedCategory) {
              block.style.display = 'block';
            } else {
              block.style.display = 'none';
            }
          }
        });
      });
    });
  }

  // 3. Reviews Slider Navigation
  const reviewsTrack = document.getElementById('reviews-track');
  const prevBtn = document.getElementById('prev-review');
  const nextBtn = document.getElementById('next-review');

  if (reviewsTrack && prevBtn && nextBtn) {
    const scrollAmount = 340; // Approx card width + gap

    prevBtn.addEventListener('click', () => {
      reviewsTrack.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', () => {
      reviewsTrack.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
  }

  // 4. Header Shadow on Scroll
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.05)';
      } else {
        header.style.boxShadow = 'none';
      }
    });
  }

});