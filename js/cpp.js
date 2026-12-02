// Extra — open one FAQ answer at a time.
const questions = document.querySelectorAll('.faq-toggle');
questions.forEach(question => {
    question.addEventListener('click', () => {
        const wasOpen = question.getAttribute('aria-expanded') === 'true';
        questions.forEach(button => {
            const panel = document.getElementById(button.getAttribute('aria-controls'));
            const open = button === question && !wasOpen;
            panel.classList.toggle('open', open);
            panel.hidden = !open;
            button.setAttribute('aria-expanded', String(open));
            button.querySelector('span').textContent = open ? '−' : '+';
        });
    });
});
// Extra — reveal a button after scrolling and return smoothly to the top.
const topButton = document.querySelector('#to-top');
topButton.hidden = false;
function updateTopButton() {
    topButton.classList.toggle('visible', window.scrollY > 300);
}
window.addEventListener('scroll', updateTopButton);
topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
updateTopButton();
