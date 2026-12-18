import {describe,it,expect} from 'vitest'; import {calculate,currentCost,optimizeLine} from './engine'; import type {Workload} from '../types';
const sample:Workload={id:'1',name:'Support bot',provider:'OpenAI',model:'GPT-4.1',requests:100000,inputTokens:1000,outputTokens:300,task:'chat',quality:'good',cacheShare:40,batchShare:20,inputPrice:2,outputPrice:8};
describe('cost engine',()=>{
 it('calculates input and output token cost',()=>expect(currentCost(sample)).toBe(440));
 it('returns zero for zero requests',()=>expect(currentCost({...sample,requests:0})).toBe(0));
 it('scales linearly with request volume',()=>expect(currentCost({...sample,requests:200000})).toBe(880));
 it('calculates annual savings as twelve months',()=>expect(calculate([sample]).annualSavings).toBe(calculate([sample]).monthlySavings*12));
 it('never optimizes to a negative cost',()=>expect(optimizeLine({...sample,cacheShare:100,batchShare:100}).optimized).toBeGreaterThanOrEqual(0));
 it('applies levers sequentially without double counting',()=>{const r=optimizeLine(sample); const sum=r.levers.reduce((s,l)=>s+l.saving,0); expect(r.current-r.optimized).toBeCloseTo(sum,8);});
 it('returns one result per workload line',()=>expect(calculate([sample,{...sample,id:'2'}]).lines).toHaveLength(2));
 it('keeps routing savings when cache and batch shares are zero',()=>expect(optimizeLine({...sample,cacheShare:0,batchShare:0}).optimized).toBeCloseTo(currentCost(sample)*0.8,8));
 it('interprets slider values as percentages, not multipliers',()=>{const r=optimizeLine({...sample,cacheShare:40,batchShare:20}); expect(r.optimized).toBeLessThan(r.current); expect(r.optimized).toBeCloseTo(288,3);});
 it('clamps slider percentages to the 0–100 range',()=>{const r=optimizeLine({...sample,cacheShare:150,batchShare:-10}); expect(r.optimized).toBeGreaterThanOrEqual(0); expect(r.optimized).toBeLessThan(r.current);});
});
