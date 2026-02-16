# GEMINI.md

This file provides instructional context about the project for the Gemini CLI.

## Project Overview

This is a [Next.js](https://nextjs.org/) project bootstrapped with `create-next-app`. It is a modern web application built with React and TypeScript, using the App Router directory structure.

### Key Technologies:

*   **Framework:** Next.js 16.1.6
*   **Language:** TypeScript
*   **UI:** React 19.2.3
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **Linting:** [ESLint](https://eslint.org/) with Next.js specific configurations (`eslint-config-next`).
*   **Fonts:** [Geist](https://vercel.com/font) (sans and mono).

The project is configured with standard settings for a new Next.js application, including strict TypeScript, path aliases (`@/*`), and Tailwind CSS. The main entry point for the application is `app/page.tsx`, and the root layout is defined in `app/layout.tsx`.

## Building and Running

The following scripts are available in `package.json` to manage the application lifecycle.

### Development

To run the application in development mode with hot-reloading, use:

```bash
npm run dev
```

This will start the server on [http://localhost:3000](http://localhost:3000).

### Building

To create an optimized production build of the application, use:

```bash
npm run build
```

The output will be generated in the `.next` directory.

### Running Production Server

To start the application in production mode (after running `npm run build`), use:

```bash
npm run start
```

### Linting

To run the ESLint code analyzer to check for issues and maintain code quality, use:

```bash
npm run lint
```

## Development Conventions

*   **TypeScript:** The project uses a strict TypeScript configuration (`"strict": true` in `tsconfig.json`) to enforce type safety.
*   **Styling:** All styling is done using Tailwind CSS utility classes, as seen in `app/page.tsx`.
*   **Components:** The project uses the Next.js App Router, with pages and layouts located in the `app` directory.
*   **Linting:** Code style is enforced by ESLint using the recommended Next.js `core-web-vitals` and `typescript` configurations.
*   **Path Aliases:** The project is configured with a path alias `@/*` to refer to the root directory, simplifying import paths.
