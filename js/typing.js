/* =============================================
   TYPING.JS — Typewriter Animation
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  const typingEl = document.querySelector('.typing-text');
  if (!typingEl) return;

  const roles = [
    'Frontend Developer',
    'Full Stack Developer',
    'Python Programmer',
    'UI/UX Enthusiast',
  ];

  let roleIndex = 0;
  let charIndex  = 0;
  let isDeleting = false;
  let isPaused   = false;

  const TYPING_SPEED   = 90;   // ms per char
  const DELETING_SPEED = 50;   // ms per char (faster)
  const PAUSE_AFTER    = 1800; // ms to wait after fully typed
  const PAUSE_BEFORE   = 400;  // ms before starting next word

  function type() {
    if (isPaused) return;

    const currentRole = roles[roleIndex];

    if (!isDeleting) {
      // Add character
      typingEl.textContent = currentRole.slice(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentRole.length) {
        // Fully typed — pause then delete
        isPaused = true;
        setTimeout(() => {
          isDeleting = true;
          isPaused = false;
          setTimeout(type, DELETING_SPEED);
        }, PAUSE_AFTER);
        return;
      }
    } else {
      // Remove character
      typingEl.textContent = currentRole.slice(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        // Fully deleted — move to next role
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        isPaused = true;
        setTimeout(() => {
          isPaused = false;
          setTimeout(type, TYPING_SPEED);
        }, PAUSE_BEFORE);
        return;
      }
    }

    setTimeout(type, isDeleting ? DELETING_SPEED : TYPING_SPEED);
  }

  // Kick off after a short initial delay
  setTimeout(type, 1200);

});
