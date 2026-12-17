# Model quality tiers

Do not treat model tiers as universal. Quality depends on task, language, latency, context length, and evaluation set. The current UI collects a quality requirement but does not automatically downgrade models. Before adding recommendations, document benchmark evidence for every placement.

| Task | Frontier tier | Mid tier | Small tier | Evidence / judgment |
|---|---|---|---|---|
| Chat | To verify | To verify | To verify | Add public benchmark and date |
| Classification / extraction | To verify | To verify | To verify | Validate on representative examples |
| Summarisation | To verify | To verify | To verify | Evaluate faithfulness and context |
| Code generation | To verify | To verify | To verify | Use coding benchmark + own tests |
| RAG / Q&A | To verify | To verify | To verify | Evaluate groundedness and retrieval |
| Agentic / multi-step | To verify | To verify | To verify | Evaluate tool success and reliability |

Sources to consult: provider model documentation, Artificial Analysis, LMSYS Chatbot Arena, SWE-bench (coding), and task-specific evaluations. Cite exact pages and explain judgment calls.
