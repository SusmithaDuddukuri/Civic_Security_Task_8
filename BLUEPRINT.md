# Lifeline — Apartment Safety Desk Blueprint

## Product idea

Lifeline is a practical safety coordination desk for an apartment community. The goal is simple: when something goes wrong, staff can answer four questions quickly:

1. **What happened?**
2. **Where is it?**
3. **Who is affected?**
4. **Who is responsible for the next action?**

It is intentionally not a generic analytics dashboard.

## Property model

Maple Heights is represented as five apartment courts:

- Maple Court
- Cedar Court
- Oak Court
- Pine Court
- Willow Court

Each court contains floors, flats, current occupancy and a simple safety status. Incidents attach to real apartment locations such as a floor, flat, lift or service area.

## Incident model

Supported incident types:

- Fire
- Medical emergency
- Gas leak
- Water leak
- Lift problem
- Power outage
- Security issue
- Severe weather

Every incident contains a title, location, priority, status, time, reporter, affected people, current note, assigned response team and next step.

## People affected

An incident can contain affected residents. Each person has a synthetic name, flat, contact route and immediate need. The incident detail view puts affected people near the top so staff do not lose the human part of the event.

## Roles and access

### Emergency Coordinator

Can access Dashboard, Apartment Map, Incidents and Response Teams. Can report incidents, assign teams, send resident updates, open incident locations and resolve incidents.

### Building Services

Can access Dashboard, Apartment Map, Incidents and Response Teams. Can report and resolve building-service cases and assign a response team. Cannot send resident-wide updates.

### Resident Desk

Can access Dashboard, Apartment Map and Incidents. Can report incidents and record resident updates. Cannot assign teams, close incidents or access the response-team desk.

The application checks permissions before every protected action rather than giving every signed-in user full control.

## Main navigation

**Dashboard** → role-specific work summary and affected people.

**Apartment Map** → clear visual property plan with selectable courts and their current incidents.

**Incidents** → search, filter, inspect, map, report and resolve cases according to role permissions.

**Response Teams** → available only to roles responsible for team assignment.

## Top-right controls

The top-right controls are compact buttons, not permanent dropdowns. Clicking the account button or notification button opens a small panel. Clicking anywhere outside the panel closes it.

## Visual direction

- Human-designed Lucide icons.
- No generated imagery.
- No chatbot panel.
- No decorative AI terminology.
- Light neutral building-operations palette with a restrained night mode.
- Clear floor/court labels and high-contrast incident states.
- Responsive layout for desktop and mobile.

## Interaction rules

Every visible action has a defined outcome:

- Report → creates a new incident and opens the incident list.
- Details → opens the selected incident drawer.
- Map → opens the apartment map at the incident's court.
- Resolve → changes an authorized incident to Resolved.
- Assign → selects a team and then an incident to assign it to.
- Resident update → records an update in the notification panel.
- Court selection → changes the map detail panel.
- Filters/search → immediately changes the incident list.
- Theme → switches between day and night.
- Account panel → opens/closes on click and closes when clicking elsewhere.
- Notifications → opens/closes on click and closes when clicking elsewhere.
- Sign out → returns to the role-selection login screen.

## Safety boundary

This is a demonstration prototype using synthetic apartment data. It is not a substitute for emergency services, building codes, trained responders or official emergency instructions.
