/**
 * Main Application Entry Point & Event Orchestrator
 */
import { initBackground } from './background.js';
import { init3DCard } from './card3d.js';
import { initThemeSwitcher } from './theme.js';
import { initFormValidation } from './validation.js';
import { initModals, openOtpModal } from './modals.js';
import { attachRippleEffect, initCustomCursor, generateSecurePassword } from './utils.js';
import { Toast } from './toast.js';

document.addEventListener('DOMContentLoaded', () => {
  // Dismiss Preloader
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.querySelector('.preloader-bar-fill');

  if (preloaderBar) preloaderBar.style.width = '100%';

  setTimeout(() => {
    if (preloader) preloader.classList.add('fade-out');
  }, 600);

  // Initialize Core Systems
  initBackground();
  init3DCard();
  initThemeSwitcher();
  initFormValidation();
  initModals();
  initCustomCursor();

  // Attach Ripple Effect to Buttons
  document.querySelectorAll('.btn-primary, .btn-social, .theme-toggle-btn').forEach((btn) => {
    attachRippleEffect(btn);
  });

  // Password Visibility Toggle Buttons
  document.querySelectorAll('.toggle-password-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const inputWrapper = btn.closest('.input-wrapper');
      const input = inputWrapper.querySelector('input');
      const eyeIcon = btn.querySelector('.icon-eye');
      const eyeOffIcon = btn.querySelector('.icon-eye-off');

      if (input.type === 'password') {
        input.type = 'text';
        eyeIcon.style.display = 'none';
        eyeOffIcon.style.display = 'block';
      } else {
        input.type = 'password';
        eyeIcon.style.display = 'block';
        eyeOffIcon.style.display = 'none';
      }
    });
  });

  // Password Generator Popover Action
  const generatePassBtn = document.getElementById('generate-password-btn');
  const regPasswordInput = document.getElementById('reg-password');
  const regConfirmPasswordInput = document.getElementById('reg-confirm-password');

  if (generatePassBtn && regPasswordInput) {
    generatePassBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const securePass = generateSecurePassword(16);
      regPasswordInput.value = securePass;
      if (regConfirmPasswordInput) regConfirmPasswordInput.value = securePass;

      // Trigger input validation updates
      regPasswordInput.dispatchEvent(new Event('input'));
      if (regConfirmPasswordInput) regConfirmPasswordInput.dispatchEvent(new Event('input'));

      // Copy to clipboard
      navigator.clipboard.writeText(securePass).then(() => {
        Toast.success('Password Generated', 'Copied secure 16-character password to clipboard!', 3500);
      });
    });
  }

  // Login Form Submission Logic
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const emailInput = document.getElementById('login-email');
      const passwordInput = document.getElementById('login-password');
      const submitBtn = loginForm.querySelector('button[type="submit"]');

      if (!emailInput.value || !passwordInput.value) {
        Toast.error('Missing Credentials', 'Please enter your email and password.', 3000);
        return;
      }

      submitBtn.classList.add('is-loading');

      // Simulate Authentication Request
      setTimeout(() => {
        submitBtn.classList.remove('is-loading');
        Toast.success('Welcome Back!', `Signed in successfully as ${emailInput.value}`, 4000);
      }, 1500);
    });
  }

  // Registration Form Submission Logic
  const registrationForm = document.getElementById('registration-form');
  if (registrationForm) {
    registrationForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const emailInput = document.getElementById('reg-email');
      const termsCheckbox = document.getElementById('reg-terms');
      const submitBtn = registrationForm.querySelector('button[type="submit"]');

      if (!termsCheckbox.checked) {
        Toast.warning('Terms & Conditions', 'Please accept the terms to create your account.', 3500);
        return;
      }

      submitBtn.classList.add('is-loading');

      // Simulate Registration Step -> Open OTP Modal
      setTimeout(() => {
        submitBtn.classList.remove('is-loading');
        openOtpModal(emailInput.value || 'alex.morgan@company.io');
        Toast.info('Verification Required', 'Please enter the 6-digit code sent to your email.', 3500);
      }, 1400);
    });
  }

  // Social OAuth Click Handler
  document.querySelectorAll('.btn-social').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const provider = btn.getAttribute('data-provider') || 'OAuth';
      Toast.info(`${provider} Auth`, `Initiating secure single sign-on via ${provider}...`, 3000);
    });
  });
});
