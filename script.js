// Muestra cada bloque la primera vez que entra en pantalla.
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!motion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }
  });

  for (const block of document.querySelectorAll('[data-reveal]')) {
    if (block.getBoundingClientRect().top >= window.innerHeight) {
      block.classList.add('will-reveal');
      observer.observe(block);
    }
  }
}

// La barra superior indica cuánto queda por recorrer.
const progress = document.querySelector('.progress');
let pendingFrame = false;

function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const fraction = scrollable > 0 ? window.scrollY / scrollable : 0;
  progress.style.transform = 'scaleX(' + Math.min(1, Math.max(0, fraction)) + ')';
  pendingFrame = false;
}

function requestProgressUpdate() {
  if (!pendingFrame) {
    pendingFrame = true;
    window.requestAnimationFrame(updateProgress);
  }
}

window.addEventListener('scroll', requestProgressUpdate, { passive: true });
window.addEventListener('resize', requestProgressUpdate);
window.addEventListener('load', requestProgressUpdate);
updateProgress();
