# Lifeline Apartment Safety Blueprint

## Product
A role-based emergency coordination network for a multi-court apartment property. The core interface is an apartment map and incident center rather than a generic business dashboard.

## Property model
Maple Heights contains five modeled apartment courts: Maple, Cedar, Oak, Pine and Willow. Each court has occupancy, capacity and safety status. Incidents attach to courts and building locations.

## Incident model
Supported incident families:
1. Fire
2. Medical emergency
3. Gas leak
4. Water leak/flood
5. Elevator entrapment
6. Power outage
7. Security incident
8. Structural hazard
9. Severe weather
10. Child-safety/reunification

Each case carries severity, status, time, reporter, location and response detail. Open cases can be filtered and routed; authorized roles can resolve them.

## Role separation
Emergency Manager: full command access.
Security Supervisor: security/access/response operations.
Maintenance Coordinator: building systems and utility response.
Resident Desk: resident reporting and communication.
Property Executive: read-only oversight.

## Main navigation
Dashboard → role-specific operational picture.
Apartment Map → court selection, occupancy/risk/system modes and route activation.
Incident Center → filters, incident details, route handoff, resolution and new reports.
Evacuation → court-specific safe routes and resident broadcasts.
Scenario Lab → controlled emergency simulations.
Incident Replay → step through a response timeline.
Response Teams → dispatch and team readiness.

## Interaction rule
Buttons either navigate to the appropriate workspace, mutate local demonstration state, open a modal, or display a role restriction. No button is a decorative dead end.

## Visual direction
Human-designed civic operations interface: restrained typography, familiar hand-drawn-style inline SVG symbols, no generated imagery, no chatbot UI, no neon AI aesthetic. Day and night themes are provided.

## Data boundary
All data is synthetic and local to the browser. No credentials, API keys, resident PII or external emergency feeds are included.
