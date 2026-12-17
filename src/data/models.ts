// Starter catalog. Verify every price against the provider's official pricing page before submission.
// Prices are USD per 1 million tokens. The starter intentionally labels these as editable estimates.
export const providers = ['OpenAI','Anthropic','Google Gemini','Mistral','DeepSeek','Groq (Llama)'];
export const models = [
 {provider:'OpenAI',name:'GPT-4.1',tier:'frontier',input:2,output:8},
 {provider:'OpenAI',name:'GPT-4.1 mini',tier:'mid',input:.4,output:1.6},
 {provider:'OpenAI',name:'GPT-4.1 nano',tier:'small',input:.1,output:.4},
 {provider:'Anthropic',name:'Claude Sonnet',tier:'frontier',input:3,output:15},
 {provider:'Anthropic',name:'Claude Haiku',tier:'small',input:.8,output:4},
 {provider:'Google Gemini',name:'Gemini Pro',tier:'frontier',input:1.25,output:5},
 {provider:'Google Gemini',name:'Gemini Flash',tier:'small',input:.1,output:.4},
 {provider:'Mistral',name:'Mistral Large',tier:'frontier',input:2,output:6},
 {provider:'Mistral',name:'Mistral Small',tier:'small',input:.1,output:.3},
 {provider:'DeepSeek',name:'DeepSeek Chat',tier:'mid',input:.27,output:1.1},
 {provider:'Groq (Llama)',name:'Llama hosted',tier:'mid',input:.2,output:.2}
] as const;
