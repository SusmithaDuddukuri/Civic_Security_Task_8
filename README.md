# Lifeline — Civic Safety Network

Lifeline is a synthetic-data emergency coordination prototype for crowded public spaces. It combines live crowd state, incidents, dynamic safe routing, scenario simulation, response-team coordination, incident replay, and an operational domain engine.

## Install
```bash
npm install
```

## Run development server
```bash
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Tests and coverage
```bash
npm test
npm run coverage
```

## Project structure
- `src/main.jsx` — interactive application shell and navigation.
- `src/styles.css` — responsive visual system.
- `src/engine/` — route, risk, forecast, prioritization logic.
- `src/domain/` — production domain modules for civic-safety operations.
- `src/domainRegistry.js` — registers operational modules used by the application.
- `tests/` — automated engine tests.
- `BLUEPRINT.md` — product and technical blueprint.

All demo data is synthetic. The prototype does not contain credentials, API keys, or real-person information.

## Repository history
The repository includes feature branches merged with non-fast-forward merge commits so the project history documents crowd intelligence, evacuation routing, response coordination, and resilience simulation work.
