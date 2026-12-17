export type Task = 'chat'|'classification'|'summarization'|'code'|'rag'|'agentic';
export type Quality = 'frontier'|'good'|'cheapest';
export type Workload = {id:string; name:string; provider:string; model:string; requests:number; inputTokens:number; outputTokens:number; task:Task; quality:Quality; cacheShare:number; batchShare:number; inputPrice:number; outputPrice:number};
export type Lever = {name:string; saving:number; description:string};
export type LineResult = {line:Workload; current:number; optimized:number; recommended:string; levers:Lever[]};
