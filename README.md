# React + Vite

## Local development

1. Start the backend first. In `..\Backend`, copy `.env.example` to `.env`, set the MongoDB URI and strong JWT/admin credentials, then run `npm run dev`. The default `CORS_ORIGIN=http://localhost:5173` allows this frontend's Vite development origin.
2. In this folder, copy `.env.example` to `.env` and run `npm run dev`. `VITE_API_URL` should point to the backend API (default: `http://localhost:5000/api`).

For deployment, set `VITE_API_URL` to the deployed API base URL and set the backend's `CORS_ORIGIN` to the frontend origin. Multiple allowed origins can be comma-separated. Restart the relevant server after changing environment variables.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
