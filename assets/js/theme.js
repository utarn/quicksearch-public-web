// QuickSearch Theme Toggle with Enhanced Features
(function() {
  const html = document.documentElement;

  // Check for saved theme or default to dark
  const currentTheme = localStorage.getItem('qs-theme') || 'dark';
  setTheme(currentTheme);

  // Listen for system theme changes
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('qs-theme')) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    });
  }

  function setTheme(theme) {
    html.setAttribute('data-bs-theme', theme);
    localStorage.setItem('qs-theme', theme);
    updateToggleUI(theme);
    
    // Emit custom event for other scripts
    window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
  }

  function updateToggleUI(theme) {
    const toggles = document.querySelectorAll('.theme-toggle');
    toggles.forEach(toggle => {
      const slider = toggle.querySelector('.theme-toggle-slider');
      const icon = slider.querySelector('i');

      if (theme === 'dark') {
        slider.style.left = '26px';
        slider.style.background = 'linear-gradient(135deg, #ff5caa 0%, #e91e7b 100%)';
        icon.className = 'bi bi-moon-fill';
        icon.style.color = '#fff';
      } else {
        slider.style.left = '2px';
        slider.style.background = 'linear-gradient(135deg, #fff 0%, #f0f4f9 100%)';
        icon.className = 'bi bi-sun-fill';
        icon.style.color = '#fbbf24';
      }
    });
  }

  function toggleTheme() {
    const currentTheme = html.getAttribute('data-bs-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  }

  // Initialize toggle buttons when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initToggleButtons);
  } else {
    initToggleButtons();
  }

  function initToggleButtons() {
    const toggles = document.querySelectorAll('.theme-toggle');
    toggles.forEach(toggle => {
      toggle.addEventListener('click', toggleTheme);
      toggle.style.cursor = 'pointer';

      // Add keyboard support
      toggle.setAttribute('role', 'button');
      toggle.setAttribute('tabindex', '0');
      
      toggle.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleTheme();
        }
      });

      // Set initial state
      const currentTheme = html.getAttribute('data-bs-theme');
      updateToggleUI(currentTheme);
    });
  }

  // Expose toggleTheme function globally
  window.qsToggleTheme = toggleTheme;
})();
