# CodeStart

A 5-page educational website introducing beginners to **Python**, **Assembly**, **C++**, and **Java**. Built with semantic HTML, CSS, and vanilla JavaScript (no frameworks or external libraries).

## How to Run

Open `index.html` in a browser, or start a local server from the project root:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project Structure

```text
index.html        Home page with language paths and searchable project ideas
python.html       Python learning roadmap and concept tabs
assembly.html     CPU overview and 32-bit EAX base converter
cpp.html          C++ use-case slider, syntax comparison, and FAQ accordion
java.html         OOP cards with detail modal and starter-plan form
style.css         Base styles and layout
css/              Theme and page-specific styles
js/               JavaScript modules for shared and page features
images/           Favicon and SVG illustrations
```

## Midterm 2 features

| Owner | Features | Files | Page |
| --- | --- | --- | --- |
| Aruzhan | R1 Burger menu; R3 Project cards from data with search and filter | `js/common.js`, `js/data.js`, `js/home.js`, `css/home.css` | All pages; Home |
| Mukhlisa | R2 Dark/light theme (`localStorage`); Python concept tabs | `js/common.js`, `js/python.js`, `css/theme.css`, `css/python.css` | All pages; Python |
| Aliakbar Abdurrakhman | 32-bit EAX converter; Scroll-to-top button | `js/assembly.js`, `js/scrolltop.js`, `css/assembly.css`, `css/scrolltop.css` | Assembly |
| Nuray | R4 Starter-plan form validation; Live character counter | `js/java.js`, `css/java.css` | Java |
| Erlan Bayan | C++ use-case slider; Java OOP modal window | `js/cpp.js`, `js/modal.js`, `css/cpp.css`, `css/modal.css` | C++; Java |
