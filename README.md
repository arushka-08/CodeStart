# CodeStart 2.0

Beginner-friendly programming guides: Home, Python, Java, C++, Assembly. A static HTML/CSS/Vanilla JavaScript project for CSS 2001 Midterm 2.

## Run locally

Open this folder in VS Code and use Live Server, or run `python -m http.server 8000` in this directory and visit `http://localhost:8000`. Python lessons use `fetch()` so opening HTML directly from the file system is not recommended.

## Midterm 2 features

| Owner | Feature 1 | Feature 2 | Pages / files |
|---|---|---|---|
| Aruzhan | R1 Burger menu | R2 Theme with localStorage | All pages / js/common.js |
| Python member (replace with name) | R3 Cards from JSON + search | Sort by name both ways | python.html / js/python.js |
| Java member (replace with name) | R4 Form validation | Character counter | java.html / js/java.js |
| C++ member (replace with name) | Accordion | Scroll-to-top | cpp.html / js/cpp.js |
| Assembly member (replace with name) | Number converter | Gallery | assembly.html / js/assembly.js |

The eight Python lessons load from `data/items.json` with async/await, loading and error states (bonus option). Registration is a demonstration only: no data is transmitted or saved. No real account or SQL backend yet.

## Before submission

- Confirm lecturer approval for separating Python from Home and removing Ruby (the brief says retain existing pages), and for a five-member team.
- Apply any Midterm 1 feedback not supplied here.
- Replace placeholder names. Each member should review, adapt, test and commit their own code in the existing GitHub repository (at least three JavaScript commits each). Do not claim commits that have not been made.
- Test all pages at 375px and 1280px, and update the existing GitHub Pages deployment.
- Each member must be able to explain both features line by line.

## Future final project

Server-side registration and authentication, SQL tables for users, courses, lessons and progress. Use password hashing and server-side validation; never store actual passwords in localStorage. A backend must run separately from GitHub Pages.
