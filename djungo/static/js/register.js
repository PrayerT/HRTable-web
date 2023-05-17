const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const loginBtn = document.getElementById('login-btn');
const registerBtn = document.getElementById('register-btn');

function toggleForm(form1, form2) {
    form1.classList.add('visible');
    form1.classList.remove('hidden');
    form2.classList.add('hidden');
    form2.classList.remove('visible');
}

loginBtn.addEventListener('click', function() {
    toggleForm(loginForm, registerForm);
});

registerBtn.addEventListener('click', function() {
    toggleForm(registerForm, loginForm);
});

const guestOption = document.getElementById('identity-guest');
const staffOption = document.getElementById('identity-staff');
const adminOption = document.getElementById('identity-admin');
const captchaGroup = document.getElementById('verification-code');

function setMaxHeight(element) {
  element.style.maxHeight = `${element.scrollHeight}px`;
}

function toggleCaptcha() {
  if (guestOption.checked) {
      captchaGroup.classList.add('collapsed');
      captchaGroup.style.maxHeight = null;
  } else {
      captchaGroup.classList.remove('collapsed');
      setMaxHeight(captchaGroup);
  }
}

guestOption.addEventListener('change', toggleCaptcha);
staffOption.addEventListener('change', toggleCaptcha);
adminOption.addEventListener('change', toggleCaptcha);

window.addEventListener('resize', () => {
  if (!captchaGroup.classList.contains('collapsed')) {
      setMaxHeight(captchaGroup);
  }
});

document.addEventListener('DOMContentLoaded', function() {
    toggleCaptcha(); // 初始化隐藏或显示校验码
});
