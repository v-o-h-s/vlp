# GEMINI.md - Vollio (vlp) Project Context

## Project Overview
**Vollio** is an AI-powered document reader designed for students to enhance their learning experience. It provides features such as instant explanations, smart highlights, auto-generated quizzes, and flashcards to help users study more efficiently.

### Core Technologies
- **Framework:** [Next.js 16](https://nextjs.org) (App Router)
- **Library:** [React 19](https://react.dev)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/) with custom glassmorphism and animated gradients.
- **Animations:** [GSAP](https://gsap.com/) for smooth UI transitions and entrance effects.
- **Icons:** [React Icons](https://react-icons.github.io/react-icons/) (Font Awesome, Hero Icons).
- **Runtime/Package Manager:** [Bun](https://bun.sh/) (inferred from `bun.lock`).

### Architecture
- `app/`: Contains the main application routes and global styles.
- `app/components/`: Modular, reusable UI components (e.g., `Hero`, `Features`, `Navbar`).
- `public/`: Static assets like SVG icons and images.
- `globals.css`: Custom Tailwind configurations, theme variables, and complex CSS animations/effects.

---

## Building and Running
The project uses standard Next.js scripts. Ensure you have the dependencies installed (preferably using `bun install`).

### Development
Run the development server:
```bash
bun dev
# or
npm run dev
```

### Production
Build the application for production:
```bash
bun run build
```
Start the production server:
```bash
bun run start
```

### Quality Assurance
Run ESLint to check for code quality issues:
```bash
bun run lint
```

---

## Development Conventions

### Styling & UI
- **Glassmorphism:** Use the `.glass-panel` and `.glass-panel-strong` classes defined in `globals.css` for semi-transparent UI elements.
- **Gradients:** Utilize `.gradient-text-primary` for branded headings and `.animated-gradient-bg` for section backgrounds.
- **Responsive Design:** Follow mobile-first principles using Tailwind's utility classes.

### Animations
- Use **GSAP** for complex entrance animations. Implement them within `useEffect` or `useLayoutEffect` using `gsap.context()` for proper cleanup.
- Prefer `use client` directives for components that require interactivity or GSAP animations.

### Coding Standards
- **Strict TypeScript:** Adhere to strict type checking. Avoid `any` where possible.
- **Path Aliases:** Use the `@/` prefix to import files from the root directory (configured in `tsconfig.json`).
- **Component Structure:** Keep components modular. If a component grows too large, break it down into smaller sub-components within the same directory or a dedicated `ui` folder.

### Testing
- *TODO: Identify or implement a testing framework (e.g., Vitest or Playwright).*
