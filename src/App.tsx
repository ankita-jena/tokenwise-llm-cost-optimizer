import {useEffect,useMemo,useState} from 'react';
import {Activity,ArrowDownRight,BarChart3,BrainCircuit,Plus,Share2,Sparkles,Trash2,Zap} from 'lucide-react';
import {Bar,BarChart,CartesianGrid,ResponsiveContainer,Tooltip,XAxis,YAxis} from 'recharts';
import {calculate} from './lib/engine';
import {models,providers} from './data/models';
import type {Workload,Task,Quality} from './types';
const fresh=():Workload=>({id:crypto.randomUUID(),name:'Support assistant',provider:'OpenAI',model:'GPT-4.1',requests:100000,inputTokens:1200,outputTokens:300,task:'chat',quality:'good',cacheShare:35,batchShare:20,inputPrice:2,outputPrice:8});
const money=(n:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2}).format(n);
export default function App(){
 const [rows,setRows]=useState<Workload[]>(()=>{try{return JSON.parse(localStorage.getItem('tokenwise-workloads')||'null')||[fresh()]}catch{return [fresh()]}});
 const [plain,setPlain]=useState('We run a customer support bot with about 100,000 requests per month, around 1,200 input tokens and 300 output tokens per request. The system prompt is repeated often.');
 const [notice,setNotice]=useState(''); const [email,setEmail]=useState(''); const [saved,setSaved]=useState(false); const [showModels,setShowModels]=useState(false);
 useEffect(()=>localStorage.setItem('tokenwise-workloads',JSON.stringify(rows)),[rows]);
 const result=useMemo(()=>calculate(rows),[rows]);
 const update=(id:string,key:keyof Workload,value:string|number)=>setRows(rs=>rs.map(r=>r.id===id?{...r,[key]:value}:r));
 const add=()=>setRows(rs=>[...rs,fresh()]);
 const remove=(id:string)=>setRows(rs=>rs.filter(r=>r.id!==id));
 function parseText(){const req=plain.match(/([\d,.]+)\s*(?:requests|calls|chats)/i);const inp=plain.match(/([\d,.]+)\s*input tokens/i);const out=plain.match(/([\d,.]+)\s*output tokens/i);if(!req){setNotice('Could not confidently extract request volume. Please enter values in the form below.');return;}const n=(s:string)=>Number(s.replace(/,/g,''));setRows(rs=>rs.map((r,i)=>i? r:{...r,requests:n(req[1]),inputTokens:inp?n(inp[1]):r.inputTokens,outputTokens:out?n(out[1]):r.outputTokens}));setNotice('Draft extracted from your description. Review every field before relying on the estimate. Unspecified values were left unchanged.');}
 function reportData(){return {app:'Tokenwise LLM Cost Optimizer',createdAt:new Date().toISOString(),email:email||undefined,workloads:rows,summary:{currentMonthlySpend:result.current,optimizedMonthlyEstimate:result.optimized,monthlySavings:result.monthlySavings,annualSavings:result.annualSavings}};}
 async function share() {


  const reportText = `
TOKENWISE - LLM COST OPTIMIZATION REPORT

Current Monthly Spend: ${money(result.current)}

Optimized Monthly Estimate: ${money(result.optimized)}

Monthly Savings: ${money(result.monthlySavings)}

Annual Savings: ${money(result.annualSavings)}

Workloads: ${rows.length}

Generated: ${new Date().toLocaleString()}
`;

  try {
   if (navigator.share) {
    await navigator.share({
     title: 'Tokenwise Cost Optimization Report',
     text: reportText
    });

    setNotice('Report shared successfully!');
    return;
   }

   if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(reportText);

    setNotice('Report copied! Paste it into WhatsApp or email.');
    return;
   }

  } catch (error) {
   if (error instanceof Error && error.name === 'AbortError') {
    return;
   }
  }

  window.prompt('Copy your Tokenwise report:', reportText);
  setNotice('Copy the report from the dialog box.');
 }

 function saveLead(){if(email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setNotice('Please enter a valid email address, or leave it blank to save without email.');return;}const data=reportData();localStorage.setItem('tokenwise-saved-report',JSON.stringify(data));if(email)localStorage.setItem('tokenwise-lead',JSON.stringify({email,createdAt:data.createdAt,report:data.summary}));const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download='tokenwise-cost-optimization-report.json';document.body.appendChild(link);link.click();link.remove();URL.revokeObjectURL(link.href);setSaved(true);setNotice('Report saved to this browser and downloaded as a JSON file.');}
 const chart=result.lines.flatMap(l=>l.levers.map(x=>({name:`${l.line.name}: ${x.name}`,saving:Number(x.saving.toFixed(2))})));
 return <div className="app"><aside className="sidebar"><div className="brand"><span className="brand-icon"><Activity size={20}/></span> tokenwise<span className="beta">BETA</span></div><div className="nav-label">WORKSPACE</div><a className="nav active"><BarChart3 size={17}/> Cost optimizer</a><button type="button" className="nav" onClick={()=>setShowModels(true)}><BrainCircuit size={17}/> Model intelligence</button><div className="side-bottom"><div className="upgrade"><Sparkles size={18}/><b>Make every token count.</b><p>Understand spend before it surprises you.</p></div><small>Independent estimate · USD</small></div></aside>
 <main><header><div><span className="eyebrow">LLM SPEND INTELLIGENCE</span><h1>Know your AI costs.<br/><em>Keep more of your budget.</em></h1><p className="sub">Model your workload, uncover optimization opportunities, and estimate your savings.</p></div><div className="status"><span/> Calculator ready</div></header>
 <section className="intro"><div><Sparkles size={18}/><b>Start with your workload</b><p>Describe your usage in plain English. We’ll extract the numbers we can identify.</p></div><textarea value={plain} onChange={e=>setPlain(e.target.value)} aria-label="Describe your workload"/><button className="primary" onClick={parseText}>Extract workload <ArrowDownRight size={16}/></button></section>
 {notice&&<div className="notice" role="status">{notice}</div>}
 {showModels&&<div className="modal-backdrop" onClick={()=>setShowModels(false)}><section className="panel model-modal" role="dialog" aria-modal="true" aria-labelledby="model-title" onClick={e=>e.stopPropagation()}><div className="panel-title"><div><span className="eyebrow">MODEL INTELLIGENCE</span><h2 id="model-title">Model pricing comparison</h2><p>Editable indicative USD prices per 1 million tokens.</p></div><button className="secondary" onClick={()=>setShowModels(false)}>Close</button></div><div className="model-table-wrap"><table className="model-table"><thead><tr><th>Provider</th><th>Model</th><th>Tier</th><th>Input / 1M</th><th>Output / 1M</th></tr></thead><tbody>{models.map(m=><tr key={m.provider+m.name}><td>{m.provider}</td><td>{m.name}</td><td>{m.tier}</td><td>{money(m.input)}</td><td>{money(m.output)}</td></tr>)}</tbody></table></div><p className="model-note">Prices are illustrative starter values. Verify current provider pricing before making purchasing decisions.</p></section></div>}
 <div className="section-head"><div><span className="eyebrow">01 / INPUT</span><h2>Your workloads</h2><p>Add each distinct task and model as a separate line.</p></div><button className="secondary" onClick={add}><Plus size={16}/> Add workload</button></div>
 <section className="workloads">{rows.map((r,i)=><article className="work-card" key={r.id}><div className="card-top"><div className="number">{String(i+1).padStart(2,'0')}</div><input className="line-name" value={r.name} onChange={e=>update(r.id,'name',e.target.value)}/><button className="icon-btn" aria-label="Remove workload" onClick={()=>remove(r.id)}><Trash2 size={16}/></button></div><div className="fields">
 <label>Provider<select value={r.provider} onChange={e=>{const p=e.target.value;const m=models.find(x=>x.provider===p);setRows(rs=>rs.map(x=>x.id===r.id?{...x,provider:p,model:m?.name||'',inputPrice:m?.input||0,outputPrice:m?.output||0}:x));}}>{providers.map(p=><option key={p}>{p}</option>)}</select></label>
 <label>Model<select value={r.model} onChange={e=>{const m=models.find(x=>x.name===e.target.value);setRows(rs=>rs.map(x=>x.id===r.id?{...x,model:e.target.value,inputPrice:m?.input||0,outputPrice:m?.output||0}:x));}}>{models.filter(m=>m.provider===r.provider).map(m=><option key={m.name}>{m.name}</option>)}</select></label>
 <label>Requests / month<input type="number" min="0" value={r.requests} onChange={e=>update(r.id,'requests',+e.target.value)}/></label>
 <label>Input tokens / request<input type="number" min="0" value={r.inputTokens} onChange={e=>update(r.id,'inputTokens',+e.target.value)}/></label>
 <label>Output tokens / request<input type="number" min="0" value={r.outputTokens} onChange={e=>update(r.id,'outputTokens',+e.target.value)}/></label>
 <label>Task type<select value={r.task} onChange={e=>update(r.id,'task',e.target.value as Task)}>{[['chat','Chat'],['classification','Classification / extraction'],['summarization','Summarisation'],['code','Code generation'],['rag','RAG / Q&A'],['agentic','Agentic / multi-step']].map(([v,l])=><option value={v} key={v}>{l}</option>)}</select></label>
 <label>Quality requirement<select value={r.quality} onChange={e=>update(r.id,'quality',e.target.value as Quality)}><option value="frontier">Must stay frontier</option><option value="good">Good enough is fine</option><option value="cheapest">Cheapest that works</option></select></label>
 <label>Input cacheable prefix: {r.cacheShare}%<input type="range" min="0" max="100" value={r.cacheShare} onChange={e=>update(r.id,'cacheShare',+e.target.value)}/></label>
 <label>Requests eligible for batch: {r.batchShare}%<input type="range" min="0" max="100" value={r.batchShare} onChange={e=>update(r.id,'batchShare',+e.target.value)}/></label>
 <label>Input price / 1M tokens ($)<input type="number" min="0" step="0.01" value={r.inputPrice} onChange={e=>update(r.id,'inputPrice',+e.target.value)}/></label>
 <label>Output price / 1M tokens ($)<input type="number" min="0" step="0.01" value={r.outputPrice} onChange={e=>update(r.id,'outputPrice',+e.target.value)}/></label>
 </div></article>)}</section>
 <div className="section-head result-head"><div><span className="eyebrow">02 / YOUR ESTIMATE</span><h2>Optimization snapshot</h2><p>Illustrative scenarios based on the assumptions shown below.</p></div><button className="secondary" onClick={share}><Share2 size={16}/> Share report</button></div>
 <section className="metrics"><div className="metric"><span>Current monthly spend</span><strong>{money(result.current)}</strong><small>Based on your entered token prices</small></div><div className="metric"><span>Optimized monthly estimate</span><strong>{money(result.optimized)}</strong><small>After modeled levers</small></div><div className="metric highlight"><span>Potential annual savings</span><strong>{money(result.annualSavings)}</strong><small><ArrowDownRight size={14}/> {money(result.monthlySavings)} / month estimated</small></div></section>
 <section className="analysis-grid"><article className="panel"><div className="panel-title"><div><h3>Where savings may come from</h3><p>Sequential application prevents savings being counted twice.</p></div><Zap size={19}/></div><div className="chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={chart} margin={{top:10,right:10,left:0,bottom:55}}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="name" angle={-28} textAnchor="end" interval={0} height={70} tick={{fontSize:10}}/><YAxis tickFormatter={v=>`$${v}`}/><Tooltip formatter={(v)=>money(Number(v))}/><Bar dataKey="saving" fill="#24a58b" radius={[5,5,0,0]}/></BarChart></ResponsiveContainer></div></article><article className="panel"><div className="panel-title"><div><h3>What we assumed</h3><p>Change these assumptions to model your stack.</p></div></div><ul className="assumptions"><li><b>Cache</b><span>50% effective reduction on the repeated input portion.</span></li><li><b>Batch</b><span>50% discount on requests that can wait up to 24 hours.</span></li><li><b>Routing</b><span>20% easy traffic routed at 80% lower unit cost.</span></li><li><b>Order</b><span>Cache → batch → routing; each lever applies to the remaining spend.</span></li></ul></article></section>
 <section className="panel line-results"><div className="panel-title"><div><h3>Workload breakdown</h3><p>Per-line costs and scenario recommendations.</p></div></div>{result.lines.map(x=><div className="breakdown" key={x.line.id}><div><b>{x.line.name}</b><small>{x.line.provider} · {x.line.model}</small></div><div><small>Current</small><b>{money(x.current)}</b></div><div><small>Optimized</small><b>{money(x.optimized)}</b></div><div className="saving"><small>Potential savings</small><b>{money(x.current-x.optimized)}</b></div></div>)}</section>
 <section className="lead"><div><span className="eyebrow">SAVE YOUR WORK</span><h2>Keep this estimate close.</h2><p>Save a local copy of this report. Production email delivery and cloud storage require backend setup.</p></div><div className="lead-form"><input type="email" placeholder="Email (optional)" value={email} onChange={e=>setEmail(e.target.value)}/><button className="primary" onClick={saveLead}>{saved?'Saved':'Save report'}</button></div></section>
 <footer><span>tokenwise © 2026</span><span>Estimates are directional, not a guarantee of model quality or provider billing.</span></footer>
 </main></div>
}