let form = document.querySelector('#register-form');
let username = document.querySelector('#username');
let email = document.querySelector('#email');
let password = document.querySelector('#password');
let confirmPassword = document.querySelector('#confirm-password');
let terms = document.querySelector('#terms');
let result = document.querySelector('#result');

function showError(input, errorId, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    document.querySelector(errorId).textContent = message;
    return false;
}

function showSuccess(input, errorId) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    document.querySelector(errorId).textContent = '';
    return true;
}
// showError(username, '#username-error', 'text')

function validateUsername() {
    if (username.value.trim.length < 2) {
        return showError(username, '#username-error', 'Please enter at least 3 characters long');
    }
    return showSuccess(username, '#username-error');
}
function validateEmail() {
    if (email.value.trim() === ''  || !email.checkVisibility()) {
        return showError(username, '#email-error', 'Please enter correct email address');
    }
    return showSuccess(username, '#email-error');
}

function validatePassword() {
    if (password.value.trim().length < 8) {
        return showError(password, '#password-error', 'Please enter at least 8 characters long');
    }
    return showSuccess(password, '#password-error');
}
function validateConfirmPassword() {
    if (confirmPassword.value === '' || confirmPassword.value !== password.value) {
        return showError(confirmPassword, '#confirm-error', 'Please enter correct confirm password');
    }
    return showSuccess(confirmPassword, '#confirm-error');
}
function validateTerms() {
    if (!terms.value) {
        return showError(terms, '#terms-error', 'Please enter correct terms');
    }
    return showSuccess(terms, '#terms-error');
}
form.addEventListener('submit', function (event) {
    event.preventDefault();
    result.textContent = '';


    let nameOK = validateUsername();
    let emailOK = validateEmail();
    let passwordOK = validatePassword();
    let confirmOK = validateConfirmPassword();
    let termsOK = validateTerms();

    if (nameOK && emailOK && passwordOK && confirmOK && termsOK) {
        result.textContent = `Вітаю, ${username.value.trim()}! Форму успішно заповнено`;
    }
    else {
        form.querySelector('.input').focus();
    }

});
username.addEventListener('input', function (event) {
    result.textContent = '';
    validateUsername();
})
email.addEventListener('input', function (event) {
    result.textContent = '';
    validateEmail();
})
password.addEventListener('input', function (event) {
    result.textContent = '';
    validatePassword();
    if (confirmPassword.value !== '' || confirmPassword.classList.contains('invalid')) {
        validateConfirmPassword();
    }
})
confirmPassword.addEventListener('input', function (event) {
    result.textContent = '';
    validateConfirmPassword();
})
terms.addEventListener('change', function (event) {
    result.textContent = '';
    validateTerms();
})
let togglePassword = document.querySelector('#toggle-password');

togglePassword.addEventListener('click', function () {
    if (password.type === 'password') {
        password.type = 'text';

    }else {
        password.type = 'password';

    }
})