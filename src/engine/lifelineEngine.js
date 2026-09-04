export const severityWeight={critical:4,high:3,medium:2,low:1};
export function forecastGate({capacity,crowd,inflowPerMinute=0,horizonMinutes=5}){
 const predictedCrowd=Math.round(crowd+inflowPerMinute*horizonMinutes);
 const ratio=predictedCrowd/Math.max(1,capacity);
 const status=ratio>=1.15?'critical':ratio>=.9?'watch':'safe';
 return {capacity,crowd,predictedCrowd,ratio,status,horizonMinutes};
}
export function calculateRoute({zone,gates}){
 const candidates=gates.filter(g=>g.status!=='blocked'&&g.capacity>g.crowd);
 if(!candidates.length)return {zone,gate:null,safe:false,reason:'No exit has usable capacity'};
 const ranked=candidates.map(g=>({...g,score:(g.capacity-g.crowd)/Math.max(1,g.distance)})).sort((a,b)=>b.score-a.score);
 return {zone,gate:ranked[0].id,safe:true,alternatives:ranked.slice(1,3).map(g=>g.id),score:ranked[0].score};
}
export function prioritizeIncidents(items){return [...items].sort((a,b)=>(severityWeight[b.severity]||0)-(severityWeight[a.severity]||0));}
export function buildIncidentTimeline(items){return [...items].sort((a,b)=>new Date(`1970-01-01T${a.time}`)-new Date(`1970-01-01T${b.time}`));}
export function riskIndex({crowd,capacity,blocked=false,medical=0,weather=0}){
 const density=crowd/Math.max(1,capacity); return Math.min(100,Math.round(density*55+(blocked?25:0)+medical*5+weather*4));
}
export function responsePriority({risk,minutesToBottleneck,peopleAtRisk}){return Math.min(100,Math.round(risk+Math.max(0,40-minutesToBottleneck*5)+peopleAtRisk/40));}
