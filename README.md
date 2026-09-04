# Lifeline — Apartment Safety Desk

Lifeline is a simple civic-safety prototype for Maple Heights Apartments. It helps building staff record different incidents, see the apartment location, identify people affected, and coordinate the appropriate response team.

## Roles

- **Emergency Coordinator** — incident coordination, response assignment, resident updates, resolution and map access.
- **Building Services** — utilities, lifts, fire systems, maintenance incidents and team assignment.
- **Resident Desk** — resident reports, affected people and resident updates; no team assignment or incident closure.

Each role has a separate dashboard and a limited set of navigation/actions.

## Useful features

- Apartment map with five clearly labeled courts.
- Multiple incident types: fire, medical, gas leak, water leak, lift, power, security and weather.
- Incident search and status/type filters.
- Incident detail drawer showing people affected, their flat and immediate need.
- Role-controlled response-team assignment.
- Resident update recording for authorized roles.
- Incident resolution for authorized roles.
- Simple building-system status view.
- Day/night appearance.
- Top navigation with small click-open account and notification panels. Clicking elsewhere closes them.
- Responsive mobile navigation.

## Run

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal.

## Demo access

PIN: `2468`

Use any of the three demo desks. The data is synthetic and contains no real resident information.

## Build and test

```bash
npm run build
npm test
npm run coverage
```

## Design direction

The interface deliberately avoids a generic AI/chatbot look. Icons are from the human-designed Lucide icon set, and the product uses a restrained building-operations visual language with a clear apartment plan instead of abstract zones or decorative AI imagery.

## License

This repository is private/proprietary and is marked `UNLICENSED` in `package.json`.
