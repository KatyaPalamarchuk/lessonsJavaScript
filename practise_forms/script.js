const form = document.querySelector('#whitebit-form');
const usernameInput = document.querySelector('#username');
const emailInput = document.querySelector('#email');
const assetInput = document.querySelector('#asset');
const codeInput = document.querySelector('#code');
const agreeCheckbox = document.querySelector('#agree');
const resultEl = document.querySelector('#result');

function setError(input, errorSelector, msg) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    document.querySelector(errorSelector).textContent = msg;
    return false;
}

function setOk(input, errorSelector) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    document.querySelector(errorSelector).textContent = '';
    return true;
}

function checkUsername() {
    const val = usernameInput.value.trim();
    if (val.length < 3) {
        return setError(usernameInput, '#username-error', "Введіть ім'я (щонайменше 3 символи без крайніх пробілів)");
    }
    return setOk(usernameInput, '#username-error');
}

function checkEmail() {
    const val = emailInput.value.trim();
    const atPos = val.indexOf('@');
    const dotPos = val.indexOf('.');
    if (val === '' || atPos === -1 || dotPos === -1) {
        return setError(emailInput, '#email-error', 'Введіть коректну пошту з @ та крапкою');
    }
    return setOk(emailInput, '#email-error');
}

function checkAsset() {
    const val = assetInput.value.trim();
    if (val.length < 3) {
        return setError(assetInput, '#asset-error', 'Вкажіть улюблений актив (щонайменше 3 символи без крайніх пробілів)');
    }
    return setOk(assetInput, '#asset-error');
}

function checkCode() {
    const val = codeInput.value;
    if (val !== 'WB16') {
        return setError(codeInput, '#code-error', 'Невірний код заявки. Очікується 4 символи, наприклад WB16');
    }
    return setOk(codeInput, '#code-error');
}

function checkAgree() {
    const errEl = document.querySelector('#agree-error');
    if (!agreeCheckbox.checked) {
        errEl.textContent = 'Підтвердьте згоду з умовами';
        return false;
    }
    errEl.textContent = '';
    return true;
}

form.addEventListener('submit', function (event) {
    event.preventDefault();
    resultEl.textContent = '';

    const okName = checkUsername();
    const okEmail = checkEmail();
    const okAsset = checkAsset();
    const okCode = checkCode();
    const okAgree = checkAgree();

    if (okName && okEmail && okAsset && okCode && okAgree) {
        resultEl.textContent = `Заявку на WhiteBIT оформлено! Користувач: ${usernameInput.value.trim()}, улюблений актив: ${assetInput.value.trim()}.`;
    }
});

usernameInput.addEventListener('input', checkUsername);
emailInput.addEventListener('input', checkEmail);
assetInput.addEventListener('input', checkAsset);
codeInput.addEventListener('input', checkCode);
agreeCheckbox.addEventListener('change', checkAgree);