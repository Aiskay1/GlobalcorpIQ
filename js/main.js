// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const siteHeader = document.querySelector('.site-header');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = siteHeader.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// FAQ accordion
document.querySelectorAll('.faq-question').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const wasOpen = item.classList.contains('open');
    item.parentElement.querySelectorAll('.faq-item').forEach((el) => el.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// FAQ tabs (visual state only — single question set for now)
document.querySelectorAll('.faq-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.faq-tab').forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
  });
});
