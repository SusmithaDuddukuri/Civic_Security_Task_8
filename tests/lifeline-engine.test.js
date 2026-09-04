import { describe, it, expect } from 'vitest';
import { calculateRoute, forecastGate, prioritizeIncidents, buildIncidentTimeline } from '../src/engine/lifelineEngine.js';

describe('Lifeline emergency engine', () => {
  it('rejects blocked exits and selects a safe route', () => {
    const result = calculateRoute({ zone: 'C', gates: [
      { id: 'C', status: 'blocked', distance: 20, crowd: 3100, capacity: 3000 },
      { id: 'A', status: 'safe', distance: 160, crowd: 1200, capacity: 3200 }
    ]});
    expect(result.gate).toBe('A');
    expect(result.safe).toBe(true);
  });
  it('forecasts saturation before capacity is exceeded', () => {
    const result = forecastGate({ capacity: 2800, crowd: 2400, inflowPerMinute: 180, horizonMinutes: 5 });
    expect(result.predictedCrowd).toBe(3300);
    expect(result.status).toBe('critical');
  });
  it('prioritizes critical incidents first', () => {
    const sorted = prioritizeIncidents([{severity:'low',id:1},{severity:'critical',id:2},{severity:'high',id:3}]);
    expect(sorted.map(x=>x.id)).toEqual([2,3,1]);
  });
  it('builds an ordered incident timeline', () => {
    const timeline = buildIncidentTimeline([{time:'14:05:02',label:'Alert'},{time:'14:04:02',label:'Detection'}]);
    expect(timeline[0].label).toBe('Detection');
  });
});
