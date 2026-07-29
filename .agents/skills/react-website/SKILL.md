---
name: react-website
description: |
  Build modern, production-ready websites and web applications using React (via Vite).
  Trigger when the user asks to create, scaffold, modify, or debug a React project,
  mentions JSX/TSX components, React hooks, React Router, state management,
  or wants a single-page application (SPA).
---

# React Website Development Skill

## Overview

Use this skill whenever building a website or web application with the **React** framework.
It covers project scaffolding, component architecture, routing, state management, styling,
and production best practices — all powered by **Vite** as the build tool.

---

## 1. Project Scaffolding

### Creating a New React + Vite Project

```bash
# Always use npx -y to auto-install, initialize in current directory
npx -y create-vite@latest ./ -- --template react

# For TypeScript variant
npx -y create-vite@latest ./ -- --template react-ts
```

After scaffolding:

```bash
npm install
npm run dev
```

> **Important:** Always run `npx create-vite@latest --help` first to check available
> options and templates before scaffolding.

### Recommended Project Structure

```
src/
├── assets/            # Static assets (images, fonts, icons)
├── components/        # Reusable UI components
│   ├── common/        # Shared/generic components (Button, Modal, Card, etc.)
│   └── layout/        # Layout components (Header, Footer, Sidebar, etc.)
├── hooks/             # Custom React hooks
├── pages/             # Page-level components (one per route)
├── context/           # React Context providers
├── services/          # API calls, external service integrations
├── utils/             # Helper functions and utilities
├── styles/            # Global styles, CSS variables, design tokens
│   ├── index.css      # Global styles and CSS custom properties
│   └── reset.css      # CSS reset / normalize
├── App.jsx            # Root application component
├── main.jsx           # Entry point (renders App into DOM)
└── router.jsx         # Route definitions (if using React Router)
```

---

## 2. Component Guidelines

### Component Structure

Every component should follow this pattern:

```jsx
// PascalCase filename: ComponentName.jsx
import { useState, useEffect } from 'react';
import './ComponentName.css'; // Co-located styles

export default function ComponentName({ prop1, prop2, children }) {
  // 1. State declarations
  const [state, setState] = useState(initialValue);

  // 2. Effects
  useEffect(() => {
    // Side effect logic
    return () => {
      // Cleanup
    };
  }, [dependencies]);

  // 3. Event handlers
  const handleClick = () => {
    setState(newValue);
  };

  // 4. Render
  return (
    <div className="component-name">
      {children}
    </div>
  );
}
```

### Key Rules

- **Use function components** — never class components.
- **Use hooks** for state (`useState`), effects (`useEffect`), memoization (`useMemo`, `useCallback`), refs (`useRef`), and context (`useContext`).
- **Keep components focused** — one responsibility per component. Extract logic into custom hooks when a component grows complex.
- **Co-locate styles** — place a `ComponentName.css` file next to `ComponentName.jsx`.
- **Use semantic HTML** — prefer `<section>`, `<article>`, `<nav>`, `<header>`, `<footer>`, `<main>`, `<button>`, etc.
- **Prop destructuring** — always destructure props in the function signature.
- **Default exports** for page components; **named exports** for shared/utility components.

---

## 3. Styling Approach

### CSS Custom Properties (Design Tokens)

Define all design tokens in `src/styles/index.css`:

```css
:root {
  /* Color Palette */
  --color-primary: hsl(230, 80%, 56%);
  --color-primary-light: hsl(230, 80%, 68%);
  --color-primary-dark: hsl(230, 80%, 44%);
  --color-secondary: hsl(280, 70%, 55%);
  --color-accent: hsl(340, 82%, 60%);

  --color-bg: hsl(225, 25%, 8%);
  --color-bg-elevated: hsl(225, 20%, 12%);
  --color-bg-card: hsl(225, 18%, 15%);
  --color-surface: hsl(225, 15%, 18%);

  --color-text: hsl(220, 20%, 95%);
  --color-text-muted: hsl(220, 15%, 65%);
  --color-text-subtle: hsl(220, 10%, 45%);

  --color-border: hsl(225, 15%, 22%);
  --color-border-hover: hsl(225, 15%, 32%);

  --color-success: hsl(145, 65%, 48%);
  --color-warning: hsl(38, 92%, 55%);
  --color-error: hsl(0, 72%, 58%);

  /* Typography */
  --font-sans: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace;

  --text-xs: clamp(0.7rem, 0.65rem + 0.25vw, 0.75rem);
  --text-sm: clamp(0.8rem, 0.75rem + 0.25vw, 0.875rem);
  --text-base: clamp(0.9rem, 0.85rem + 0.25vw, 1rem);
  --text-lg: clamp(1.05rem, 0.95rem + 0.5vw, 1.25rem);
  --text-xl: clamp(1.2rem, 1rem + 1vw, 1.5rem);
  --text-2xl: clamp(1.5rem, 1.2rem + 1.5vw, 2rem);
  --text-3xl: clamp(1.8rem, 1.4rem + 2vw, 2.5rem);
  --text-4xl: clamp(2.2rem, 1.6rem + 3vw, 3.5rem);

  /* Spacing */
  --space-xs: 0.25rem;
  --space-sm: 0.5rem;
  --space-md: 1rem;
  --space-lg: 1.5rem;
  --space-xl: 2rem;
  --space-2xl: 3rem;
  --space-3xl: 4rem;

  /* Border Radius */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --radius-full: 9999px;

  /* Shadows */
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.3);
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.4);
  --shadow-lg: 0 8px 30px rgba(0, 0, 0, 0.5);
  --shadow-glow: 0 0 20px rgba(99, 102, 241, 0.15);

  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-base: 250ms ease;
  --transition-slow: 400ms cubic-bezier(0.16, 1, 0.3, 1);

  /* Layout */
  --max-width: 1200px;
  --header-height: 64px;
  --sidebar-width: 260px;
}
```

### Styling Rules

- **Use vanilla CSS** with CSS custom properties — no CSS-in-JS or Tailwind unless explicitly requested.
- **Import Google Fonts** (e.g., Inter) in `index.html`:
  ```html
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  ```
- **Dark mode by default** — use the dark palette defined above. Support light mode via `prefers-color-scheme` media query or a toggle.
- **Glassmorphism** for elevated surfaces:
  ```css
  .glass {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }
  ```
- **Smooth transitions** on all interactive elements.
- **Responsive design** — use CSS Grid and Flexbox. Target breakpoints: 480px, 768px, 1024px, 1280px.

---

## 4. Routing (React Router)

Install React Router when multi-page navigation is needed:

```bash
npm install react-router-dom
```

### Setup Pattern

```jsx
// src/router.jsx
import { createBrowserRouter } from 'react-router-dom';
import RootLayout from './components/layout/RootLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
    ],
  },
]);

export default router;
```

```jsx
// src/main.jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import router from './router';
import './styles/index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
```

---

## 5. State Management

### Local State

Use `useState` for component-level state.

### Shared / Global State

- **React Context + useReducer** — preferred for small-to-medium apps.
- **Zustand** — lightweight alternative for medium-to-large apps (`npm install zustand`).

### Context Pattern

```jsx
// src/context/AppContext.jsx
import { createContext, useContext, useReducer } from 'react';

const AppContext = createContext();

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, { theme: 'dark' });
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
```

---

## 6. Data Fetching

### Using `useEffect` + `fetch`

```jsx
import { useState, useEffect } from 'react';

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);

    fetch(url, { signal: controller.signal })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(setData)
      .catch(err => {
        if (err.name !== 'AbortError') setError(err);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}
```

### For More Complex Needs

Consider **TanStack Query** (`npm install @tanstack/react-query`) for caching,
automatic refetching, pagination, and optimistic updates.

---

## 7. Performance Best Practices

- **Lazy load pages** with `React.lazy()` and `<Suspense>`:
  ```jsx
  const AboutPage = lazy(() => import('./pages/AboutPage'));
  ```
- **Memoize expensive computations** with `useMemo`.
- **Memoize callbacks** passed to child components with `useCallback`.
- **Avoid unnecessary re-renders** — lift state only as high as needed.
- **Use `key` props correctly** on lists — never use array index as key for dynamic lists.
- **Image optimization** — use modern formats (WebP/AVIF), provide `width`/`height`,
  and use `loading="lazy"` for below-the-fold images.

---

## 8. SEO for React SPAs

Since React SPAs render client-side, add these essentials:

- **React Helmet Async** (`npm install react-helmet-async`) for per-page `<title>` and `<meta>` tags.
- **Semantic HTML** in every component.
- **Proper heading hierarchy** — one `<h1>` per page.
- **Accessible `alt` text** on all images.
- **Open Graph / Twitter Card meta tags** for social sharing.

---

## 9. Accessibility (a11y)

- All interactive elements must be keyboard-accessible.
- Use ARIA attributes when semantic HTML is insufficient.
- Ensure color contrast meets WCAG AA (4.5:1 for normal text).
- Provide visible focus indicators (`:focus-visible`).
- Use `role`, `aria-label`, `aria-live` where appropriate.

---

## 10. Common Libraries Quick Reference

| Purpose               | Package                        | Install Command                          |
| --------------------- | ------------------------------ | ---------------------------------------- |
| Routing               | react-router-dom               | `npm install react-router-dom`           |
| Icons                 | react-icons                    | `npm install react-icons`                |
| Animations            | framer-motion                  | `npm install framer-motion`              |
| Data Fetching         | @tanstack/react-query          | `npm install @tanstack/react-query`      |
| Forms                 | react-hook-form                | `npm install react-hook-form`            |
| State Management      | zustand                        | `npm install zustand`                    |
| SEO (Helmet)          | react-helmet-async             | `npm install react-helmet-async`         |
| Date Utilities        | date-fns                       | `npm install date-fns`                   |
| Toast Notifications   | react-hot-toast                | `npm install react-hot-toast`            |
| Charts                | recharts                       | `npm install recharts`                   |

---

## 11. Development Workflow

1. **Scaffold** the project with Vite (`create-vite`).
2. **Set up design tokens** in `src/styles/index.css`.
3. **Build layout components** (Header, Footer, Sidebar) first.
4. **Create pages** and wire up routing.
5. **Implement features** component by component.
6. **Add state management** as complexity grows.
7. **Polish** — animations, hover effects, responsiveness.
8. **Test** — run `npm run dev`, verify in browser, check console for errors.
9. **Build** — `npm run build` to verify production bundle (only when ready).

---

## 12. Common Pitfalls to Avoid

- ❌ Don't mutate state directly — always use setter functions.
- ❌ Don't use `useEffect` for derived state — use `useMemo` instead.
- ❌ Don't fetch data in `useEffect` without cleanup (AbortController).
- ❌ Don't forget dependency arrays in `useEffect` / `useMemo` / `useCallback`.
- ❌ Don't use inline styles for anything other than truly dynamic values.
- ❌ Don't create components inside other components (causes remounting).
- ❌ Don't ignore React's StrictMode double-invocation warnings during dev.
