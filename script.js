const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById('progress').style.width = (max > 0 ? window.scrollY / max * 100 : 0) + '%';
});
document.getElementById('year').textContent = new Date().getFullYear();


const contactCard = document.getElementById('contactCard');
const contactCardOpen = document.getElementById('contactCardOpen');
const contactCardClose = contactCard.querySelector('.contact-card-close');
let contactCardPreviousFocus = null;
function openContactCard() {
  contactCardPreviousFocus = document.activeElement;
  contactCard.hidden = false;
  document.body.classList.add('contact-card-open');
  contactCardClose.focus();
}
function closeContactCard() {
  contactCard.hidden = true;
  document.body.classList.remove('contact-card-open');
  contactCardPreviousFocus?.focus();
}
contactCardOpen.addEventListener('click', openContactCard);
contactCardClose.addEventListener('click', closeContactCard);
contactCard.addEventListener('click', event => {
  if (event.target === contactCard) closeContactCard();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !contactCard.hidden) closeContactCard();
});
