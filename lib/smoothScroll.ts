export function initSmoothScroll() {
  let current = window.scrollY;
  let target = window.scrollY;

  const ease = 0.08;

  function animate() {
    target = window.scrollY;
    current += (target - current) * ease;

    window.scrollTo(0, current);

    requestAnimationFrame(animate);
  }

  animate();
}