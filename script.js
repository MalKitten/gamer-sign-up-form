function showErrors(valid, el, msgEl, errMsg, stat, statMsg, tick) {
  msgEl.innerHTML = '';
  stat.innerHTML = statMsg;
  if (valid && statMsg !== 'INVALID') {
    stat.classList.add('highlight');
    if (tick) tick.setAttribute('src', 'assets/images/icon-tick-20.svg');
  } else {
    stat.classList.remove('highlight');
    if (tick) tick.setAttribute('src', 'assets/images/icon-tick-16.svg');
  }
  if (valid) {
    el.classList.remove('error');
    msgEl.classList.remove('error-msg');
    if (errMsg) {
      msgEl.innerHTML = errMsg;
    }

    stat.classList.remove('error-msg');
  } else {
    el.classList.add('error');
    msgEl.classList.add('error-msg');
    const warnImg = document.createElement('img');
    warnImg.setAttribute('alt', '');
    warnImg.setAttribute('src', 'assets/images/icon-alert.svg');

    msgEl.append(warnImg);
    msgEl.append(errMsg);

    stat.classList.add('error-msg');
  }
}

function manageFrom() {
  const formBlock = document.querySelector('.form-block');
  const form = document.querySelector('form');
  const successSubmissionCard = document.querySelector('.success-submission-card');
  const operatorId = document.querySelector('.operator-id');
  const operatorIdSuccessCard = document.querySelector(".operator-id-success-card");
  const allFields = document.querySelectorAll('input');
  const callsignField = document.querySelector('#callsign');
  const emailField = document.querySelector('#email');
  const passwordField = document.querySelector('#password');
  const pwMeterGrid = document.querySelector('.meter-grid');
  const passwordToggleBtn = document.querySelector('#password-toggle-button');
  const confirmPwField = document.querySelector('#confirm-pw');
  const confirmPwToggleBtn = document.querySelector('#confirm-pw-toggle-button');
  const passwordToggleImg = document.querySelector('#password-toggle-img');
  const confirmPwtoggleImg = document.querySelector('#confirm-pw-toggle-img');
  const termsBox = document.querySelector('#terms');
  const submitBtn = document.querySelector('#submit');
  const readyCount = document.querySelectorAll('.ready-count');

  const pwVisibility = {
    password: {visible: false, fieldEl: passwordField ,btn: passwordToggleBtn, img: passwordToggleImg},
    confirmPw: {visible: false, fieldEl: confirmPwField, btn: confirmPwToggleBtn,  img: confirmPwtoggleImg},
    visibiltySwitch: (field, visible = !pwVisibility[field].visible) => {
      pwVisibility[field].visible = visible;
      if (visible) {
        pwVisibility[field].fieldEl.setAttribute('type', 'text');        
        pwVisibility[field].btn.setAttribute('aria-label', 'Hide password');
        pwVisibility[field].img.setAttribute('src', 'assets/images/icon-eye-off.svg');
        pwVisibility[field].img.setAttribute('alt', 'hide password');
      } else {
        pwVisibility[field].fieldEl.setAttribute('type', 'password');          
        pwVisibility[field].btn.setAttribute('aria-label', 'Show password');
        pwVisibility[field].img.setAttribute('src', 'assets/images/icon-eye.svg');
        pwVisibility[field].img.setAttribute('alt', 'show password');
      }
    }
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    pwVisibility.visibiltySwitch('password', false);
    pwVisibility.visibiltySwitch('confirmPw', false);
    submitBtn.innerHTML = 'Transmitting_';
    submitBtn.classList.add('submitted');
    form.setAttribute('aria-busy', true);
    [...allFields, passwordToggleBtn, confirmPwToggleBtn, submitBtn].forEach(f => {
      f.setAttribute('disabled', true);
    });
    setTimeout(() => successfulSubmition(), 2000);
  });

  function successfulSubmition() {
    readyCount.forEach(e => e.innerText = 'PROVISIONED');
    for (const e of Object.values(stats)) e.innerText = 'LOCKED';
    operatorIdSuccessCard.innerText = operatorId.innerText;
    form.remove();
    successSubmissionCard.classList.add('visible');
    successSubmissionCard.querySelector('h2').focus();
    successSubmissionCard.querySelector('button').addEventListener('click', () => {
      window.location.href='signin/index.html';
    })
  }

  submitBtn.addEventListener('click', () => {
    if (!form.checkValidity()) {
      let numberInvalidFields = 0;
      let firstInvalidField;
      allFields.forEach(f => {
        if (f.matches(':invalid')) {
          numberInvalidFields++;
          firstInvalidField ??= f;
        }
      });
      firstInvalidField.focus();
      const announceCard = document.createElement('div');
      announceCard.classList.add('fields-remaining');
      document.body.appendChild(announceCard);
      announceCard.innerText = `${numberInvalidFields} ${numberInvalidFields > 1 ? 'fields' : 'field'} ${numberInvalidFields < 2 ? 'needs' : 'need'} attention`;
      formBlock.classList.add('shake');
      const funArr = [
        () => {announceCard.classList.add('visible'); formBlock.classList.remove('shake')},
        () => announceCard.classList.remove('visible'),
        () => announceCard.remove()
      ];

      const timers = [600, 6000, 600];
      let time = 0;
      timers.forEach((t, i) => {
        time += t;
        setTimeout(() => funArr[i](), time);
      });
    }
  });

  const errorMessages = {
    callsign: {
      default: '3–20 characters: letters, numbers, _ or -',
      empty: 'Enter a callsign',
      mismatch: 'Use letters, numbers, _ or - only',
      short: 'Use at least 3 characters',
      long: 'Use 20 characters or fewer'
    },
    email: {
      empty: 'Enter your email',
      mismatch: 'Enter a valid email, like you@example.com',
    },
    password: {
      default: 'At least 8 characters',
      empty: 'Enter a password',
      short: 'Use at least 8 characters'
    },
    confirmPw: {
      empty: 'Confirm your password',
      custom: "Passwords don't match"
    },
    terms: {empty: 'Accept the terms to continue'}
  };

  const stats = {
    callsign: document.querySelector('dd.callsign'),
    email: document.querySelector('dd.email'),
    password: document.querySelector('dd.password'),
    confirmPw: document.querySelector('dd.confirm-pw'),
    terms: document.querySelector('dd.terms')
  };
  

  const allFieldsRelatedProperties = {
    callsign: {
      name: 'callsign',
      currentEl: callsignField,
      validationMsg: document.querySelector('#callsign-error'),
      statDetail: stats.callsign,
      checkedBefore: false,
      tick: document.querySelector('.tick.callsign')
    },
    email: {
      name: 'email',
      currentEl: emailField,
      validationMsg: document.querySelector('#email-error'),
      statDetail: stats.email,
      checkedBefore: false,
      tick: document.querySelector('.tick.email')
    },
    password: {
      name: 'password',
      currentEl: passwordField,
      box: document.querySelector('.password-box'),
      validationMsg: document.querySelector('#password-error'),
      capsLockWarning: document.querySelector('#password-caps-on'),
      statDetail: stats.password,
      checkedBefore: false,
      tick: document.querySelector('.tick.password')
    },
    confirmPw: {
      name: 'confirmPw',
      currentEl: confirmPwField,
      box: document.querySelector('.confirm-pw-box'),
      validationMsg: document.querySelector('#confirm-pw-error'),
      capsLockWarning: document.querySelector('#confirm-pw-caps-on'),
      statDetail: stats.confirmPw,
      checkedBefore: false,
      tick: document.querySelector('.tick.confirm-pw')
    },
    terms: {
      name: 'terms',
      currentEl: termsBox,
      validationMsg: document.querySelector('#terms-error'),
      statDetail: stats.terms,
      checkedBefore: false
    },
  };
  
  for (const {name, currentEl, box, validationMsg, capsLockWarning, statDetail, tick} of Object.values(allFieldsRelatedProperties)) {

    const element = box || currentEl;

    fieldManager(element, currentEl, validationMsg, errorMessages[name], statDetail);

    function fieldManager (el, f, msgEl, errors, stat, tick) {
      f.addEventListener('invalid', event => {
        let error, statMsg;
        if (f.validity.valueMissing) {
          error = errors.empty;
          statMsg = name === 'terms' ? 'Required' : 'Missing';
        } else if (f.validity.patternMismatch || f.validity.typeMismatch) {
          error = errors.mismatch;
          statMsg = 'Malformed';
        } else if (f.validity.tooShort) {
          error = errors.short;
          statMsg = 'Too short';
        } else if (f.validity.tooLong) {
          error = errors.long;
          statMsg = 'Too long';
        } else {
          error = errors.custom;
          statMsg = "Mismatch";
        }
        showErrors(false, el, msgEl, error, stat, statMsg, f.nextElementSibling);
        event.preventDefault();
      })

      f.addEventListener('change', () => {
        allFieldsRelatedProperties[name].checkedBefore = true;
        capsLockWarning?.classList?.remove('visible');
        if (name === 'callsign') {
          const callsign = f.value.trim();
          f.value = callsign;
          operatorId.classList.add('highlight');
          operatorId.innerText = callsign;
        }
        if (f.checkValidity()) {
          showErrors(true, el, msgEl, errors.default, stat, 'OK', f.nextElementSibling);
        } 

        let count = 0;
        for (const field of allFields) {
          if (field.matches(':valid')) count++;
        }
        readyCount.forEach(e => {
          e.innerText = `${count}/5 ready`
          count === 5 ? e.classList.add('complete') : e.classList.remove('complete');
        });
      });

      f.addEventListener('keyup', e => {
        
        if (name === 'callsign' && f.matches(':invalid')) {
          operatorId.innerText = 'UNASSIGNED';
          operatorId.classList.remove('highlight');
          f.nextElementSibling.setAttribute('src', 'assets/images/icon-tick-16.svg');
        } else if (name === 'password') {
          scorePw(f);
          pwCapsWarn(e, capsLockWarning, name);  
          confirmPwField.setCustomValidity(passwordField.value === confirmPwField.value ? '' : 'Passwords do not match');
          if (allFieldsRelatedProperties.confirmPw.checkedBefore && confirmPwField.reportValidity()) {
            showErrors(
              true,
              allFieldsRelatedProperties.confirmPw.box,
              allFieldsRelatedProperties.confirmPw.validationMsg,
              '',
              allFieldsRelatedProperties.confirmPw.statDetail,
              'OK',
              confirmPwField.nextElementSibling
            );
          }
        } else if (name === 'confirmPw') {
          confirmPwField.setCustomValidity(passwordField.value === confirmPwField.value ? '' : 'Passwords do not match');
          pwCapsWarn(e, capsLockWarning, name);
        }

        if (allFieldsRelatedProperties[name].checkedBefore && f.reportValidity()) showErrors(true, el, msgEl, errors.default, stat, 'OK', tick);
      })
    }
  };

  passwordToggleBtn.addEventListener('click', () => pwVisibility.visibiltySwitch('password'));

  confirmPwToggleBtn.addEventListener('click', () => pwVisibility.visibiltySwitch('confirmPw'));

  function scorePw(f) {
    const val = f.value;
    const valLen = val.length
    let score = 0;
    if (valLen >= 8) {
      if (valLen >= 12) score++;
      if (/(?=.*[a-z])(?=.*[A-Z])/.test(val)) score++;
      if (/[\d]/.test(val)) score++;
      if (/[^\w\d]/.test(val)) score++;
    }
    score = valLen ? score || 1 : 0;
    document.querySelector('.meter-grid').setAttribute('data-score', score);
    let level;
    switch (score) {
      case 1 : level = 'Weak';
      case 2 : level = 'Fair';
      case 3 : level = 'Good';
      case 4 : level = 'Strong';
      default: level = 'Empty';
    }
    pwMeterGrid.setAttribute('aria-label', level);
  }

  function pwCapsWarn(event, msgEl, name) {
    if (event.getModifierState('CapsLock') && !pwVisibility[name].visible && !event.key !== 'Tab' && event.key !== 'CapsLock') {
      msgEl.classList.add('visible');
    }
    else {
      msgEl.classList.remove('visible');
    }
  }  
}

manageFrom();
