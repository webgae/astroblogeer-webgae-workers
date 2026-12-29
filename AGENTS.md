# AGENTS.md - Guidelines for AI Assistants

This document provides guidelines for AI coding assistants working on this Astro project.

## Project Overview

This is a professional website built with **Astro 5.x** using the Islands architecture. It integrates content from Blogger API, uses **Preact** for interactive components, **Tailwind CSS** for styling, and deploys to **Cloudflare Pages** with server-side rendering.

## Build, Lint, and Test Commands

### Core Commands

```bash
# Development server (http://localhost:4321)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run Astro CLI directly
npm run astro -- <command>
```

### Type Checking

```bash
# Astro includes TypeScript checking during build
npm run build

# Check types explicitly
npx astro check
```

### No Test Framework Configured

This project does not currently have a test framework configured. If adding tests:
- Use **Vitest** for unit tests (works well with Astro/Preact)
- Use **Playwright** for E2E tests
- Run specific tests: `npx vitest run src/utils.test.ts`
- Run with coverage: `npx vitest run --coverage`

### No Linter Configured

This project does not have ESLint or Prettier configured. If adding:
- Use `npx eslint .` to lint
- Use `npx prettier --check .` to check formatting
- Use `npx prettier --write .` to auto-format

## Code Style Guidelines

### Language

- **Spanish** is used for user-facing content (UI text, SEO metadata, content)
- **English** is preferred for code, variable names, and technical comments
- File encoding: UTF-8

### TypeScript Usage

- Enable **strict mode** (`strictNullChecks: true` in tsconfig.json)
- Define interfaces for component props
- Use explicit return types for utility functions
- Prefer `type` over `interface` for simple type definitions
- Use `null` instead of `undefined` for optional values

```typescript
// Good
interface Props {
  title: string;
  description: string;
  image?: ImageMetadata;
}

// Good - utility functions
export function slugify(text: string): string {
  return text.toLowerCase().replace(/\s+/g, '-');
}
```

### File Structure

- **Astro components**: `*.astro` (server-side rendering, static markup)
- **Preact components**: `*.jsx` or `*.tsx` (client-side interactivity)
- **Pages**: `src/pages/**/*.astro`
- **Layouts**: `src/layouts/*.astro`
- **Shared components**: `src/components/*.astro` or `*.jsx`
- **Utils**: `src/utils.ts` (TypeScript utilities)
- **Constants**: `src/consts.ts`
- **Content**: `src/content/blog/*.md` or `*.mdx`

### Astro Component Structure

```astro
---
// 1. Imports (alphabetical within categories)
import Header from '../components/Header.astro';
import Footer from '../components/Footer.astro';
import { ViewTransitions } from 'astro:transitions';

// 2. Props interface (if needed)
interface Props {
  title: string;
  description: string;
  isHomePage?: boolean;
}

// 3. Destructure props
const { title, description, isHomePage = false } = Astro.props;
---

<!-- 4. HTML template with Astro/Preact components -->
<html lang="es">
  <head>
    <title>{title}</title>
  </head>
  <body>
    <Header />
    <slot />
    <Footer />
  </body>
</html>
```

### Preact Component Structure

```jsx
import { useState } from 'preact/hooks';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    // Handle form submission
  };
  
  return (
    <form onSubmit={handleSubmit}>
      {/* Form content */}
    </form>
  );
}
```

### Naming Conventions

| Item | Convention | Example |
|------|------------|---------|
| Components | PascalCase | `ContactForm.jsx`, `Header.astro` |
| Files | kebab-case | `global.css`, `blog-post.astro` |
| Variables | camelCase | `formData`, `isHomePage` |
| Constants | UPPER_SNAKE_CASE | `SITE_TITLE`, `API_URL` |
| Props | camelCase | `heroImage`, `pubDate` |
| CSS classes | kebab-case (Tailwind) | `bg-white`, `text-center` |

### Import Order

1. Astro/PVite imports (`astro:`, `vite:`)
2. Framework imports (`@astrojs/`, `@preact/`)
3. Third-party packages
4. Relative imports (`../`, `./`)

```astro
---
import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import cloudflare from '@astrojs/cloudflare';
import Footer from '../components/Footer.astro';
import { SITE_TITLE } from '../consts';
---
```

### Tailwind CSS Guidelines

- Use **dark mode** classes: `dark:bg-gray-900`, `dark:text-white`
- Use **custom colors** from tailwind.config.js: `text-accent`, `bg-primary`
- Use **responsive prefixes**: `md:flex`, `lg:px-8`
- Use **group data attributes** for complex states: `group-data-[scrolled=true]:bg-white/90`
- Prefer **utility classes** over custom CSS

```astro
<div class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 group">
  <nav class="flex items-center justify-between h-20 px-4">
    <a class="text-gray-900 dark:text-white hover:text-accent">
      Link
    </a>
  </nav>
</div>
```

### Error Handling

- Use try/catch for async operations
- Log errors with descriptive messages
- Provide user feedback for form errors
- Handle null/undefined cases explicitly

```typescript
try {
  const response = await fetch('/api/send-email', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  });
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  setStatus('success');
} catch (error) {
  console.error('Error submitting form:', error);
  setStatus('error');
  setErrorMessage(error.message);
}
```

### Content Collections (Blog)

Markdown/MDX files in `src/content/blog/` use frontmatter:

```markdown
---
title: "My Post Title"
description: "SEO description"
pubDate: 2024-01-15
heroImage: "./image.jpg"
tags: ["astro", "webdev"]
---

Content goes here...
```

### API Routes

API endpoints are in `src/pages/api/` and use Astro's SSR mode:

```typescript
import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.json();
    // Process data
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500
    });
  }
};
```

### Security Considerations

- Never commit `.env` files or API keys
- Validate all user inputs in API endpoints
- Use environment variables for sensitive data
- Sanitize HTML content from external sources (Blogger)

### Performance Guidelines

- Use Astro's **Islands architecture** - only hydrate Preact components when needed
- Use `client:load` only for above-the-fold interactive components
- Use `client:visible` for components that appear on scroll
- Optimize images with Sharp (configured in build pipeline)
- Enable ViewTransitions for smooth navigation

### Common Patterns

**Theme Toggle (Dark/Light)**:
- Use `localStorage` to persist preference
- Apply `dark` class to `html` element
- Use `is:inline` script for FOUC prevention

**Client-side Navigation**:
- Use Astro's `<ViewTransitions />` component
- Reinitialize scripts on `astro:after-swap` event

**Form Handling**:
- Use controlled inputs with Preact hooks
- Show loading, success, and error states
- Provide clear feedback messages

## Working with This Repository

1. **Start development**: `npm run dev`
2. **Check build**: `npm run build` (fails if TypeScript errors)
3. **Test locally**: `npm run preview`
4. **Commit changes**: Use conventional commits (`fix:`, `feat:`, `docs:`)

## Environment Variables

Required variables in `.env`:
- `BLOGGER_API_KEY`, `BLOGGER_BLOG_ID` - Blogger integration
- Binding `EMAIL` (Cloudflare Email Sending) and `CONTACT_EMAIL` - Email forms
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` - OAuth
- `PUBLIC_TINYMCE_API_KEY` - Rich text editor
- `GEMINI_API_KEY` - AI content generation

## Deployment

- **Platform**: Cloudflare Pages
- **Output**: `server` (SSR mode)
- **Adapter**: `@astrojs/cloudflare`
- Commands run automatically on push to main branch
