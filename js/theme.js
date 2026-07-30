/**
 * Dark / Light Theme Manager
 */
import { Toast } from './toast.js';

export function initThemeSwitcher() {
  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (!toggleBtn) return;

  // Retrieve saved theme or fallback to dark
  const savedTheme = localStorage.getItem('aurora-auth-theme') || 'dark';
  setTheme(savedTheme);

  toggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('aurora-auth-theme', newTheme);
    
    Toast.info('Theme Updated', `Switched to ${newTheme.toUpperCase()} mode.`, 2500);
  });
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
}
