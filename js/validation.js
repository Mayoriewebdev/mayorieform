/**
 * Real-Time Form Validation & Password Strength Engine
 */
import { Toast } from './toast.js';

export function initFormValidation() {
  // Login Form Inputs
  const loginEmail = document.getElementById('login-email');
  const loginPassword = document.getElementById('login-password');

  // Registration Form Inputs
  const regFullName = document.getElementById('reg-fullname');
  const regUsername = document.getElementById('reg-username');
  const regEmail = document.getElementById('reg-email');
  const regPhone = document.getElementById('reg-phone');
  const regPassword = document.getElementById('reg-password');
  const regConfirmPassword = document.getElementById('reg-confirm-password');

  // Real-time listener bindings
  if (loginEmail) bindFieldValidation(loginEmail, validateEmail);
  if (loginPassword) bindFieldValidation(loginPassword, validateMinLength(6));

  if (regFullName) bindFieldValidation(regFullName, validateMinLength(2));
  if (regUsername) bindFieldValidation(regUsername, validateUsername);
  if (regEmail) bindFieldValidation(regEmail, validateEmail);
  if (regPhone) bindFieldValidation(regPhone, validatePhone);

  if (regPassword) {
    regPassword.addEventListener('input', () => {
      validatePasswordStrength(regPassword.value);
      validateField(regPassword, regPassword.value.length >= 8, 'Password must be at least 8 characters');
      if (regConfirmPassword.value) {
        validateField(regConfirmPassword, regConfirmPassword.value === regPassword.value, 'Passwords do not match');
      }
    });
  }

  if (regConfirmPassword) {
    regConfirmPassword.addEventListener('input', () => {
      validateField(regConfirmPassword, regConfirmPassword.value === regPassword.value, 'Passwords do not match');
    });
  }
}

function bindFieldValidation(inputEl, validatorFn) {
  inputEl.addEventListener('input', () => {
    const result = validatorFn(inputEl.value);
    validateField(inputEl, result.isValid, result.errorMessage);
  });
}

export function validateField(inputEl, isValid, errorMessage = '') {
  const formGroup = inputEl.closest('.form-group');
  if (!formGroup) return isValid;

  const errorEl = formGroup.querySelector('.error-message');

  if (inputEl.value.trim() === '') {
    formGroup.classList.remove('is-valid', 'is-invalid');
    if (errorEl) errorEl.style.display = 'none';
    return false;
  }

  if (isValid) {
    formGroup.classList.remove('is-invalid');
    formGroup.classList.add('is-valid');
    if (errorEl) errorEl.style.display = 'none';
  } else {
    formGroup.classList.remove('is-valid');
    formGroup.classList.add('is-invalid');
    if (errorEl) {
      errorEl.textContent = errorMessage;
      errorEl.style.display = 'flex';
    }
  }

  return isValid;
}

// Validator Helper Functions
function validateEmail(val) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return {
    isValid: emailRegex.test(val.trim()),
    errorMessage: 'Please enter a valid email address'
  };
}

function validateMinLength(minLen) {
  return (val) => ({
    isValid: val.trim().length >= minLen,
    errorMessage: `Must be at least ${minLen} characters`
  });
}

function validateUsername(val) {
  const userRegex = /^[a-zA-Z0-9_]{3,20}$/;
  return {
    isValid: userRegex.test(val.trim()),
    errorMessage: 'Username must be 3-20 characters (letters, numbers, _)'
  };
}

function validatePhone(val) {
  const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
  return {
    isValid: phoneRegex.test(val.trim()),
    errorMessage: 'Please enter a valid phone number'
  };
}

// Password Strength Scoring Engine
function validatePasswordStrength(password) {
  const strengthMeter = document.getElementById('strength-meter');
  const strengthText = document.getElementById('strength-score-text');
  if (!strengthMeter) return;

  if (!password) {
    strengthMeter.classList.remove('active', 'strength-weak', 'strength-medium', 'strength-strong', 'strength-ultra');
    return;
  }

  strengthMeter.classList.add('active');

  let score = 0;
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  strengthMeter.classList.remove('strength-weak', 'strength-medium', 'strength-strong', 'strength-ultra');

  if (score <= 2) {
    strengthMeter.classList.add('strength-weak');
    if (strengthText) strengthText.textContent = 'Weak';
  } else if (score === 3) {
    strengthMeter.classList.add('strength-medium');
    if (strengthText) strengthText.textContent = 'Medium';
  } else if (score === 4) {
    strengthMeter.classList.add('strength-strong');
    if (strengthText) strengthText.textContent = 'Strong';
  } else {
    strengthMeter.classList.add('strength-ultra');
    if (strengthText) strengthText.textContent = 'Ultra Strong';
  }
}
