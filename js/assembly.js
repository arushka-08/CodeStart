// Extra — convert a decimal integer to three other number systems live.
const decimal = document.querySelector('#decimal');
const numberError = document.querySelector('#number-error');
function convertNumber() {
    const value = Number(decimal.value);
    const valid = decimal.value.trim() !== '' && Number.isInteger(value) && value >= 0 && value <= 4294967295;
    numberError.textContent = valid ? '' : 'Enter a whole number from 0 to 4,294,967,295.';
    document.querySelector('#binary').textContent = valid ? value.toString(2) : '—';
    document.querySelector('#hex').textContent = valid ? `0x${value.toString(16).toUpperCase()}` : '—';
    document.querySelector('#octal').textContent = valid ? value.toString(8) : '—';
}
decimal.addEventListener('input', convertNumber);
convertNumber();
// Extra — loop through original CPU diagrams with buttons and arrow keys.
const diagrams = [
    {file:'cpu.svg', title:'CPU architecture', caption:'The control unit coordinates instructions, and the ALU performs calculations.'},
    {file:'registers.svg', title:'Registers', caption:'Registers hold small values directly inside the CPU.'},
    {file:'memory.svg', title:'Memory', caption:'The CPU reads instructions and data from memory.'},
    {file:'alu.svg', title:'Arithmetic logic unit', caption:'The ALU performs arithmetic and logical operations.'}
];
let slideIndex = 0;
function showDiagram(step) {
    slideIndex = (slideIndex + step + diagrams.length) % diagrams.length;
    const diagram = diagrams[slideIndex];
    const image = document.querySelector('#gallery-image');
    image.src = `images/${diagram.file}`;
    image.alt = diagram.title + ' diagram';
    document.querySelector('#gallery-title').textContent = diagram.title;
    document.querySelector('#gallery-caption').textContent = diagram.caption;
    document.querySelector('#gallery-count').textContent = `0${slideIndex + 1} / 0${diagrams.length}`;
}
document.querySelector('#prev').addEventListener('click', () => showDiagram(-1));
document.querySelector('#next').addEventListener('click', () => showDiagram(1));
document.querySelector('#gallery').addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        showDiagram(event.key === 'ArrowLeft' ? -1 : 1);
    }
});
