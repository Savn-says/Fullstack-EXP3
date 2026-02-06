# Full Stack Development – Experiment 3

This project contains **3 experiments** focused on building Single Page Applications (SPAs) with React and React Router. Each experiment builds upon the previous one, demonstrating different aspects of client-side routing and navigation.

---

## Overview

| Experiment | Focus | Tech Stack |
|------------|-------|------------|
| **3.1** | Basic SPA with React Router | React, Vite, React Router DOM |
| **3.2** | Navigation using Link component | React, Vite, React Router DOM |
| **3.3** | Personal Resume Portfolio | React, Vite, React Router DOM |

---

## Experiment 3.1 – Basic SPA with React Router

**Aim:** To create a simple Single Page Application with client-side routing using React Router.

### What I Did

- Set up a React project with **Vite** as the build tool
- Installed and configured **React Router DOM** for client-side routing
- Implemented **BrowserRouter** to wrap the application
- Created **3 pages**: Home, About, and Contact
- Added a **navigation bar** using the `Link` component for route switching
- Configured **Routes** and **Route** components to map URLs to page components

### Key Concepts

- `BrowserRouter` – Enables routing in the app
- `Link` – Declarative navigation without full page reload
- `Routes` & `Route` – Define URL paths and their corresponding components

### Run

```bash
cd exp_3.1
npm install
npm run dev
```

---

<img width="1895" height="936" alt="Screenshot 2026-02-06 092356" src="https://github.com/user-attachments/assets/7c474144-edaf-489a-9894-e94c8454ae59" />
<img width="1918" height="944" alt="Screenshot 2026-02-06 092408" src="https://github.com/user-attachments/assets/ef61a44c-69fd-4d09-aa12-aac1bbc2d344" />
<img width="1909" height="938" alt="Screenshot 2026-02-06 092421" src="https://github.com/user-attachments/assets/8f8557de-e8f1-45b6-b7ef-6dfed0e4b432" />




## Experiment 3.2 – Navigation Using Link Component

**Aim:** To implement navigation links in a SPA using React Router's `Link` component with active link highlighting.

### What I Did

- Built a **bank-themed** SPA with multiple pages
- Created a reusable **Nav** component with `Link` components
- Implemented **active link highlighting** using `useLocation()` to detect the current route
- Added **smooth scroll behavior** via CSS (`scroll-behavior: smooth`)
- Set up **4 pages**: Home, Dashboard, Accounts, and Transactions

### Key Concepts

- `Link` – Declarative, accessible navigation
- `useLocation()` – Hook to get current URL path for styling active links
- Active state styling – Visual feedback for the current page

### Run

```bash
cd exp_3.2
npm install
npm run dev
```
<img width="1903" height="854" alt="Screenshot 2026-02-06 092518" src="https://github.com/user-attachments/assets/47468148-8272-49b8-b15b-5de6f26d866f" />
<img width="1909" height="811" alt="Screenshot 2026-02-06 092538" src="https://github.com/user-attachments/assets/fd567e18-54af-4e34-8f19-70e368436f7e" />
<img width="1919" height="861" alt="Screenshot 2026-02-06 092528" src="https://github.com/user-attachments/assets/03de8697-1523-4eff-9f6a-3d762b55413e" />



---

## Experiment 3.3 – Personal Resume Portfolio

**Aim:** To build a complete Multi-Page SPA – a professional portfolio with profile, skills, and contact sections.

### What I Did

- Built a **Personal Resume Portfolio** as a full SPA
- Created a **Layout** component with shared navigation and consistent structure
- Implemented **3 main sections**:
  - **Profile** – Overview with photo, bio, and key highlights
  - **Skills** – Interactive skill categories (Frontend, Backend, DevOps, Soft Skills)
  - **Contact** – Contact info and message form
- Applied a **responsive, dark-themed** design
- Used **BrowserRouter** in `main.jsx` and nested routing in `App.jsx`
- Added profile image support (`public/profile.jpg`)

### Key Concepts

- Layout component – Shared UI structure across pages
- Multi-page SPA – Multiple routes with distinct content
- Styling – CSS modules / separate styles per page

### Run

```bash
cd exp_3.3
npm install
npm run dev
```
<img width="1909" height="933" alt="Screenshot 2026-02-06 092653" src="https://github.com/user-attachments/assets/2dc4085c-2d87-4561-aa8b-89f0973d77bd" />
<img width="1891" height="876" alt="Screenshot 2026-02-06 092705" src="https://github.com/user-attachments/assets/c2588a7d-3c0e-465e-9a2c-cec2858d76bc" />
<img width="1905" height="852" alt="Screenshot 2026-02-06 092722" src="https://github.com/user-attachments/assets/99659019-28fb-4a67-bf82-a6703a2d447b" />



---

## Project Structure

```
FS_exp3/
├── exp_3.1/          # Basic SPA (Home, About, Contact)
├── exp_3.2/          # Bank app with Link navigation
├── exp_3.3/          # Personal Resume Portfolio
└── README.md         # This file
```

---

## Summary

| Experiment | Pages / Routes | Main Learning |
|------------|----------------|---------------|
| 3.1 | `/`, `/about`, `/contact` | Basic React Router setup |
| 3.2 | `/`, `/dashboard`, `/accounts`, `/transactions` | Link component + active state |
| 3.3 | `/`, `/skills`, `/contact` | Full SPA with Layout and styling |

All experiments use **Vite + React + React Router DOM** for fast development and modern SPA patterns.
