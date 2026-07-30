/**
 * OTP Verification Modal & Registration Success Modal Controllers
 */
import { Toast } from './toast.js';

export function initModals() {
  const otpModal = document.getElementById('otp-modal');
  const successModal = document.getElementById('success-modal');

  // Bind close buttons
  document.querySelectorAll('.modal-close-btn, .modal-backdrop').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (e.target === el) {
        closeModal(otpModal);
        closeModal(successModal);
      }
    });
  });

  // OTP 6-Digit Pins Auto-Advance Logic
  const otpInputs = document.querySelectorAll('.otp-digit-input');
  otpInputs.forEach((input, index) => {
    input.addEventListener('input', (e) => {
      const val = e.target.value;
      if (val.length === 1 && index < otpInputs.length - 1) {
        otpInputs[index + 1].focus();
      }
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !input.value && index > 0) {
        otpInputs[index - 1].focus();
      }
    });

    input.addEventListener('paste', (e) => {
      e.preventDefault();
      const pasted = e.clipboardData.getData('text').trim().replace(/[^0-9]/g, '');
      if (pasted) {
        pasted.split('').forEach((char, i) => {
          if (otpInputs[i]) {
            otpInputs[i].value = char;
          }
        });
        const nextFocusIndex = Math.min(pasted.length, otpInputs.length - 1);
        otpInputs[nextFocusIndex].focus();
      }
    });
  });

  // Verify OTP Form Submission
  const otpForm = document.getElementById('otp-form');
  if (otpForm) {
    otpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = Array.from(otpInputs).map((i) => i.value).join('');
      if (code.length < 6) {
        Toast.error('Invalid Code', 'Please enter all 6 digits of your verification code.', 3000);
        return;
      }

      const submitBtn = otpForm.querySelector('button[type="submit"]');
      submitBtn.classList.add('is-loading');

      setTimeout(() => {
        submitBtn.classList.remove('is-loading');
        closeModal(otpModal);
        showSuccessModal();
        Toast.success('Verified!', 'Your email has been successfully verified.', 4000);
      }, 1200);
    });
  }

  // OTP Resend Countdown Timer
  const resendBtn = document.getElementById('otp-resend-btn');
  if (resendBtn) {
    resendBtn.addEventListener('click', () => {
      startOtpTimer(30);
      Toast.info('Code Sent', 'A new 6-digit code has been dispatched to your email.', 3000);
    });
  }
}

export function openOtpModal(email = 'user@domain.com') {
  const otpModal = document.getElementById('otp-modal');
  const otpEmailTarget = document.getElementById('otp-email-target');
  if (otpEmailTarget) otpEmailTarget.textContent = email;

  if (otpModal) {
    otpModal.classList.add('is-active');
    startOtpTimer(30);
    const firstInput = otpModal.querySelector('.otp-digit-input');
    if (firstInput) setTimeout(() => firstInput.focus(), 200);
  }
}

export function showSuccessModal() {
  const successModal = document.getElementById('success-modal');
  if (successModal) {
    successModal.classList.add('is-active');
  }
}

export function closeModal(modalEl) {
  if (modalEl) modalEl.classList.remove('is-active');
}

function startOtpTimer(seconds) {
  const timerText = document.getElementById('otp-timer-count');
  const resendBtn = document.getElementById('otp-resend-btn');
  if (!timerText || !resendBtn) return;

  resendBtn.disabled = true;
  let remaining = seconds;

  timerText.textContent = `(${remaining}s)`;

  const interval = setInterval(() => {
    remaining--;
    if (remaining <= 0) {
      clearInterval(interval);
      timerText.textContent = '';
      resendBtn.disabled = false;
    } else {
      timerText.textContent = `(${remaining}s)`;
    }
  }, 1000);
}
