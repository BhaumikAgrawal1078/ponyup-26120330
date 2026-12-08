'use strict';
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
  navigation.classList.remove('is-open');
}
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  navigation.classList.toggle('is-open', isOpen);
});
navigation.querySelectorAll('a,button').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    closeMenu();
    menuButton.focus();
  }
});

// Appointments are requests; the salon confirms availability directly.
const bookingDialog = document.querySelector('#booking-dialog');
const bookingForm = document.querySelector('#booking-form');
const bookingDate = document.querySelector('#booking-date');
function localDate() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}
document.querySelectorAll('[data-book]').forEach(button => {
  button.addEventListener('click', () => {
    bookingDate.min = localDate();
    if (button.dataset.bookCity) document.querySelector('#booking-city').value = button.dataset.bookCity;
    if (button.dataset.service) document.querySelector('#booking-service').value = button.dataset.service;
    document.querySelector('#booking-status').textContent = '';
    document.querySelector('#booking-fallback').hidden = true;
    bookingDialog.showModal();
    document.body.classList.add('booking-open');
  });
});
document.querySelector('#close-booking').addEventListener('click', () => bookingDialog.close());
bookingDialog.addEventListener('close', () => document.body.classList.remove('booking-open'));
bookingForm.addEventListener('submit', event => {
  event.preventDefault();
  bookingDate.min = localDate();
  if (!bookingForm.reportValidity()) return;
  const data = new FormData(bookingForm);
  const date = new Date(`${data.get('date')}T12:00:00`).toLocaleDateString('en-IN', {day: 'numeric', month: 'long', year: 'numeric'});
  const message = [
    'Hello Pony Up Salon, I’d like to request an appointment.', '',
    `Name: ${data.get('name').trim()}`, `Mobile: ${data.get('phone').trim()}`,
    `Salon city: ${data.get('city')}`, `Service: ${data.get('service')}`,
    `Preferred date: ${date}`, `Preferred time: ${data.get('time')}`,
    ...(data.get('notes').trim() ? [`Notes: ${data.get('notes').trim()}`] : []), '',
    'Please confirm the available time, branch address, and price. I understand this request is not a confirmed appointment.',
    'I agree to be contacted about this booking request.'
  ].join('\n');
  const url = `https://wa.me/917741007133?text=${encodeURIComponent(message)}`;
  const fallback = document.querySelector('#booking-fallback');
  fallback.href = url;
  fallback.hidden = false;
  document.querySelector('#booking-status').textContent = 'Your request is ready. Send it in WhatsApp and wait for the salon to confirm your slot. If WhatsApp didn’t open, use the link below.';
  window.open(url, '_blank', 'noopener,noreferrer');
});

// Load footage near the viewport, with motion and data-saving preferences respected.
const salonFilm = document.querySelector('#salon-film');
const filmToggle = document.querySelector('#film-toggle');
let manuallyPaused = false;
const prefersStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
function loadFilm() {
  const source = salonFilm.querySelector('source');
  if (!source.getAttribute('src')) {
    source.src = source.dataset.src;
    salonFilm.load();
  }
}
function tryPlay() {
  loadFilm();
  return salonFilm.play().catch(() => { filmToggle.textContent = 'Play preview'; });
}
filmToggle.addEventListener('click', () => {
  if (salonFilm.paused) { manuallyPaused = false; tryPlay(); }
  else { manuallyPaused = true; salonFilm.pause(); }
});
salonFilm.addEventListener('play', () => { filmToggle.textContent = 'Pause preview'; });
salonFilm.addEventListener('pause', () => { filmToggle.textContent = 'Play preview'; });
salonFilm.addEventListener('error', () => {
  document.querySelector('#video-status').textContent = 'The video preview is unavailable. You can still browse services and book a visit.';
});
if ('IntersectionObserver' in window) {
  new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !prefersStill && !manuallyPaused && !document.hidden) tryPlay();
      else salonFilm.pause();
    });
  }, { threshold: 0.25 }).observe(salonFilm);
}
document.addEventListener('visibilitychange', () => { if (document.hidden) salonFilm.pause(); });
document.querySelectorAll('[data-city]').forEach(link => {
  link.addEventListener('click', () => { document.querySelector('#branch').value = link.dataset.city; });
});
document.querySelector('#year').textContent = new Date().getFullYear();
const enquiryForm = document.querySelector('#enquiry-form');
enquiryForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!enquiryForm.reportValidity()) return;
  const data = new FormData(enquiryForm);
  const message = [
    'Hello Pony Up Salon! I’d like to enquire about a barber / hair stylist opportunity.',
    '',
    `Name: ${data.get('name').trim()}`,
    `Mobile: ${data.get('phone').trim()}`,
    `Current city: ${data.get('currentCity').trim()}`,
    `Preferred branch: ${data.get('branch')}`,
    `Experience: ${data.get('experience')}`,
    `Main skill: ${data.get('skill')}`,
    ...(data.get('message').trim() ? ['', `About my work: ${data.get('message').trim()}`] : []),
    '', 'I agree to be contacted about this enquiry and a skill assessment.'
  ].join('\n');
  const url = `https://wa.me/917741007133?text=${encodeURIComponent(message)}`;
  const fallback = document.querySelector('#whatsapp-fallback');
  fallback.href = url;
  fallback.hidden = false;
  document.querySelector('#form-status').textContent = 'Your message is ready. Tap Send in WhatsApp to submit your enquiry. If WhatsApp didn’t open, use the link below.';
  window.open(url, '_blank', 'noopener,noreferrer');
});
