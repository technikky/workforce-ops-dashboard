# Contributing

Thanks for your interest in improving the Workforce Operations Dashboard!

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:5173
npm run build    # type-check and build for production
```

## Development guidelines

- **Language:** TypeScript in `strict` mode. Keep types explicit at module boundaries.
- **Components:** Prefer small, reusable function components. Shared primitives live in `src/components/ui/`.
- **State:** Global state goes through the Context providers in `src/context/`. Persisted state uses the `useLocalStorage` hook.
- **Styling:** Tailwind CSS utility classes; keep dark-mode variants in sync (`dark:`).
- **Formatting:** Match the surrounding code style. An `.editorconfig` is provided for consistent indentation and line endings.

## Pull requests

1. Create a feature branch off `main`.
2. Make focused commits with clear messages.
3. Ensure `npm run build` passes before opening the PR.
4. Describe what changed and why in the PR body.

## Reporting issues

Open a GitHub issue with steps to reproduce, expected vs. actual behavior, and your environment (browser, OS).
