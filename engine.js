// Pure incident grouping; accepts parsed JSON events.
const DevSignal = (() => {
 const levels = ['info','warn','error','critical'];
 function analyze(events) {
  if (!Array.isArray(events)) throw Error('Expected an array');
  const groups = new Map();
  for (const e of events) {
   if (!e || typeof e.service !== 'string' || !e.service.trim() || typeof e.message !== 'string' || !e.message.trim() || !levels.includes(e.severity)) throw Error('Invalid event');
   const key = JSON.stringify([e.service.trim(),e.message.trim()]);
   const g = groups.get(key) || {service:e.service.trim(),message:e.message.trim(),count:0,severity:'info'};
   g.count++;
   if (levels.indexOf(e.severity)>levels.indexOf(g.severity)) g.severity=e.severity;
   groups.set(key,g);
  }
  return [...groups.values()].sort((a,b)=>levels.indexOf(b.severity)-levels.indexOf(a.severity)||b.count-a.count||a.service.localeCompare(b.service));
 }
 return {analyze};
})();
if(typeof module !== 'undefined') module.exports=DevSignal;
