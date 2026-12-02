// R3 — fetch lesson data and build searchable cards with DOM methods.
const search = document.querySelector('#lesson-search');
const sort = document.querySelector('#lesson-sort');
const cards = document.querySelector('#lesson-cards');
const statusText = document.querySelector('#lesson-status');
let lessons = [];
let loaded = false;
function makeText(tag, text, className) {
    const element = document.createElement(tag);
    element.textContent = text;
    if (className) element.classList.add(className);
    return element;
}
function renderCards() {
    if (!loaded) return;
    const query = search.value.trim().toLowerCase();
    const matching = lessons.filter(lesson => `${lesson.name} ${lesson.category} ${lesson.description}`.toLowerCase().includes(query));
    // Extra — sort cards by name in both directions.
    if (sort.value === 'asc') matching.sort((a, b) => a.name.localeCompare(b.name));
    if (sort.value === 'desc') matching.sort((a, b) => b.name.localeCompare(a.name));
    cards.replaceChildren();
    statusText.textContent = matching.length ? `${matching.length} lessons found` : 'No lessons found. Try a different search.';
    matching.forEach(lesson => {
        const article = document.createElement('article');
        article.classList.add('card', 'lesson-card');
        article.append(makeText('span', lesson.category, 'tag'), makeText('h3', lesson.name), makeText('p', lesson.description));
        const pre = document.createElement('pre');
        pre.append(makeText('code', lesson.code));
        article.append(pre);
        cards.append(article);
    });
}
async function loadLessons() {
    statusText.textContent = 'Loading…';
    try {
        const response = await fetch('data/items.json');
        if (!response.ok) throw new Error('Could not load lessons');
        lessons = await response.json();
        loaded = true;
        renderCards();
    } catch (error) {
        statusText.textContent = 'Could not load lessons. Open the site through a local server or GitHub Pages and reload.';
    }
}
search.addEventListener('input', renderCards);
sort.addEventListener('change', renderCards);
loadLessons();
