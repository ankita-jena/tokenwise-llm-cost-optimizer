import type {Workload,LineResult,Lever} from '../types';
export function currentCost(w:Workload):number {
 const input=w.requests*w.inputTokens*w.inputPrice/1_000_000;
 const output=w.requests*w.outputTokens*w.outputPrice/1_000_000;
 return input+output;
}
export function optimizeLine(w:Workload):LineResult {
 const current=currentCost(w);
 // Recommendations are transparent scenarios, not claims of equivalent model quality.
 // The user chooses a replacement price; this baseline models routing/caching/batch only.
 const inputCost=w.requests*w.inputTokens*w.inputPrice/1_000_000;
 // UI sliders store percentages (0–100), so convert them to fractions before applying.
 const cacheShare=Math.min(100,Math.max(0,Number(w.cacheShare)||0))/100;
 const batchShare=Math.min(100,Math.max(0,Number(w.batchShare)||0))/100;
 const cacheSaving=inputCost*cacheShare*.5; // conservative scenario: 50% effective reduction on repeated prefix
 const afterCache=current-cacheSaving;
 const batchSaving=afterCache*batchShare*.5; // scenario assumption: 50% discount on eligible batch traffic
 const afterBatch=afterCache-batchSaving;
 const routingSaving=afterBatch*.2; // scenario assumption: 20% of workload routed to a model 80% cheaper => 16% total
 const optimized=Math.max(0,afterBatch-routingSaving);
 const levers:Lever[]=[
  {name:'Prompt caching',saving:cacheSaving,description:`Assumes ${cacheShare*100}% repeated input prefix and 50% effective reduction on that portion.`},
  {name:'Batch',saving:batchSaving,description:`Assumes ${batchShare*100}% eligible traffic and 50% discount on that portion.`},
  {name:'Routing',saving:routingSaving,description:'Scenario assumes 20% of traffic is easy and routed to a model costing 80% less.'}
 ];
 return {line:w,current,optimized,recommended:'Scenario: cache repeated context, batch deferrable work, route easy requests',levers};
}
export function calculate(workloads:Workload[]) {
 const lines=workloads.map(optimizeLine);
 const current=lines.reduce((s,x)=>s+x.current,0);
 const optimized=lines.reduce((s,x)=>s+x.optimized,0);
 return {lines,current,optimized,monthlySavings:Math.max(0,current-optimized),annualSavings:Math.max(0,current-optimized)*12};
}
