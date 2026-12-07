const form = document.querySelector('form');
const emailField = document.querySelector('#email');
const emailTickMark = document.querySelector('.email-tick');
const emailFieldErr = document.querySelector('.email-err');
const pwWrapper = document.querySelector('.pw-field-box');
const pwField = document.querySelector('#pw');
const pwTickMark = document.querySelector('.pw-tick');
const pwFieldToggleBtn = document.querySelector('.toggle-btn');
const pwFieldToggleBtnIcon = document.querySelector('.pw-toggle-btn-i');
const pwFieldErr = document.querySelector('.pw-err');
const pwFieldCapsAlert = document.querySelector('.capslock-on-warning');
const submissionBtn = document.querySelector('#submit');

submissionBtn.addEventListener('click', () => {
  if (form.matches(':invalid')) {
    form.classList.add('shake');
    setTimeout(() => form.classList.remove('shake'), 600);
    [emailField, pwField].find(f => f.matches(':invalid')).focus();
  }
});

form.addEventListener('submit', e => {
  pwField.setAttribute('type', 'password');
  pwFieldToggleBtnIcon.src = "../assets/images/icon-eye.svg";
  [emailField, pwField, pwFieldToggleBtn, submissionBtn].forEach(el => {
    el.setAttribute('disabled', true);
  });
  submissionBtn.classList.add('submitted');
  const [span1, span2] = submissionBtn.children;
  span1.innerHTML = 'logging';
  span2.innerHTML = 'in';
  e.preventDefault();
})

const wasChecked = {email: false, pw: false};

function changeFieldState(el, errEl, err, name, tick, box) {
  wasChecked[name] ||= true;
  if (el.matches(":valid")) {
    box ? box.classList.remove('error') : el.classList.remove('error');
    errEl.classList.remove('visible', 'error-msg');
  } else {
    box ? box.classList.add('error') : el.classList.add('error');
    errEl.classList.add('visible', 'error-msg');
    Array.from(errEl.childNodes).forEach(txt => { if (txt.nodeType === 3) txt.remove()});  
    errEl.append(err);
    tick.setAttribute('src', `../assets/images/icon-tick-16.svg`);

  }
}

const changeFieldStateCalls = {
  email: () => changeFieldState(emailField, emailFieldErr, emailField.validity.valueMissing ? 'Enter your email' : 'Enter a valid email', 'email', emailTickMark),
  pw: () => changeFieldState(pwField, pwFieldErr, 'Enter your password', 'pw', pwTickMark, pwWrapper)
}

emailField.addEventListener('keyup', () => {
  if (wasChecked.email) changeFieldStateCalls.email();
});

emailField.addEventListener('change', () => {
  wasChecked.email ||= true;
  emailTickMark.setAttribute('src', `../assets/images/icon-tick-${emailField.reportValidity() ? 20 : 16}.svg`);
});

emailField.addEventListener('invalid', e => {
  changeFieldStateCalls.email();
  emailTickMark.setAttribute('src', `../assets/images/icon-tick-16.svg`);

  e.preventDefault();
});

pwField.addEventListener('keyup', e => {
  if (wasChecked.pw) changeFieldStateCalls.pw();
  
  e.getModifierState('CapsLock') && pwField.getAttribute('type') === 'password' && e.key !== 'Tab' && e.key !== 'CapsLock' ?
  pwFieldCapsAlert.classList.add('visible') :
  pwFieldCapsAlert.classList.remove('visible');
});

pwField.addEventListener('change', () => {
  wasChecked.pw ||= true;
  pwTickMark.setAttribute('src', `../assets/images/icon-tick-${pwField.reportValidity() ? 20 : 16}.svg`);
  pwFieldCapsAlert.classList.remove('visible');
});

pwField.addEventListener('invalid', e => {
  changeFieldStateCalls.pw();
  pwTickMark.setAttribute('src', `../assets/images/icon-tick-16.svg`);

  e.preventDefault();
});


pwFieldToggleBtn.addEventListener('click', () => {
  if (pwField.getAttribute('type') === 'text') {
    pwField.setAttribute('type', 'password');
    pwFieldToggleBtnIcon.src = "../assets/images/icon-eye.svg";
  } else {
    pwField.setAttribute('type', 'text');
    pwFieldToggleBtnIcon.src = "../assets/images/icon-eye-off.svg";
  }
});
