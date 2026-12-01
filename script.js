
// Enable JavaScript
document.documentElement.classList.add('js');

// Mobile navigation
const toggle = document.querySelector('#menu-toggle');
const nav = document.querySelector('#main-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

// Automatically update the copyright year
const year = document.querySelector('#year');

if (year) {
  year.textContent = new Date().getFullYear();
}

// Back-to-top button
const backTop = document.querySelector('#back-top');

if (backTop) {
  backTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
// JavaScript Document