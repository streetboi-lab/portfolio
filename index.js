// Subtle parallax effect on hero background when scrolling
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  
  const scrollPos = window.scrollY;
  hero.style.backgroundPositionY = ${scrollPos * 0.4}px;
});
