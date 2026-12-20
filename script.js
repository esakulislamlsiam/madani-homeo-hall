(function () {
  'use strict';

  const cfg = window.MADANI_CONFIG || {};

  if (cfg.demo) {
    const db = document.getElementById('demo-bar');
    if (db) db.hidden = false;
  }

  // Mobile navigation
  const menuBtn = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mobileNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mobileNav.hidden = true;
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Gallery Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const mediaCards = document.querySelectorAll('.media-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      mediaCards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        card.hidden = target !== 'all' && cat !== target;
      });
    });
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-caption');
  const lbClose = document.getElementById('lb-close');

  document.querySelectorAll('.media-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!lightbox || !lbImg || !lbCap) return;
      lbImg.src = btn.getAttribute('data-img') || '';
      lbCap.textContent = btn.getAttribute('data-caption') || '';
      lightbox.hidden = false;
    });
  });

  function closeLb() {
    if (lightbox) lightbox.hidden = true;
  }
  if (lbClose) lbClose.addEventListener('click', closeLb);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLb();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLb();
  });

  // Booking Form -> Demo Dashboard + WhatsApp
  const form = document.getElementById('serial-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const err = document.getElementById('form-error');
      const info = document.getElementById('form-info');
      if (err) err.hidden = true;
      if (info) info.hidden = true;

      const name = (document.getElementById('f-name')?.value || '').trim();
      const phone = (document.getElementById('f-phone')?.value || '').trim();
      const age = (document.getElementById('f-age')?.value || '').trim();
      const area = (document.getElementById('f-area')?.value || '').trim();
      const problem = (document.getElementById('f-problem')?.value || '').trim();

      if (!name || !phone || !age) {
        if (err) {
          err.textContent = 'অনুগ্রহ করে রোগীর নাম, মোবাইল নম্বর এবং বয়স লিখুন।';
          err.hidden = false;
        }
        return;
      }

      const store = JSON.parse(localStorage.getItem('mhh_demo_bookings_v1') || '[]');
      store.unshift({
        id: Date.now(),
        name,
        phone,
        age,
        area,
        problem,
        createdAt: new Date().toISOString()
      });
      localStorage.setItem('mhh_demo_bookings_v1', JSON.stringify(store));

      const msg = `আসসালামু আলাইকুম, আমি মাদানী হোমিও হলের (মাওলানা মারুফ হাসান) সিরিয়াল ও পরামর্শ নিতে চাই।\nনাম: ${name}\nমোবাইল: ${phone}\nবয়স: ${age}${area ? '\nঠিকানা: ' + area : ''}${problem ? '\nসমস্যা: ' + problem : ''}`;
      const waUrl = `https://wa.me/${cfg.whatsappIntl || '8801835059716'}?text=${encodeURIComponent(msg)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      if (info) {
        info.textContent = 'আপনার তথ্যসহ WhatsApp খোলা হয়েছে।';
        info.hidden = false;
      }
    });
  }
})();
