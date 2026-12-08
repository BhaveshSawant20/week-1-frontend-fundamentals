# Week 1 Frontend Fundamentals — Developer Portfolio & React Blog UI

A responsive React developer portfolio and interactive blog application built for **Bhavesh Sawant** (Computer Science & Design Engineering, Class of 2027) using **React**, **Vite**, **HTML5**, **CSS3**, and **JavaScript ES6+**.

This project brings together all three Week 1 Frontend Fundamentals deliverables in one cohesive, production-ready single-page application:

1. **Assignment 1 — Personal Portfolio Website**: Semantic HTML5 sections covering Hero, About Me, Education, Technical Skills, Projects, Experience / Internships, and validated Contact form.
2. **Assignment 2 — Reusable React Components**: Modular `Header`, `Footer`, `Card`, `Button`, and `Form` primitives driven by props, `useState`, event handlers, and conditional rendering across multiple pages and sections.
3. **Mini Project — Interactive React Blog UI (`/blog`)**: JSON-backed technical blog featuring a Featured Article spotlight, live search, category filtering, date sorting, post counters, empty state handling, and an accessible full-article reader modal.

---

## Screenshots

| Portfolio Hero | Projects Showcase |
| :---: | :---: |
| ![Portfolio Home](docs/screenshots/portfolio-home.png) | ![Projects Showcase](docs/screenshots/portfolio-projects.png) |

| Blog Landing & Controls | Blog Reader Modal | Mobile Navigation |
| :---: | :---: | :---: |
| ![Blog Page](docs/screenshots/blog-page.png) | ![Blog Modal](docs/screenshots/blog-modal.png) | ![Mobile Drawer](docs/screenshots/mobile-menu.png) |

---

## Features

### Personal Portfolio (`/`)
- **Responsive Navigation & Mobile Drawer**: Sticky glassmorphic navbar with section smooth-scrolling, active route indicators, and an accessible Escape-closable mobile menu drawer.
- **Hero & Developer Config Snapshot**: Introduces Bhavesh Sawant with primary CTAs (`View Projects`, `Read Tech Blog`, `Contact Me`), social links, and a code-styled developer profile card.
- **About & Education**: Highlights academic background at **New Horizon Institute of Technology & Management** (`B.E. Computer Science & Design Engineering`, graduating `2027`).
- **Interactive Technical Skills**: Categorized skill cards (`Frontend`, `Programming`, `Backend & Database`, `AI & Data Science`, `Tools`) with interactive category filter tabs powered by `useState`.
- **Selected Projects**: Showcases **SYNAPTIX**, **VERIFLY**, **Face Orbit**, and **True Link** with verified GitHub / live demo links where available and explicit pending-link placeholders where URLs are unverified.
- **Experience / Internships**: Lists **iFuture Cloud**, **Prodigy InfoTech**, **InternPe**, and **EiSystems** with transparent placeholders for unverified dates and deliverables.
- **Validated Contact Form**: Reusable controlled `Form` component with client-side validation, inline field-level error states, character counter, and conditional submission confirmation.
- **Scroll-to-Top Control**: Conditionally renders a floating `Top` button after scrolling past 360px.

### Interactive React Blog (`/blog`)
- **JSON Data Source**: Loads 12 curated articles from `src/data/posts.json` covering Web Development, Programming, AI, Technology, and Student Experience.
- **Featured Post Spotlight**: Highlights the featured article with quick-launch access to the full reader modal.
- **Real-Time Search**: Filters posts across titles, excerpts, categories, and tags with a one-click clear button.
- **Category Filtering & Date Sorting**: Interactive category filter buttons paired with `Newest First` / `Oldest First` sorting.
- **Dynamic Post Summary & Empty State**: Displays live matching post counts and renders a clear empty state with a `Show All Posts` reset action when no posts match.
- **Accessible Article Modal**: `role="dialog"` reader with Escape key and backdrop click dismissal, body scroll lock, reading time, author metadata, and full multi-paragraph content.

---

## Reusable Component Architecture

| Component | Purpose | Reused In |
| :--- | :--- | :--- |
| `Header` & `Navbar` | Semantic sticky header, skip link, active route tracking, mobile drawer | Global App Shell (`Home`, `Blog`, `NotFound`) |
| `Footer` | Semantic footer with social/profile links and academic info | Global App Shell |
| `Card` | Flexible surface container with `default`, `interactive`, and `featured` variants plus `header`/`footer` slots | Education, Skills, Projects, Experience, Featured Post, Blog Cards, Contact |
| `Button` | Polymorphic button/link supporting React Router `to`, external `href`, variants (`primary`, `secondary`, `outline`, `ghost`), and sizes | Hero CTAs, Navbar, Skill Filters, Project Actions, Blog Controls, Modal, ScrollToTop |
| `Form` | Controlled form using `useState` with field validation, conditional error alerts, and submission confirmation | Portfolio Contact Section |

---

## Technologies Used

- **Core**: React 19, Vite 8, JavaScript (ES6+), HTML5, CSS3 (Custom Properties, Flexbox, CSS Grid)
- **Routing**: `react-router-dom`
- **Icons**: `lucide-react` & custom inline SVG brand icons
- **Linting & Tooling**: `oxlint`, Git, GitHub

---

## Folder Structure

```text
├── docs/
│   └── screenshots/          # Desktop & mobile UI screenshots
├── public/
│   └── favicon.svg           # Custom BS monogram favicon
├── src/
│   ├── components/
│   │   ├── BlogCard.jsx      # Reusable blog post card
│   │   ├── BlogModal.jsx     # Accessible full-article reader modal
│   │   ├── Button.jsx        # Reusable polymorphic Button primitive
│   │   ├── Card.jsx          # Reusable surface Card primitive
│   │   ├── Footer.jsx        # Semantic site Footer
│   │   ├── Form.jsx          # Controlled, validated Form component
│   │   ├── Header.jsx        # Semantic Header with skip-to-content link
│   │   ├── Navbar.jsx        # Responsive navigation & mobile drawer
│   │   ├── ProjectCard.jsx   # Project card composing Card + Button
│   │   ├── ScrollToTop.jsx   # Conditional scroll-to-top button
│   │   └── SocialIcons.jsx   # Clean GitHub & LinkedIn SVG icons
│   ├── data/
│   │   ├── posts.json        # 12 sample blog articles
│   │   ├── profile.js        # Personal info, education & internship data
│   │   ├── projects.js       # Project catalog & verified links
│   │   └── skills.js         # Categorized technical skills
│   ├── pages/
│   │   ├── Blog.jsx          # Dedicated /blog page
│   │   ├── Home.jsx          # Portfolio landing page
│   │   └── NotFound.jsx      # 404 fallback route
│   ├── styles/
│   │   ├── components.css    # Component & section styles
│   │   ├── global.css        # Design tokens, reset & base layout
│   │   └── responsive.css    # Tablet & mobile media queries
│   ├── App.jsx               # Router & layout shell
│   └── main.jsx              # Application entrypoint
├── .gitignore
├── index.html
├── package.json
├── vercel.json               # SPA rewrite rules for Vercel deployment
└── README.md
```

---

## Installation & Running Locally

### Prerequisites
- **Node.js** (v18+ recommended; built and tested on v24.21.0)
- **npm**

### Setup Steps

```bash
# 1. Clone the repository
git clone https://github.com/BhaveshSawant20/week-1-frontend-fundamentals.git
cd week-1-frontend-fundamentals

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Production Build & Lint

```bash
# Run linter
npm run lint

# Build production bundle into dist/
npm run build

# Preview production bundle locally
npm run preview
```

---

## Links

- **Live Website**: [https://week-1-frontend-fundamentals.vercel.app](https://week-1-frontend-fundamentals.vercel.app)
- **GitHub Repository**: [https://github.com/BhaveshSawant20/week-1-frontend-fundamentals](https://github.com/BhaveshSawant20/week-1-frontend-fundamentals)
- **GitHub Profile**: [https://github.com/BhaveshSawant20](https://github.com/BhaveshSawant20)
- **LinkedIn**: [https://www.linkedin.com/in/bhaveshsawant20/](https://www.linkedin.com/in/bhaveshsawant20/)
- **Portfolio**: [https://bhaveshsawant20.github.io/](https://bhaveshsawant20.github.io/)

---

## Week 1 Learning Outcomes

Building this project demonstrates the core Week 1 Frontend Fundamentals outcomes:
- Structuring accessible multi-section web pages with **semantic HTML5** landmarks and clean document hierarchy.
- Creating a consistent dark-mode **CSS3 design system** using custom properties, Flexbox, CSS Grid, and responsive media queries.
- Architecting **reusable React components** (`Header`, `Footer`, `Card`, `Button`, `Form`) configured via props and composition.
- Managing interactive UI state with **React `useState` and `useEffect`** for navigation drawers, skill category tabs, form validation, search, filtering, sorting, and modal dialogs.
- Rendering structured **JSON datasets** dynamically with empty-state handling and client-side routing via **React Router**.
