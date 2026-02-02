# myTMDB

myTMDB is a compact Angular 19 frontend for The Movie Database API. It lets you search for movies, inspect details, and build named collections to keep track of the titles you like most.

## Requirements

- Node.js 20+ and npm
- Optional: install `@angular/cli@19.2.19` globally if you need the `ng` binary.

## Getting started

1. Run `npm install` to fetch the dependencies.
2. Update the TMDB credentials when needed in [src/environments/environment.ts](src/environments/environment.ts) and [src/environments/environment.development.ts](src/environments/environment.development.ts), both files expose `environment.tmdb.apiKey` and `environment.tmdb.baseUrl` for the API services.

## Useful scripts

- `npm run start` (alias for `ng serve`) — launches the development server on `http://localhost:4200` with live reload.
- `npm run build` — compiles a production-ready bundle into the `dist/` directory.
- `npm run test` — runs the Karma unit test suite.
- `npm run lint` — validates TypeScript and template lint rules from the workspace configuration.
- `npm run e2e` or `npx ng e2e` — triggers whatever end-to-end test runner you add; Angular does not ship with one by default.

## Additional resources

Angular CLI docs: [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli).
