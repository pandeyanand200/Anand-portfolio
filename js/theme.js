/* =============================================
   THEME.JS — Dark / Light Mode Toggle
   Persists to localStorage
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;

  /* ---- Load saved preference ---- */
  const saved = localStorage.getItem('portfolio-theme');
  if (saved === 'light') {
    enableLight();
  } else {
    enableDark(); // dark is default
  }

  /* ---- Toggle on button click ---- */
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      if (body.classList.contains('light-mode')) {
        enableDark();
        localStorage.setItem('portfolio-theme', 'dark');
      } else {
        enableLight();
        localStorage.setItem('portfolio-theme', 'light');
      }
    });
  }

  function enableLight() {
    body.classList.add('light-mode');
    if (themeToggle) {
      themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
      themeToggle.setAttribute('title', 'Switch to Dark Mode');
    }
  }

  function enableDark() {
    body.classList.remove('light-mode');
    if (themeToggle) {
      themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
      themeToggle.setAttribute('title', 'Switch to Light Mode');
    }
  }

});
