
// GSAP animations
gsap.from(".navbar", { y: -100, opacity: 0, duration: 1 });
gsap.from(".hero-text", { y: 50, opacity: 0, duration: 1.5, delay: 0.5 });
gsap.from(".cta-btn", { scale: 0.5, opacity: 0, duration: 1, delay: 1 });
gsap.to(".gallery-img", {
  opacity: 1,
  y: 0,
  duration: 1,
  stagger: 0.3,
  delay: 1.5
});

// Toggle between dark and light mode with transition
function toggleMode() {
  document.body.classList.toggle("light-mode");
}
