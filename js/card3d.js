/**
 * 3D Parallax Tilt & 180° Flip Card Interaction Logic
 */

export function init3DCard() {
  const card = document.getElementById('auth-card');
  const perspectiveContainer = document.querySelector('.auth-perspective-container');

  if (!card || !perspectiveContainer) return;

  const maxTilt = 8; // Max tilt in degrees (sub-10° as required)
  let isFlipped = false;

  // Track Mouse Movement over Perspective Container
  window.addEventListener('mousemove', (e) => {
    // Only tilt on desktop / non-touch devices
    if (window.innerWidth < 768) return;

    const rect = perspectiveContainer.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;

    // Calculate rotation angles
    const rotateYVal = (mouseX / (rect.width / 2)) * maxTilt;
    const rotateXVal = -(mouseY / (rect.height / 2)) * maxTilt;

    // Apply tilt while accounting for current flip state
    const currentBaseFlip = isFlipped ? 180 : 0;
    
    card.style.transform = `rotateY(${currentBaseFlip + rotateYVal}deg) rotateX(${rotateXVal}deg)`;
  });

  // Reset Tilt on Mouse Leave
  perspectiveContainer.addEventListener('mouseleave', () => {
    const currentBaseFlip = isFlipped ? 180 : 0;
    card.style.transform = `rotateY(${currentBaseFlip}deg) rotateX(0deg)`;
  });

  // Flip Card Action Handlers
  const flipBtns = document.querySelectorAll('.toggle-flip-btn');
  flipBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      isFlipped = !isFlipped;

      if (isFlipped) {
        card.classList.add('is-flipped');
        card.style.transform = 'rotateY(180deg) rotateX(0deg)';
      } else {
        card.classList.remove('is-flipped');
        card.style.transform = 'rotateY(0deg) rotateX(0deg)';
      }
    });
  });
}
