# Playlister HW3

Use Node.js 22.12+ (22.x) or Node.js 24+. In both
`Playlister_HW3-main/client` and `Playlister_HW3-main/server`, run `npm ci`.
Run `npm audit` in each directory to check all locked dependencies.

## Client

Run `npm start` for http://localhost:3000, or `npm run build` for production
output in `build/`. Vite replaces Create React App, with the HTML entry point
in the client root and static assets in `public/`. Existing JSX-in-JS files
remain supported. Use `npm run build -- --base=/your-path/` for a non-root
asset base and configure the host's SPA fallback. Build settings are in
`vite.config.mjs`; the old `eject` command no longer applies.

`npm test` runs the client smoke test with Vitest.
`npm run test:watch` enables watch mode.

## Server

Run `npm start` to start the API on port 4000, with MongoDB at
`mongodb://127.0.0.1:27017/playlists`. The patched Mongoose 9 / MongoDB driver 7
stack requires MongoDB 4.2 or newer. Controller database operations now use
promises instead of removed Mongoose callbacks. `npm test` runs the focused
controller migration tests without connecting to a database.
