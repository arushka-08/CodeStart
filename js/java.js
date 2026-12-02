const form = document.querySelector('#join-form');
const nameField = document.querySelector('#student-name');
const emailField = document.querySelector('#email');
const courseField = document.querySelector('#course');
const hoursField = document.querySelector('#study-hours');
const motivation = document.querySelector('#motivation');
const success = document.querySelector('#form-success');
const counter = document.querySelector('#counter');
// Extra — show the live character count and warn near the limit.
function updateCounter() {
    const length = motivation.value.length;
    counter.textContent = `${length} / 300`;
    counter.classList.toggle('near', length >= 270 && length <= 300);
    counter.classList.toggle('over', length > 300);
}
motivation.addEventListener('input', updateCounter);
// R4 — validate fields without sending data or reloading the page.
function showError(field, errorId, message) {
    document.querySelector(`#${errorId}`).textContent = message;
    field.setAttribute('aria-invalid', String(Boolean(message)));
    return !message;
}
function validateForm() {
    const hours = Number(hoursField.value);
    const checks = [
        showError(nameField, 'name-error', nameField.value.trim() ? '' : 'Please enter your name.'),
        showError(emailField, 'email-error', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value.trim()) ? '' : 'Enter an email like name@mail.kz.'),
        showError(courseField, 'course-error', courseField.value ? '' : 'Choose a language.'),
        showError(hoursField, 'hours-error', hoursField.value && Number.isInteger(hours) && hours >= 1 && hours <= 40 ? '' : 'Enter a whole number from 1 to 40.'),
        showError(motivation, 'motivation-error', motivation.value.length <= 300 ? '' : 'Use at most 300 characters.')
    ];
    return checks.every(Boolean);
}
form.addEventListener('submit', event => {
    event.preventDefault();
    success.textContent = '';
    if (!validateForm()) {
        form.querySelector('[aria-invalid="true"]').focus();
        return;
    }
    form.reset();
    updateCounter();
    success.textContent = 'Registration demo successful! No account was created and no data was saved.';
});
form.addEventListener('input', () => { success.textContent = ''; });
