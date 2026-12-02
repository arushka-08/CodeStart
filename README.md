# CodeStart

CodeStart is a five-page, responsive introduction to Python, Assembly, C++, and Java. It uses semantic HTML, hand-written CSS, and plain JavaScript. There are no framework, plugin, font, or runtime dependencies.

## Run locally

If Python 3 is installed, open a terminal in this folder and start a static HTTP server:

```powershell
py -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). If the Python launcher is unavailable, use any static HTTP server that serves this folder. No build step is required.

## Pages and structure

```text
index.html                 Home, language paths, searchable project ideas
python.html                Learning roadmap and accessible concept tabs
assembly.html              Processor inspector, 32-bit value converter
cpp.html                   C++ use-case slider, syntax comparison, error accordion
java.html                  OOP concept cards, modal, Java starter-plan form
style.css                  Shared tokens, layout, navigation, type, buttons
css/                       Theme and page-level responsive styles
js/                        Shared behavior and one feature module per page
images/favicon.svg         CodeStart browser icon
images/cpp/                Four local SVG illustrations for the C++ slider
docs/                      Team split, defense notes, commit plan, test worksheet
```

## Midterm 2 features

| Owner | Features | Main files | Page |
| --- | --- | --- | --- |
| M1 | R1 Burger menu; R3 cards from data with search and filters | `js/common.js`, `js/data.js`, `js/home.js`, `css/home.css` | All pages; Home |
| M2 | R2 saved dark/light theme; accessible Python tabs | `js/common.js`, `js/python.js`, `css/theme.css`, `css/python.css` | All pages; Python |
| M3 | 32-bit EAX base converter; scroll-to-top | `js/assembly.js`, `js/scrolltop.js`, `css/assembly.css`, `css/scrolltop.css` | Assembly |
| M4 | R4 Java starter-plan validation; live character counter | `js/java.js`, `css/java.css` | Java |
| M5 | C++ use-case slider; Java OOP modal | `js/cpp.js`, `js/modal.js`, `css/cpp.css`, `css/modal.css` | C++; Java |

The home page creates 12 project cards from `js/data.js` using `createElement`, `textContent`, and `replaceChildren`. The Java form is a local demo: submission is validated in the browser and no information is sent or stored.

All feature scripts are in the document head with `defer`. A small inline head bootstrap reads the saved theme before the first paint to prevent a theme flash; the interactive theme controls and every other feature remain in external JavaScript files. There are no inline event handlers, `var` declarations, or `innerHTML` writes.

## Team and contribution

The project uses the five role placeholders M1–M5 from the supplied brief. Replace them with the team members' names before presenting. The feature-to-file split, shared-file integration order, and suggested commits are in [`docs/TEAM_PLAN.md`](docs/TEAM_PLAN.md) and [`docs/COMMIT_PLAN.md`](docs/COMMIT_PLAN.md). Each member should make at least three real JavaScript commits in their own name, as requested in the course handout; the plan does not represent commits already made.

## Course handout alignment

The attached Midterm 2 requirements say to continue the team's Midterm 1 website in the same GitHub repository, fix its feedback, and not create new pages. This workspace contained no Midterm 1 source or feedback, while the direct request asked for a from-scratch five-page CodeStart site. This deliverable follows that direct request. Before submitting for the course, move or adapt the work into the team's existing Midterm 1 repository, apply its feedback, and confirm the five-page scope with the lecturer. The requirements and the requested rebuild have different starting points.

## Accessibility and responsive behavior

The interface includes a skip link, visible keyboard focus, labelled controls, WAI-ARIA tabs, a focus-managed modal, form error messages, reduced-motion support, and narrow-screen navigation. Review at both 375px and 1280px and use the manual checklist in [`docs/TEST_REPORT.md`](docs/TEST_REPORT.md) before submission.
