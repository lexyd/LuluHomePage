# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

## Password-protected case studies

Four case studies are private: Building an Agentic Design System for 8 Teams, From Prompt to Figma,
MRCL Drive and Running the Design System. Their content never ships as readable text.

- Their stories live in `private/case-studies/<slug>.json`, and their images and prototypes in `private/assets/`.
  `private/` is gitignored and never leaves your machine. The repository is public, so it must stay that way.
- `npm run dev` and `npm run build` first run `scripts/encrypt-case-studies.mjs`, which encrypts each story
  and file (AES-256-GCM, key from the password with PBKDF2) into `public/protected/`. That folder **is**
  committed: it is the only form of the case studies that goes to GitHub and Netlify.
- On Netlify there is no `private/` folder, so the script keeps the committed encrypted files as they are.
  Netlify never needs the password.
- Visitors see a password screen. The right password decrypts the case study in their browser and is
  remembered for that browser tab.

**Setting or changing the password.** Write it in `private/password.txt` (or set `CASE_STUDY_PASSWORD`),
run `npm run encrypt`, then commit `public/protected/`. Old passwords stop working once that deploys.
Never write the password in a tracked file.

**Editing a private case study.** Edit its JSON in `private/case-studies/`. Image and prototype paths in it
(`/images/...`, `/prototypes/...`) point into `private/assets/`. Run `npm run dev` or `npm run encrypt`,
then commit the changed files in `public/protected/`.

**Back up `private/`.** It is not in git, so keep a copy somewhere safe (a private drive or a private repo).