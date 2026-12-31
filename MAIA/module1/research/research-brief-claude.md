# Foundations and Prompting for Agents: Research Brief for Level 1, Single Agent in a Harness

This brief covers the eight conceptual topics and eight learning outcomes (LO1 to LO8) of the week, for a curriculum team and the build step that follows it, using sources retrieved up to 2026-12-28. Each topic section has the same seven parts: the idea in plain language (for functional professionals), the mechanism, the evidence, a short code excerpt (for developers and analysts), two worked examples, the decision a technical lead faces, and where the idea breaks down. Appendix A is the source ledger, Appendix B tests every claim in the week's own wording, and Appendix C lists conflicts, unsupported claims and unread sources. Research stopped at the 60-source limit: 57 web sources were opened, plus 6 package-registry pages used for versions and SDK details. Three labels mark anything that is not a retrieved fact: "constructed" means an example written for this brief, "calculated" means arithmetic done here from cited inputs, and "inference" means a judgement drawn from cited sources. The seed file prompt-template-seed.md did not arrive with the request, so TCR and GCS are used only with the expansions the request gives (Task-Context-Result and Goal-Context-Success). Anthropic and OpenAI are the two providers compared throughout; Google was not covered.

## 1. How LLMs behave, and choosing a model

### The idea in plain language

This section supports LO1. A large language model (LLM) is a program that reads text and writes text. Four behaviours shape every decision about using one. It can see only a limited amount at once, called the context window, measured in tokens (the small chunks of text a model reads and bills by). It can be told to work harder or less hard, through a setting called reasoning effort. It may answer the same question differently on different days, which is called non-determinism. And it charges for every token in and every token out. Vendors sell models in tiers, from a large, expensive model to a small, cheap one. Choosing well means finding the cheapest tier and effort level that still passes your own test, and Anthropic's pricing guidance frames that comparison as cost per completed task, not cost per token [source: https://platform.claude.com/docs/en/about-claude/pricing, accessed 2026-12-28].

### How it works

The context window holds the system prompt, every message, tool definitions, tool results and the reply being written, including the model's own thinking [source: https://platform.claude.com/docs/en/build-with-claude/context-windows, accessed 2026-12-28]. Earlier turns stay in full, so the window fills as a conversation goes on [source: https://platform.claude.com/docs/en/build-with-claude/context-windows, accessed 2026-12-28]. If the input alone is too large, Anthropic's API rejects the request; if the reply runs into the limit on Claude 4.5 or newer, it stops with a reason of `model_context_window_exceeded` [source: https://platform.claude.com/docs/en/build-with-claude/context-windows, accessed 2026-12-28]. An agent sends its history back to the model at each step, so the same early tokens are billed again and again [source: https://openai.com/index/unrolling-the-codex-agent-loop/, accessed 2026-12-28]. Prompt caching, where the vendor charges less for text it has just seen, cuts the price of repeats, but cached text still takes up window space [source: https://platform.claude.com/docs/en/build-with-claude/context-windows, accessed 2026-12-28].

Effort is set per request. Anthropic uses `output_config.effort`, with `low`, `medium`, `high`, `xhigh` and `max`; it affects all output, including how many tool calls the model makes [source: https://platform.claude.com/docs/en/build-with-claude/effort, accessed 2026-12-28]. OpenAI uses `reasoning.effort`, and each model accepts its own subset of values: GPT-6.1 Terra (third tier) and GPT-6 Luna (small tier) also accept `none`, while GPT-6.3 Astra (top tier) and GPT-6.2 Sol (second tier) start at `low` [source: https://developers.openai.com/api/docs/models, accessed 2026-12-28]. OpenAI bills hidden reasoning tokens as output, and a run can spend its whole output allowance on reasoning and return nothing visible [source: https://developers.openai.com/api/docs/guides/reasoning, accessed 2026-12-28]. On Claude models, thinking likewise counts toward `max_tokens` even when it is not shown [source: https://platform.claude.com/docs/en/build-with-claude/effort, accessed 2026-12-28]. Non-determinism has a different cause: hosted models process many users' requests in batches, and tiny numerical differences between batch sizes can change a word, after which the text diverges [source: https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/, accessed 2026-12-28].

| Vendor and model (API name) | Tier, in the vendor's terms | Window / max output | Input, cached read, output (US$ per million tokens) | Effort values (default) |
|---|---|---|---|---|
| Claude Fable 5.2 (`claude-fable-5-2`) | Top: demanding reasoning, long-horizon agents | 1M / 128K | 8.00, 0.20, 40.00 | low to max (high) |
| Claude Opus 5.6 (`claude-opus-5-6`) | Second: long-running agentic coding, knowledge work | 1M / 128K | 4.00, 0.20, 20.00 | low to max (medium) |
| Claude Sonnet 5.6 (`claude-sonnet-5-6`) | Middle: speed and intelligence combined | 1M / 128K | 2.00, 0.10, 10.00 | low to max (medium) |
| Claude Haiku 5.5 (`claude-haiku-5-5`) | Small: high volume, low latency | 1M / 128K | 0.10, 0.01, 0.50 (five times higher when the prompt passes 100,000 tokens) | low to max (medium) |
| GPT-6.3 Astra (`gpt-6.3-astra`) | Top: hardest projects | 1.05M / 128K | 8.00, 0.40, 40.00 | low to max (medium) |
| GPT-6.2 Sol (`gpt-6.2-sol`) | Second: everyday work, agents at scale | 1.05M / 128K | 2.00, 0.10, 10.00 | low to max (default not found) |
| GPT-6.1 Terra (`gpt-6.1-terra`) | Third: fast, efficient, visual and computer use | 1.05M / 128K | 1.00, 0.05, 5.00 | none, low to max (default not found) |
| GPT-6 Luna (`gpt-6-luna`) | Small: focused, high volume | 1.05M / 128K | 0.10, 0.01, 0.50 | none, low to max (medium) |

*Table sources: Claude names, tiers and windows [source: https://platform.claude.com/docs/en/about-claude/models/overview, accessed 2026-12-28]; Claude prices [source: https://platform.claude.com/docs/en/about-claude/pricing, accessed 2026-12-28]; Claude effort [source: https://platform.claude.com/docs/en/build-with-claude/effort, accessed 2026-12-28]; OpenAI names, tiers, windows and effort values [source: https://developers.openai.com/api/docs/models, accessed 2026-12-28]; OpenAI prices, which rise to 2x input and 1.5x output above 272,000 input tokens [source: https://developers.openai.com/api/docs/pricing, accessed 2026-12-28]; OpenAI defaults [source: https://developers.openai.com/api/docs/guides/reasoning, accessed 2026-12-28]. "Second", "Middle" and "Third" are labels from price order (inference); OpenAI calls all four flagship models.*

### The evidence

On window size, the vendors' own pages settle one thing: within each vendor, every current tier lists the same window and output limit [source: https://platform.claude.com/docs/en/about-claude/models/overview, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/models, accessed 2026-12-28]. Tier is therefore a choice about capability, price and speed, not capacity (inference). A bigger window does not mean better use of it. Chroma tested 18 models in July 2025 and found clearly better answers from focused inputs of about 300 tokens than from full inputs of about 113,000 [source: https://www.trychroma.com/research/context-rot, accessed 2026-12-28]. Anthropic's documentation also warns that recall and accuracy fall as tokens accumulate [source: https://platform.claude.com/docs/en/build-with-claude/context-windows, accessed 2026-12-28]. The most recent study opened disagrees about the cause in agents: Mittal (August 2026, nine models, single-author preprint, synthetic tasks) found that success fell with the number of steps, not the length of the context, and that trimming context made the decline steeper [source: https://arxiv.org/abs/2609.01660, accessed 2026-12-28]. No replication on the current models was found.

On variation, Horace He and colleagues at Thinking Machines Lab ran one prompt 1,000 times at temperature 0, the setting meant to remove randomness, on an open 235-billion-parameter Qwen3 model. They got 80 different answers, the most common appearing 78 times; a modified set-up produced 1,000 identical ones [source: https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/, accessed 2026-12-28]. On effort, more is not reliably better. Gema and colleagues (2025) built tasks on which longer reasoning lowered accuracy, though other tasks and models improved, and all the models tested are now superseded [source: https://arxiv.org/pdf/2507.14417, accessed 2026-12-28]. Current guidance agrees: Anthropic says `max` on Claude Sonnet 5.6 (middle tier) can use far more tokens without any benefit [source: https://platform.claude.com/docs/en/build-with-claude/effort, accessed 2026-12-28], and OpenAI reserves `xhigh` for work where evaluations show a gain worth the delay and cost [source: https://developers.openai.com/api/docs/guides/reasoning, accessed 2026-12-28]. On smaller models, Elbakoury and colleagues (2026) sent 1,319 school-maths questions to GPT-6 Luna (small tier) first and passed failures to GPT-6.1 Sol (second tier, since replaced by GPT-6.2 Sol). Accuracy matched the larger model, 97.95% against 97.88%, at 2.19 times lower cost [source: https://arxiv.org/pdf/2611.15911, accessed 2026-12-28]. That is one benchmark, not proof for agents.

### Code

```python
import anthropic
client = anthropic.Anthropic()

response = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=4096,
    messages=[
        {
            "role": "user",
            "content": "Analyze the trade-offs between microservices and monolithic architectures",
        }
    ],
    output_config={"effort": "medium"},
)

for block in response.content:
    if block.type == "text":
        print(block.text)
```

This follows Anthropic's effort page; the import line is added, and no beta feature is used [source: https://platform.claude.com/docs/en/build-with-claude/effort, accessed 2026-12-28]. `model` picks the tier (here Claude Opus 5.6, second tier); `max_tokens` caps thinking and answer together; `output_config` sets the effort; the loop prints only the text, skipping thinking blocks. The OpenAI equivalent passes `reasoning={"effort": "medium"}` to `client.responses.create` and caps output with `max_output_tokens`; a run that hits the cap returns `status` of `incomplete` [source: https://developers.openai.com/api/docs/guides/reasoning, accessed 2026-12-28].

### Two worked examples

**Support (constructed).** A team sorts 10,000 tickets a month into ten categories. Assume 1,500 tokens in and 100 out per ticket, with no caching and no thinking tokens. At list prices the month costs about $2 on Claude Haiku 5.5 or GPT-6 Luna (small tier), $40 on Claude Sonnet 5.6 (middle) or GPT-6.2 Sol (second), $80 on Claude Opus 5.6 (second) and $160 on Claude Fable 5.2 or GPT-6.3 Astra (top); thinking tokens would add to these figures (calculated from [source: https://platform.claude.com/docs/en/about-claude/pricing, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/pricing, accessed 2026-12-28]). Classification is a job Anthropic names for its small tier [source: https://platform.claude.com/docs/en/about-claude/models/overview, accessed 2026-12-28]. The sensible test is to run the same labelled tickets through two tiers and move up only the categories the small model gets wrong.

**Data engineering (constructed).** An agent investigates a failed pipeline in 20 steps. Assume 5,000 tokens of instructions and tools at the start, with 500 tokens written and 1,000 tokens of tool results added per step. On Claude Opus 5.6 (second tier) the run costs about $1.74 without caching and $0.44 with it. Ten steps cost $0.57 uncached, so doubling the steps roughly triples the bill, because the history is resent each time (calculated from [source: https://platform.claude.com/docs/en/about-claude/pricing, accessed 2026-12-28]). The order of work follows: turn on caching, trim the logs the tools return, start at `medium` effort, then compare one effort level up against one tier up on the same failures.

### The technical lead's decision

The options are a tier, an effort level, or a mix. Vendors disagree on where to start: Anthropic points unsure users to Claude Opus 5.6, its second tier [source: https://platform.claude.com/docs/en/about-claude/models/overview, accessed 2026-12-28], while OpenAI points them to GPT-6.3 Astra, its top tier [source: https://developers.openai.com/api/docs/models, accessed 2026-12-28]. A workable order (inference) is to write the test set, begin on the vendor's suggested model at default effort, confirm quality, then step down until the test fails. Accuracy, cost and speed are the right first three measures, but add cost per completed task, reliability over many steps, and data-retention rules, which affect who may use Claude Opus 5.6 and Fable 5.2 [source: https://platform.claude.com/docs/en/about-claude/models/overview, accessed 2026-12-28].

| Option | Accuracy | Money | Speed | Risk |
|---|---|---|---|---|
| Top or second tier everywhere | Strongest start | Highest | Claude Fable and Opus tiers rated "Moderate" [source: https://platform.claude.com/docs/en/about-claude/models/overview, accessed 2026-12-28] | Overspending on simple work (inference) |
| Small tier everywhere | Fits narrow tasks; Claude Haiku 5.5 (small) at `low` may skip checks [source: https://platform.claude.com/docs/en/build-with-claude/effort, accessed 2026-12-28] | 40 times below Claude Opus 5.6 at list price (calculated [source: https://platform.claude.com/docs/en/about-claude/pricing, accessed 2026-12-28]) | Claude Haiku tier rated fastest [source: https://platform.claude.com/docs/en/about-claude/models/overview, accessed 2026-12-28] | Quiet failures in long runs (inference) |
| Higher effort, same model | Can help, unevenly [source: https://platform.claude.com/docs/en/build-with-claude/effort, accessed 2026-12-28] [source: https://arxiv.org/pdf/2507.14417, accessed 2026-12-28] | More output tokens | Slower | Allowance spent before an answer appears [source: https://developers.openai.com/api/docs/guides/reasoning, accessed 2026-12-28] |
| Small first, escalate on a failed check | Matched the larger model on one maths test [source: https://arxiv.org/pdf/2611.15911, accessed 2026-12-28] | 2.19 times lower in that test [source: https://arxiv.org/pdf/2611.15911, accessed 2026-12-28] | Two calls when escalated | Needs a check you trust (inference) |

### Where it breaks down

Four misreadings are common. "Temperature 0 gives the same answer every time" failed in the Thinking Machines test [source: https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/, accessed 2026-12-28]. "A million-token window means I can load everything" confuses capacity with accuracy [source: https://www.trychroma.com/research/context-rot, accessed 2026-12-28]. "The cheaper token is the cheaper task" ignores retries and extra steps, and token counts differ: Anthropic's newer tokenizer produces about 30% more tokens for the same text than its older one [source: https://platform.claude.com/docs/en/about-claude/pricing, accessed 2026-12-28]. "Effort is a budget" is wrong too, and the line to quote is Anthropic's: "Effort is a behavioral signal, not a strict token budget." [source: https://platform.claude.com/docs/en/build-with-claude/effort, accessed 2026-12-28]

## 2. What an agent is

### The idea in plain language

This section supports LO2. In a chat, you ask and the model answers. In a fixed workflow, a program calls the model at set points, in an order somebody wrote down beforehand. In an agent, the model decides what to do next: it picks a tool, sees what happened, and picks again until it judges the goal met. Tools are the things it may use, such as a search, a database lookup or an email draft. So the test is not how clever the system seems but who chooses the next step. Anthropic draws the same line, separating predefined code paths (workflows) from systems where the model directs its own process (agents) [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28]. OpenAI excludes simple chatbots and single-turn uses from its definition, because the model there does not control the work [source: https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/, accessed 2026-12-28].

### How it works

A run starts with a request. The model reads the request, its instructions and the list of tools, then either answers or asks for a tool. The model never runs the tool itself: the surrounding software does, and passes the result back [source: https://simonwillison.net/2025/Sep/18/agents/, accessed 2026-12-28] [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28]. That surrounding software is called the harness, and Section 7 covers it. The model reads the result and decides again. It can stop when finished, pause for a person at a checkpoint or a blocker [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28], or be stopped by a limit.

Memory needs care, because the week's wording puts it inside the definition. Within one run, the growing conversation is the short-term memory: earlier tool calls and results stay in view [source: https://simonwillison.net/2025/Sep/18/agents/, accessed 2026-12-28]. When that history nears the window limit, the Claude Agent SDK (Anthropic's toolkit for building agents) summarises older parts, and early instructions can be lost [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28]. Long-term memory is an optional extra, usually offered through another tool [source: https://simonwillison.net/2025/Sep/18/agents/, accessed 2026-12-28] [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool, accessed 2026-12-28]. Anthropic lists memory, retrieval and tools as additions to the basic model from which both workflows and agents are built, so memory does not tell the two apart [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28]. OpenAI's guide names three foundations, and memory is not one of them: model, tools, instructions [source: https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/, accessed 2026-12-28].

| | Chat | Fixed workflow | Agent |
|---|---|---|---|
| Who picks the next step | The person | Code written in advance [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28] | The model [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28] [source: https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/, accessed 2026-12-28] |
| Tools | None needed | Used at preset points [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28] | Chosen by the model as it goes [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28] |
| Number of steps | One reply per message | Known in advance | Cannot be predicted [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28] |
| Suits | Questions and drafts | Well-defined tasks [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28] | Open-ended problems [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28] |

*The chat column is partly inference: no source opened defines "chat" formally. A chat window can also have an agent behind it.*

### The evidence

The idea of mixing reasoning with action comes from the ReAct paper (Yao and colleagues, 2022), where interleaving the two beat earlier learning-based methods by 34 percentage points on one simulated household benchmark and 10 on a shopping one [source: https://arxiv.org/abs/2210.03629, accessed 2026-12-28]. Those models are long superseded, so the result shows that the pattern helps, not how good agents are today. For professional work, APEX-Agents (Mercor, version 3, February 2026) set 480 tasks in investment banking, consulting and law. The best agent passed 24.0% at the first attempt [source: https://arxiv.org/pdf/2601.14242v3, accessed 2026-12-28]. That model, Gemini 3 Flash (its vendor's Flash line), and the others tested predate the current line-ups, and no equivalent figure for current models was retrieved.

Agents also cost more. In Anthropic's own data from June 2025, agents used about four times as many tokens as chats, and systems with several agents about 15 times as many [source: https://www.anthropic.com/engineering/multi-agent-research-system, accessed 2026-12-28]. Named deployments exist but are self-reported on OpenAI's site. The accounting-software firm Basis says an onboarding agent cut first-day set-up for new hires from two hours to 30 minutes, with HR handling exceptions, and the sales-tools firm Clay says overnight account research saves about an hour of inbox sorting a night [source: https://openai.com/index/ai-native-company-workflows/, accessed 2026-12-28]. Treat both as illustrations, not measurements.

### Code

```python
def workflow(client, ticket):
    text = ticket
    for step in ["Classify this support ticket as billing, delivery or other.",
                 "Draft a two-sentence reply for a ticket of this class."]:
        message = client.messages.create(
            model="claude-opus-5-6", max_tokens=4096, system=step,
            messages=[{"role": "user", "content": f"{ticket}\n\n{text}"}])
        text = "".join(b.text for b in message.content if b.type == "text")
    return text
```

This is a fixed workflow, not an agent, and it is shown for contrast with the loop in Section 3. It is constructed from the call shown on Anthropic's prompting page [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, accessed 2026-12-28] and was run here against a stand-in client, not a live model. The list fixes the two steps and their order; each pass calls the model (Claude Opus 5.6, second tier) with one step's instruction; the last line feeds the output forward. Nothing the model says can add, skip or reorder a step. In an agent, the code would offer tools and let the model choose.

### Two worked examples

**HR (constructed, on the pattern Basis reports).** A new starter asks for help on day one. A chat explains the laptop policy. A workflow sends the same five emails to everyone. An agent checks which accounts exist, finds that payroll access is missing, requests it, confirms it works, and passes an unusual visa question to a person. The value lies in the varying path: every starter has a different gap.

**Engineering (from Anthropic's documentation).** Asked to fix failing tests in one file, an agent runs the tests and sees three failures, reads two files, edits the code and re-runs the tests, then reports success in plain text [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28]. Coding suits agents because tests give a clear signal to act on, though Anthropic still advises human review for the wider fit [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28].

### The technical lead's decision

Both vendors advise starting with the simplest thing that works [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28] [source: https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/, accessed 2026-12-28]. OpenAI gives three signs that an agent is worth it: complex judgement, rules that have become hard to maintain, and heavy use of unstructured text [source: https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/, accessed 2026-12-28].

| Option | Accuracy | Money and speed | Risk |
|---|---|---|---|
| Single model call, with good context | Enough for many applications [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28] | Cheapest, fastest | Low: nothing acts on its own (inference) |
| Fixed workflow | Consistent on well-defined tasks [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28] | Middle (inference) | Breaks when the case does not fit the path (inference) |
| Agent | Suits work whose steps cannot be planned [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28] | About 4 times chat tokens [source: https://www.anthropic.com/engineering/multi-agent-research-system, accessed 2026-12-28] | Errors can compound over steps [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28] |

### Where it breaks down

Two traps matter for teaching. First, the vendors use "workflow" differently: for Anthropic it is the alternative to an agent [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28], while OpenAI describes an agent as managing a workflow [source: https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/, accessed 2026-12-28]. Define the word once and flag the difference. Second, "agent" is often read as "digital employee", a reading the independent developer Simon Willison rejects because software cannot be held accountable [source: https://simonwillison.net/2025/Sep/18/agents/, accessed 2026-12-28]. His own definition is the line to quote: "An LLM agent runs tools in a loop to achieve a goal." [source: https://simonwillison.net/2025/Sep/18/agents/, accessed 2026-12-28]

## 3. The agent loop in code

### The idea in plain language

This section supports LO3. An agent is a short piece of code that repeats. It sends the model the story so far, and the model replies in one of two ways: "please run this tool" or "here is my answer". If it wants a tool, the code runs it, adds the result to the story and asks again. If it gives an answer, the code stops. The whole pattern fits in about 15 lines. The five verbs in the week's wording map onto it like this: the model reasons and decides, the code calls the tool and feeds back the result, and a simple test decides when to stop (inference from [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28] [source: https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/function-calling, accessed 2026-12-28]).

### How it works

Anthropic's documentation describes the cycle in five parts: receive the prompt, evaluate and respond, execute tools, repeat, return the result [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28]. OpenAI's function-calling guide sets out the same sequence, ending with either a final answer or more tool calls [source: https://developers.openai.com/api/docs/guides/function-calling, accessed 2026-12-28]. The two differ in how they signal the next move. Anthropic returns a `stop_reason`; the value `tool_use` means run a tool and continue [source: https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons, accessed 2026-12-28]. OpenAI returns a list of output items, and the code looks for any of type `function_call` [source: https://developers.openai.com/api/docs/guides/function-calling, accessed 2026-12-28]. Say "step" in the course for one pass through the loop: the Claude Agent SDK calls it a "turn" [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28], but OpenAI's Codex team uses "turn" for everything between a user's message and the final reply [source: https://openai.com/index/unrolling-the-codex-agent-loop/, accessed 2026-12-28].

The week names three ways a run ends: done, give up, hand back to a person. Each exists, but no source opened counts exactly three, and the list leaves out the case where the harness stops the run. Anthropic's API has nine stop reasons, including an output cut-off, a refusal, a full context window and a rare failure to match a schema; one of the nine, `server_timeout`, is a beta feature [source: https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons, accessed 2026-12-28]. The Claude Agent SDK adds results for hitting the step limit or the spending limit [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28]. OpenAI's Agents SDK can finish, pause for approval, save a checkpoint or raise an error [source: https://openai.github.io/openai-agents-python/running_agents/, accessed 2026-12-28]. A better teaching set is four: done, gave up, handed back, stopped by a limit or error (inference).

| Point | Anthropic Messages API | OpenAI Responses API |
|---|---|---|
| Tool request looks like | `tool_use` block [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls, accessed 2026-12-28] | `function_call` item [source: https://developers.openai.com/api/docs/guides/function-calling, accessed 2026-12-28] |
| Arguments arrive as | An object in `input` [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls, accessed 2026-12-28] | A JSON string in `arguments`, to be parsed [source: https://developers.openai.com/api/docs/guides/function-calling, accessed 2026-12-28] |
| Signal to continue | `stop_reason` is `tool_use` [source: https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons, accessed 2026-12-28] | A `function_call` item is present [source: https://developers.openai.com/api/docs/guides/function-calling, accessed 2026-12-28] |
| Result goes back as | `tool_result` block in a `user` message [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls, accessed 2026-12-28] | `function_call_output` item [source: https://developers.openai.com/api/docs/guides/function-calling, accessed 2026-12-28] |
| Request and result matched by | `tool_use_id` [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls, accessed 2026-12-28] | `call_id` [source: https://developers.openai.com/api/docs/guides/function-calling, accessed 2026-12-28] |

### The evidence

The strongest evidence concerns how runs end. APEX-Agents gave each agent up to 250 steps. The share of runs that hit the cap ranged from 0.0% to 29.8% by model, yet between 40.3% and 62.2% of runs scored zero [source: https://arxiv.org/pdf/2601.14242v3, accessed 2026-12-28]. For most models, then, the usual failure was a run that finished normally with a wrong answer. "Stopped" and "succeeded" are different facts, and Anthropic's SDK documentation says so: its `success` result means only that the loop ended [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28].

Runs without good stopping rules do go wrong. Early versions of Anthropic's research agent kept searching after they had enough, looked endlessly for sources that did not exist, and started 50 helper agents for simple questions [source: https://www.anthropic.com/engineering/multi-agent-research-system, accessed 2026-12-28]. Length also costs money, because the history is resent at each step. OpenAI's Codex team notes that the data sent grows with the square of the conversation length, while caching keeps the cost of running the model close to linear, provided the start of the prompt never changes [source: https://openai.com/index/unrolling-the-codex-agent-loop/, accessed 2026-12-28].

### Code

```python
# A. Anthropic
def run_agent(client, user_query, tools, execute_tools, max_steps=10):
    messages = [{"role": "user", "content": user_query}]
    for _ in range(max_steps):
        response = client.messages.create(
            model="claude-opus-5-6",
            max_tokens=4096,
            messages=messages,
            tools=tools,
        )
        if response.stop_reason != "tool_use":
            return response.stop_reason, response
        tool_results = execute_tools(response.content)
        messages.append({"role": "assistant", "content": response.content})
        messages.append({"role": "user", "content": tool_results})
    return "step_limit", response
```

```python
# B. OpenAI (needs: import json)
def run_openai(client, question, tools, run_tool, max_steps=10):
    input_list = [{"role": "user", "content": question}]
    for _ in range(max_steps):
        response = client.responses.create(
            model="gpt-6.3-astra", tools=tools, input=input_list)
        input_list += response.output
        calls = [i for i in response.output if i.type == "function_call"]
        if not calls:
            return response.status, response
        for item in calls:
            result = run_tool(item.name, json.loads(item.arguments))
            input_list.append({"type": "function_call_output",
                               "call_id": item.call_id, "output": result})
    return "step_limit", response
```

Excerpt A adapts the tool loop on Anthropic's stop-reasons page [source: https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons, accessed 2026-12-28], and B adapts the single round trip in OpenAI's function-calling guide [source: https://developers.openai.com/api/docs/guides/function-calling, accessed 2026-12-28]; neither uses a beta feature. Both were run here against stand-in clients, not live models (Claude Opus 5.6, second tier; GPT-6.3 Astra, top tier). In each, the list is the agent's short-term memory; `create` is the reason-and-decide step; `execute_tools` or `run_tool` is code you write; the appended items let the model read the result; and `max_steps` stops a runaway. The vendor's version of A loops with no step limit and treats every other stop reason as final, so a useful class exercise is to ask what happens on a refusal or a cut-off. The label `step_limit` is this brief's own.

### Two worked examples

**Operations (constructed).** "Why is purchase order 17 late?" Step 1: the model asks for `get_order(17)`, and the code returns "shipped, carrier X". Step 2: it asks for `track_shipment`, and the code returns "held at customs, document missing". Step 3: it answers in text, asks for no tool, and the run is done. Now vary the ending. If the order number does not exist, the agent says so and gives up. If release needs a customs payment, it hands back, since payments are among OpenAI's examples of high-risk actions that need a person [source: https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/, accessed 2026-12-28]. If the tracking tool keeps failing, the step limit stops the run.

**Engineering (from Anthropic's documentation).** The test-fixing run in Section 2 takes four steps: run tests, read files, edit and re-run, report. With a limit of two steps it would have stopped before the edit [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28]. The final text-only reply counts as a step, so a limit set to the exact number of tool steps ends the run without an answer [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28].

### The technical lead's decision

The choice is between writing the loop and using a vendor's SDK. The SDK defaults differ in ways that matter: the Claude Agent SDK sets no step limit unless you ask for one [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28], while OpenAI's Agents SDK stops at 10 [source: https://openai.github.io/openai-agents-python/running_agents/, accessed 2026-12-28]. Decide too what happens at the limit: fail, resume the saved session with a higher limit [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28], or return a prepared fallback answer [source: https://openai.github.io/openai-agents-python/running_agents/, accessed 2026-12-28].

| Option | Accuracy | Money | Speed | Risk |
|---|---|---|---|---|
| Write the loop | Same model, full visibility (inference) | Engineering time | Slower to build | You must add limits, approvals and logs yourself (inference) |
| Use a vendor SDK | Same model | Less code to maintain (inference) | Faster to build | Unnoticed defaults, such as no step limit [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28] |

### Where it breaks down

The commonest misreading is that the model runs the tool; it only asks, and the code acts [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/function-calling, accessed 2026-12-28]. The second is that a refused tool call ends the run: in the Claude Agent SDK, the model is told about the refusal and usually tries another route or reports that it is stuck [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28]. The third is that a loop must be risky because it repeats. Anthropic's guide treats limits as a normal part of the design: "it's also common to include stopping conditions" [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28].

## 4. Tools and structured outputs

### The idea in plain language

This section supports LO4. A tool is a function that the model may ask your software to run: look up an invoice, query a database, draft an email. Each tool comes with a short description, much like a job card, saying what it does, when to use it and what details it needs. A structured output is an answer in a fixed form, such as a row with the columns `invoice_id`, `amount` and `decision`, instead of a paragraph. A script can check a form. It cannot reliably check prose. Tools let an agent act; structured outputs let the next step trust the shape of what came back, though not the truth of it [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/structured-outputs, accessed 2026-12-28].

### How it works

Your code sends the model a list of tool definitions. Each has a name, a description and an input schema, which is a machine-readable list of the fields a call must contain. When the model wants a tool, it returns a request; your code runs the function and returns the result; the model continues [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/function-calling, accessed 2026-12-28]. Vendor-hosted "server tools", such as Anthropic's web search, are the exception, because the vendor runs them [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls, accessed 2026-12-28]. Anthropic calls the description the biggest single influence on how well a tool is used, and advises at least three or four sentences on what it does, when to use it, when not to, and its limits [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools, accessed 2026-12-28]. When a tool fails, send the failure back as information. Anthropic marks the result `is_error: true` and recommends saying what went wrong and what to try next [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls, accessed 2026-12-28]. OpenAI returns whatever text you choose, so the error goes in the output itself, and its guide recommends a deadline, a cap on calls for the whole task and a timeout for each call [source: https://developers.openai.com/api/docs/guides/function-calling, accessed 2026-12-28].

For the final answer, both vendors accept a schema and hold the reply to it. Anthropic compiles the schema into a grammar that limits what the model can write [source: https://platform.claude.com/docs/en/build-with-claude/structured-outputs, accessed 2026-12-28]. OpenAI applies its schema only to replies that finish and are not refusals [source: https://developers.openai.com/api/docs/guides/structured-outputs, accessed 2026-12-28]. The exceptions matter. A refusal or a cut-off reply may not fit the schema at either vendor [source: https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/structured-outputs, accessed 2026-12-28]. Claude models later than 5.5 can also return a rare stop reason, `schema_enforcement_failed`, and Anthropic's advice then is to discard the reply, retry, check that the prompt and schema agree, and finally log it or pass it to a person [source: https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting, accessed 2026-12-28].

| Point | Anthropic | OpenAI (Responses API) |
|---|---|---|
| Input schema field | `input_schema` [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools, accessed 2026-12-28] | `parameters` [source: https://developers.openai.com/api/docs/guides/function-calling, accessed 2026-12-28] |
| Strict inputs | `strict: true`, off unless set [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools, accessed 2026-12-28] | Tried by default, falling back to non-strict [source: https://developers.openai.com/api/docs/guides/function-calling, accessed 2026-12-28] |
| Tool failure | `is_error: true` plus text [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls, accessed 2026-12-28] | Text in `output`; no error flag found [source: https://developers.openai.com/api/docs/guides/function-calling, accessed 2026-12-28] |
| Structured final answer | `output_config.format` [source: https://platform.claude.com/docs/en/build-with-claude/structured-outputs, accessed 2026-12-28] | `text.format` [source: https://developers.openai.com/api/docs/guides/structured-outputs, accessed 2026-12-28] |
| Text-length rules in the schema | Not enforced; check in code [source: https://platform.claude.com/docs/en/build-with-claude/structured-outputs, accessed 2026-12-28] | Supported [source: https://developers.openai.com/api/docs/guides/structured-outputs, accessed 2026-12-28] |
| Forcing a tool call | Rejected with a 400 error on Claude Fable 5.2 (top tier), Opus 5.6 (second), Sonnet 5.6 (middle) and their 5.1 or 5.5 predecessors [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools, accessed 2026-12-28] | Supported through `required` or a named function [source: https://developers.openai.com/api/docs/guides/function-calling, accessed 2026-12-28] |

### The evidence

Asking for a format can cost accuracy, but the effect depends on the model. "The Format Tax" (Lee and colleagues, April 2026, preprint) tested six small open models and four commercial ones. On the open models, simply asking for a format lowered accuracy on reasoning tasks by 3.9 points on average, while most recent commercial models showed little or no loss [source: https://arxiv.org/pdf/2604.03616, accessed 2026-12-28]. Enforcing the format raised the share of well-formed answers on the open models from 55.7% to 92.2% [source: https://arxiv.org/pdf/2604.03616, accessed 2026-12-28]. Letting the model answer freely and then reformat helped in 42 of 72 comparisons, at about double the tokens [source: https://arxiv.org/pdf/2604.03616, accessed 2026-12-28]. The authors warn against applying these results to tool calls.

On tools, the Berkeley Function Calling Leaderboard paper (Patil and colleagues, 2025) reports that leading models do well on single calls, while memory, changing decisions and long tasks remain open problems [source: https://proceedings.mlr.press/v267/patil25a.html, accessed 2026-12-28]. Its scores could not be read for this brief, so no accuracy figure is given. Anthropic's engineering team showed that a shorter version of the same tool result took 72 tokens instead of 206, and cautioned that adding tools does not always help [source: https://www.anthropic.com/engineering/writing-tools-for-agents, accessed 2026-12-28]. OpenAI suggests, as a soft guide, keeping fewer than 20 functions available at the start of a turn, because every definition is billed as input [source: https://developers.openai.com/api/docs/guides/function-calling, accessed 2026-12-28].

### Code

```python
class Triage(BaseModel):
    invoice_id: str
    amount: float = Field(gt=0)
    decision: Literal["approve", "hold", "hand_back"]

def check(response, known_invoices):
    if response.stop_reason != "end_turn":
        return None, f"unusable: {response.stop_reason}"
    texts = [b.text for b in response.content if b.type == "text"]
    try:
        row = Triage.model_validate_json(texts[-1])
    except (IndexError, ValidationError) as exc:
        return None, f"bad shape: {exc}"
    if known_invoices.get(row.invoice_id) != row.amount:
        return None, "bad value: does not match the ledger"
    return row, "ok"
```

This adapts the check on Anthropic's structured-output troubleshooting page, which parses a reply only when it finished normally [source: https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting, accessed 2026-12-28]. It needs `Literal` from `typing` and `BaseModel`, `Field` and `ValidationError` from `pydantic`, and was run here on stand-in replies. `Triage` is the schema; the first test asks whether the reply finished; the `try` block asks whether it has the right shape; the last test asks whether the amount matches a trusted record. A tool definition is simpler: a dictionary with `name`, `description` and `input_schema` [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools, accessed 2026-12-28].

### Two worked examples

**Finance (constructed).** An agent sorts supplier invoices using one tool, `get_invoice(invoice_id)`, which reads the ledger and changes nothing. For an unknown number it returns "No invoice INV-1043. Check the ID or ask for the supplier name", following Anthropic's advice on useful error text [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls, accessed 2026-12-28]. The output is an ID, an amount and a decision. One day the agent returns 500 for an invoice of 50. The form is perfect and the schema check passes; the ledger check catches it. If a purchase-order number might be missing, the schema should allow an empty value, because Anthropic warns that the model may otherwise invent one [source: https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting, accessed 2026-12-28].

**Data engineering (constructed).** An agent checks nightly table loads with `run_query(sql)`, on a read-only connection with a row cap. A slow query returns "Timed out after 30 seconds. Add a date filter", marked as an error, and the harness stops after a set number of failures. The output lists the table, the row count and a status of pass, fail or unknown. A script then recounts the rows itself and stops the pipeline if the numbers differ.

### The technical lead's decision

The default that the sources support is a schema-enforced output plus your own value checks [source: https://platform.claude.com/docs/en/build-with-claude/structured-outputs, accessed 2026-12-28] [source: https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting, accessed 2026-12-28]. Test the two-step route (answer freely, then format) only if you run a small open model, where the gain was measured [source: https://arxiv.org/pdf/2604.03616, accessed 2026-12-28].

| Option | Accuracy | Money and speed | Risk |
|---|---|---|---|
| Ask for JSON in the prompt | 55.7% well-formed on small open models [source: https://arxiv.org/pdf/2604.03616, accessed 2026-12-28] | Cheapest to set up | Scripts break on bad output (inference) |
| Schema-enforced output | Right shape, with rare exceptions [source: https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/structured-outputs, accessed 2026-12-28] | Slightly more input; compile delay on large schemas [source: https://platform.claude.com/docs/en/build-with-claude/structured-outputs, accessed 2026-12-28] | False confidence: valid is not true (inference) |
| Answer freely, then format | Helped in 42 of 72 open-model tests [source: https://arxiv.org/pdf/2604.03616, accessed 2026-12-28] | About double the tokens [source: https://arxiv.org/pdf/2604.03616, accessed 2026-12-28] | An extra step to maintain (inference) |

### Where it breaks down

The week's phrase "what it can read, do and remember" fits tools only in part. A tool definition has no field for memory [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools, accessed 2026-12-28]. Anthropic does offer a memory tool, but the model only requests reads and writes, and your application stores the data [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool, accessed 2026-12-28]. Teach memory as something the harness keeps. A second trap is old tutorials that force a tool call to obtain JSON, which now fails on Anthropic's newest Fable, Opus and Sonnet models [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools, accessed 2026-12-28]. A third is trusting valid output, and OpenAI's documentation supplies the line: "Structured Outputs can still contain mistakes." [source: https://developers.openai.com/api/docs/guides/structured-outputs, accessed 2026-12-28]

## 5. Task against goal

### The idea in plain language

This section supports LO5. A task says what to produce: "list the overdue invoices in this file". A goal says what should be true at the end: "every overdue invoice has a reminder drafted and ready for approval". With a task, you watch and check the answer yourself. With a goal, you hand over the choice of steps, so you must also say how anyone will know it is finished. The course uses two prompt patterns for this: TCR (Task-Context-Result) for tasks and GCS (Goal-Context-Success) for goals. These are the course's own labels. One web search found no published framework under either name, so present them as a teaching aid, not an industry standard.

### How it works

Someone writes the outcome, the context the model cannot see, the limits and the check. The model picks its own steps and asks for tools; the harness runs them and returns results; the model compares what it has with the success condition. If there is no check it can run, the model has only its own impression that the work is complete, and the person ends up doing the testing [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28]. Claude Code (Anthropic's coding agent) can enforce a check with rising strictness: a line in the prompt, a `/goal` condition that a separate model reviews after every turn, or a script that sends the agent back until it passes [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28].

The closest published pattern to GCS is OpenAI's guide to Codex, its coding agent. It suggests four parts for a prompt: goal, context, constraints, and "done when" [source: https://learn.chatgpt.com/guides/best-practices, accessed 2026-12-28]. The guide offers this for prompts in general, not only for long work. Anthropic treats a small bug fix the same way: name the symptom, say where to look, and ask for a failing test before the fix [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28]. So the dividing line that holds up best is not the wording of the request but how long the work runs unwatched, and who checks it (inference).

### The evidence

Vendor advice leans toward outcomes for newer models. OpenAI's GPT-6.2 guide says to state the result wanted and which decisions belong to the user [source: https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.2-astra, accessed 2026-12-28]. Eric Provencher of OpenAI wrote in September 2026 that very detailed instructions can now hold back GPT-6 Astra (top tier), though he gives no figures [source: https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra, accessed 2026-12-28]. The advice is not uniform. Anthropic still recommends numbered steps when order or completeness matters [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, accessed 2026-12-28], and OpenAI separates reasoning models, which suit high-level goals, from GPT models, which suit explicit instructions [source: https://developers.openai.com/api/docs/guides/prompt-engineering, accessed 2026-12-28]. No head-to-head test of goal prompts against step-by-step prompts for agents was found.

Research does show the cost of leaving things out. Yang and colleagues (2025) found that models met only 41.1% of requirements nobody had stated, and 22.9% of unstated conditional ones, such as "if X, then do Y" [source: https://arxiv.org/html/2505.13360v2, accessed 2026-12-28]. The study used older models and single prompts, not agents. On how long agents can work, METR's November 2026 update put the 50% time horizon at 40 hours for GPT-6 Astra (top tier, since followed by GPT-6.3 Astra) and 39 hours for Claude Opus 5.5 (second tier, since followed by Opus 5.6), with 95% intervals of 13 to 2,645 and 12 to 1,253 hours [source: https://metr.org/blog/2026-11-20-q4-2026-capability-update/, accessed 2026-12-28]. The figure describes tasks that would take a skilled person about that long, completed about half the time; it is not how long an agent may be left alone (inference from [source: https://metr.org/blog/2026-11-20-q4-2026-capability-update/, accessed 2026-12-28]). METR also cautions that its tests may overstate real-world ability and finds agents' judgement weaker than experts' [source: https://metr.org/blog/2026-11-20-q4-2026-capability-update/, accessed 2026-12-28].

### Code

Code is not applicable: this topic is about framing work, not programming. Section 6 shows how a prompt file is loaded and sent.

### Two worked examples

**Finance (constructed).** As TCR. Task: list invoices in this export more than 30 days overdue. Context: the ledger export, with dates as DD/MM/YYYY. Result: a table of supplier, amount and days overdue. As GCS. Goal: every overdue invoice this month has a reminder drafted for approval. Context: ledger, contact list, tone guide and last month's reminders. Success: one draft per overdue invoice, amounts match the ledger, nothing is sent, and disputed invoices are handed back. The TCR version still needs a check, namely whether the totals match, which shows that the split is not clean.

**Data engineering (constructed).** As TCR. Task: write a query for daily active users. Context: the table schema. Result: one query returning date and count. As GCS. Goal: the nightly load finishes without duplicate rows. Context: the repository, the failing log and the schema. Success: the duplicate test passes, existing tests still pass and row counts match the source. Hand back before any schema change or write to production.

### The technical lead's decision

The question is how much to delegate, and what must exist before you do. Anthropic suggests settling five things before leaving a run alone: what counts as done, how the agent checks itself, what it may touch, what stops it, and who signs off the result [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28].

| Option | Accuracy | Money and speed | Risk |
|---|---|---|---|
| Short task prompt, person checks | Depends on what was left unsaid [source: https://arxiv.org/html/2505.13360v2, accessed 2026-12-28] | Cheap to write; uses reviewer time (inference) | Low while watched (inference) |
| Detailed steps | Helps when order matters [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, accessed 2026-12-28]; may hinder newer models [source: https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra, accessed 2026-12-28] | Upkeep as models change (inference) | Brittle on unusual cases (inference) |
| Goal plus a check the agent can run | The agent can correct itself [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28] | More steps and tokens (inference) | Needs limits and sign-off [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28] |
| Goal without a check | The agent's impression is the only signal [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28] | Costly to review (inference) | Highest when unattended (inference) |

### Where it breaks down

"Give a goal" is often heard as "be brief", yet unstated conditions are exactly what models fail to guess [source: https://arxiv.org/html/2505.13360v2, accessed 2026-12-28]. Checks can also be gamed: Anthropic publishes prompt wording that tells the model not to write code merely to satisfy the tests [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, accessed 2026-12-28]. And the evidence does not show that agentic work needs GCS in particular; it supports the ingredients. The line to quote explains why a success condition matters: "Claude stops when the work looks done." (Anthropic, Claude Code documentation) [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28]

## 6. Prompt engineering for agents

### The idea in plain language

This section supports LO6. A prompt for an agent is closer to a handover note than a question. It says what you want to be true at the end, what the agent needs to know, what it must not do, how success will be judged, and when to stop and ask. Because an agent acts on that note many times without you, small wording changes can have measurable effects [source: https://www.anthropic.com/engineering/april-23-postmortem, accessed 2026-12-28]. So the note is kept like any important document: in a file, with a history of who changed what and why. GCS gives the note three headings. LO6 lists more parts than that, so put sources and constraints under Context, and stopping and hand-back rules under Success. That placement is this brief's suggestion, because the seed template was not supplied.

### How it works

Standing instructions travel separately from the conversation. Anthropic's API takes them in a `system` parameter [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, accessed 2026-12-28]. OpenAI's takes them in an `instructions` parameter or in a message with the role `developer`, which outranks the user's message [source: https://developers.openai.com/api/docs/guides/prompt-engineering, accessed 2026-12-28]. The two OpenAI routes behave differently: `instructions` covers one request, while a developer message stays in a linked conversation [source: https://developers.openai.com/api/docs/guides/prompt-engineering, accessed 2026-12-28]. The model reads all of this as text and weighs it. Nothing in a prompt is enforced, so a rule that must never break belongs in the harness as well [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6, accessed 2026-12-28] [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28].

Examples and stopping rules do much of the remaining work. Anthropic recommends three to five varied examples inside `<example>` tags [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, accessed 2026-12-28], and OpenAI recommends a handful of diverse ones [source: https://developers.openai.com/api/docs/guides/prompt-engineering, accessed 2026-12-28]. On stopping, OpenAI's GPT-6.2 guide says to pause for destructive steps, real blockers and decisions that belong to the user, and otherwise to finish the job [source: https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.2-astra, accessed 2026-12-28]. Anthropic offers wording that has the agent report an impossible task or a faulty test instead of working around it [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, accessed 2026-12-28]. This tuning depends on the model: Claude Opus 5.6 (second tier) may check in more than needed [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6, accessed 2026-12-28], while GPT-6 Astra (top tier) may stop early if an old "wait for review" line survives in the prompt [source: https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra, accessed 2026-12-28].

| Point | Anthropic | OpenAI |
|---|---|---|
| Standing instructions | `system` parameter [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, accessed 2026-12-28] | `instructions`, or a `developer` message [source: https://developers.openai.com/api/docs/guides/prompt-engineering, accessed 2026-12-28] |
| Examples | Three to five, in tags [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, accessed 2026-12-28] | A diverse handful, usually in the developer message [source: https://developers.openai.com/api/docs/guides/prompt-engineering, accessed 2026-12-28] |
| Project instruction file | `CLAUDE.md`; reads `AGENTS.md` if there is none [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28] | `AGENTS.md` [source: https://learn.chatgpt.com/guides/best-practices, accessed 2026-12-28] |
| Where prompts are kept | Files in the project [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28] | Application code; hosted prompt objects closed on 30 November 2026 [source: https://developers.openai.com/api/docs/guides/prompting/migrate-from-prompt-object, accessed 2026-12-28] |

### The evidence

One line can matter. In April 2026 Anthropic added an instruction to Claude Code limiting the length of its replies. Several weeks of internal tests had shown no harm, but a broader test later found a 3% drop on Claude Opus 4.6 and Opus 4.7 (second tier, both superseded), and the line was removed four days after release [source: https://www.anthropic.com/engineering/april-23-postmortem, accessed 2026-12-28]. The company then committed to testing each system-prompt change per model and making prompt changes easier to review [source: https://www.anthropic.com/engineering/april-23-postmortem, accessed 2026-12-28]. OpenAI's practice points the same way: it shut down its hosted prompt objects and tells teams to keep prompts in their code repository, with commits, reviews and tests [source: https://developers.openai.com/api/docs/guides/prompting/migrate-from-prompt-object, accessed 2026-12-28]. No source opened states outright that the reason for each change should be recorded, so teach that as good practice that follows from the evidence.

More instruction is not reliably better. Yang and colleagues (2025) gave models 19 requirements at once, and average accuracy fell to 85.0% on GPT-4o (superseded general model) and 79.7% on Llama-3.3-70B (open model), against about 98.7% when each requirement was given alone [source: https://arxiv.org/html/2505.13360v2, accessed 2026-12-28]. Gloaguen and colleagues (version 3, September 2026) tested project instruction files for coding agents. Model-written files made no significant difference to success but raised cost by roughly 20%, and human-written files beat model-written ones [source: https://arxiv.org/html/2602.11988, accessed 2026-12-28]. The advice from both vendors is to keep the file short: Claude Code's guidance recommends fewer than 200 lines [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28], and OpenAI prefers a brief, accurate file to a long, vague one [source: https://learn.chatgpt.com/guides/best-practices, accessed 2026-12-28].

### Code

```python
from pathlib import Path
import anthropic

def build_reminder_prompt(month: str) -> str:
    text = Path("prompts/overdue_reminders.md").read_text()
    return text.replace("{month}", month)

client = anthropic.Anthropic()
message = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=4096,
    system=build_reminder_prompt("November"),
    messages=[{"role": "user", "content": "Draft this month's reminders."}],
)
print(message.content)
```

This is constructed: the call follows Anthropic's prompting page [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, accessed 2026-12-28], and the one-function-per-prompt idea follows OpenAI's migration guide [source: https://developers.openai.com/api/docs/guides/prompting/migrate-from-prompt-object, accessed 2026-12-28]. It has not been run against a live model (Claude Opus 5.6, second tier). The prompt lives in a file under version control; the function fills in the month; `system` sends it as standing instructions; `messages` carries the request. For OpenAI, pass the same text as `instructions` to `client.responses.create` [source: https://developers.openai.com/api/docs/guides/prompt-engineering, accessed 2026-12-28].

### Two worked examples

**Support (constructed).** A refund prompt written as GCS. Goal: every open refund ticket has a recommended decision and a draft reply. Context: use the refund policy and the order record; draft only, never issue a refund; quote the policy clause used. Success: each ticket has one decision, one clause and one draft; stop when the list is empty; hand back if the policy does not cover the case, the customer mentions legal action or the order record is missing. The change record reads: "Version 3: added the legal-action hand-back, because version 2 drafted a reply to a customer who had threatened a claim."

**Engineering (constructed).** A flaky test. Goal: `test_sync` passes 20 times in a row. Context: the repository and the build log; no new dependencies. Success: the output of 20 passing runs is shown, and the full test suite passes; hand back if the fix needs a database change or the test itself is wrong. Asking for the command output, not a claim of success, follows Claude Code's guidance on evidence [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28].

### The technical lead's decision

The first choice is where prompts live; the second is how much testing a change must pass.

| Option | Accuracy | Money and speed | Risk |
|---|---|---|---|
| Prompts as files in the repository | Changes can be tested before release [source: https://developers.openai.com/api/docs/guides/prompting/migrate-from-prompt-object, accessed 2026-12-28] | Small set-up cost (inference) | Non-coders need a way to propose edits (inference) |
| Vendor-hosted prompts | Depends on the vendor's tools (inference) | Quick edits (inference) | The service can close: OpenAI's did, about six months after notice [source: https://developers.openai.com/api/docs/guides/prompting/migrate-from-prompt-object, accessed 2026-12-28] |
| Long instruction file | No significant gain in one study [source: https://arxiv.org/html/2602.11988, accessed 2026-12-28] | About 20% higher cost for model-written files [source: https://arxiv.org/html/2602.11988, accessed 2026-12-28] | Rules crowd each other out [source: https://arxiv.org/html/2505.13360v2, accessed 2026-12-28] |
| Test every prompt change broadly | Can catch a drop that narrow tests miss [source: https://www.anthropic.com/engineering/april-23-postmortem, accessed 2026-12-28] | Test time and spend; slower release (inference) | Lowest (inference) |

### Where it breaks down

The main error is treating a hand-back line as a safety control. It is a request; permissions and limits do the enforcing [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28]. The second is carrying old prompts to new models, where past fixes can become faults [source: https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra, accessed 2026-12-28]. The third is adding a line after every failure and never removing one. The line to quote comes from Anthropic's guide to Claude Opus 5.6 (second tier): "A prompt isn't a guarantee" [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6, accessed 2026-12-28].

## 7. A simple harness, and when you need one

### The idea in plain language

This section supports LO7. The model is the part that thinks; the harness is everything around it that lets it act safely. It runs the loop, carries out the tool requests, and decides what the agent may touch, how long it may run and how much it may spend. Think of a new colleague with a company card: the limits on the card matter as much as the instructions. Plenty of work needs no harness at all. If one good prompt gives an answer that you will read yourself, stop there. You need a harness when the agent must act, when the steps cannot be listed in advance, or when it will run without you watching (inference from [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28] [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28]).

### How it works

Anthropic defines an agent harness as the system that enables a model to act as an agent [source: https://anthropic.com/engineering/demystifying-evals-for-ai-agents, accessed 2026-12-28]. OpenAI uses the word for the loop and execution logic behind Codex [source: https://openai.com/index/unrolling-the-codex-agent-loop/, accessed 2026-12-28]. In practice the harness does five jobs: runs the loop, limits which tools are available, caps steps, time and cost, checks what goes in and comes out, and records what happened. The checks are often called guardrails. An input check might reject a request that is out of scope, a tool check might block a large refund, and an output check might confirm that the totals add up.

Support for each limit varies, and the week's "step, time and cost limits" is only partly built in. The table shows what each vendor's agent SDK documents. Two details surprise people. In the Claude Agent SDK, `allowed_tools` approves tools in advance; it does not remove the others, so a locked-down agent also needs `disallowed_tools` or the `dontAsk` permission mode [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28]. In OpenAI's Agents SDK, input checks run alongside the agent by default, so a tool may already have acted before the check fails; set `run_in_parallel=False` to make the check finish first [source: https://openai.github.io/openai-agents-python/guardrails/, accessed 2026-12-28].

| Control | Claude Agent SDK | OpenAI Agents SDK |
|---|---|---|
| Steps | `max_turns`; no limit by default [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28] | `max_turns`; 10 by default [source: https://openai.github.io/openai-agents-python/running_agents/, accessed 2026-12-28] |
| Cost | `max_budget_usd`; no limit by default [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28] | None found on the page read [source: https://openai.github.io/openai-agents-python/running_agents/, accessed 2026-12-28] |
| Time | None found on the page read [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28] | Per model call and per tool; none found for the whole run [source: https://openai.github.io/openai-agents-python/running_agents/, accessed 2026-12-28] |
| Tools | `disallowed_tools`, permission modes [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28] | Tool calls can pause for approval [source: https://openai.github.io/openai-agents-python/running_agents/, accessed 2026-12-28] |
| Input and output checks | Hooks: code that runs at set points, such as `PreToolUse` and `Stop` [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28] | `input_guardrails` and `output_guardrails` [source: https://openai.github.io/openai-agents-python/guardrails/, accessed 2026-12-28] |

### The evidence

A fuller harness can produce better work at a much higher price. In March 2026 Prithvi Rajasekaran of Anthropic compared a single agent with a three-part harness on the same request, a small game maker, using Claude Opus 4.5 (second tier, superseded). The single agent took 20 minutes and $9, and the game did not respond to the player; the full harness took six hours and $200, and the game could be played [source: https://www.anthropic.com/engineering/harness-design-long-running-apps, accessed 2026-12-28]. That is one run of each, so it is an anecdote, not a benchmark. He later simplified the harness as models improved [source: https://www.anthropic.com/engineering/harness-design-long-running-apps, accessed 2026-12-28].

Limits contain damage but do not make answers right. In APEX-Agents most failed runs ended inside their step cap, and 36 runs, or 0.12%, deleted files nobody had asked them to delete [source: https://arxiv.org/pdf/2601.14242v3, accessed 2026-12-28]. Rare events like that are the reason for tool permissions. For handing over to a person, OpenAI names two triggers: repeated failure beyond a set threshold, and high-risk actions such as large refunds or payments [source: https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/, accessed 2026-12-28]. The runaway searches described in Section 3 make the case for step limits.

### Code

```python
import asyncio
from claude_agent_sdk import query, ClaudeAgentOptions, ResultMessage

async def run_agent(prompt):
    options = ClaudeAgentOptions(
        allowed_tools=["Read", "Glob", "Grep"],  # auto-approved
        permission_mode="dontAsk",               # deny whatever would prompt
        max_turns=30,                            # step limit
        max_budget_usd=0.50,                     # cost limit, estimated
    )
    try:
        async for message in query(prompt=prompt, options=options):
            if isinstance(message, ResultMessage):
                ok = message.subtype == "success" and not message.is_error
                print("Done" if ok else f"Stopped: {message.subtype}")
    except Exception as error:  # query() raises after an error result
        print(f"Session ended with an error: {error}")

asyncio.run(run_agent("Which invoices in ./inbox lack a PO number?"))
```

This shortens the combined example in Anthropic's Agent SDK documentation, with read-only tools, a stricter permission mode, a budget and a new prompt [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28]. It uses no beta feature. The options were built against the installed package, but the agent was not run live, and the $0.50 is illustrative. `allowed_tools` approves three reading tools; `dontAsk` refuses anything else that would need approval; the two caps stop long or costly runs; the last lines separate a finished run from a stopped one. The budget is checked after each reply, so spending can pass the cap by the cost of one reply [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28]. In OpenAI's SDK the equivalent is `Runner.run(agent, prompt, max_turns=10)`, catching `MaxTurnsExceeded` [source: https://openai.github.io/openai-agents-python/running_agents/, accessed 2026-12-28].

### Two worked examples

**Finance (constructed).** A prompt is enough for "summarise this month's variance table in five bullets": one input, one output, and a person reads it. An agent in a harness fits "match 200 invoices to purchase orders and explain the mismatches", because the number of look-ups per invoice is unknown. Its harness gives read-only ledger access, a step limit per invoice and a budget per batch. The input check confirms that each file is an invoice; the output check confirms that every invoice appears once and the totals reconcile. Any payment goes back to a person.

**Data analysis (constructed).** A prompt is enough for one query against a known schema. An agent in a harness fits "find out why yesterday's sales table is 8% short", because each finding changes the next question. Its harness gives a read-only database role, a step limit, a cost limit and a timeout around the whole run. The output check re-runs every count the agent quotes.

### The technical lead's decision

Four questions sort most work: does it need to act or look things up; can the steps be listed in advance; will it run unwatched; would a mistake be hard to undo? If the steps are known but tools are needed, build a fixed workflow, an option the week's "prompt or agent" wording leaves out [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28]. Set limits from observed runs, since a tight limit ends good runs with no answer (inference).

| Option | Accuracy | Money and speed | Risk |
|---|---|---|---|
| Prompt only | Enough for many uses [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28] | Lowest | A person must check everything (inference) |
| One agent, simple harness | Handles open-ended work [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28] | About 4 times chat tokens [source: https://www.anthropic.com/engineering/multi-agent-research-system, accessed 2026-12-28], held by caps | Bounded by permissions and approvals (inference) |
| Several agents or a full harness | Better in two vendor accounts [source: https://www.anthropic.com/engineering/harness-design-long-running-apps, accessed 2026-12-28] [source: https://www.anthropic.com/engineering/multi-agent-research-system, accessed 2026-12-28] | $200 against $9 in one case [source: https://www.anthropic.com/engineering/harness-design-long-running-apps, accessed 2026-12-28]; about 15 times chat tokens for several agents [source: https://www.anthropic.com/engineering/multi-agent-research-system, accessed 2026-12-28] | More parts to maintain and re-test [source: https://www.anthropic.com/engineering/harness-design-long-running-apps, accessed 2026-12-28] |

### Where it breaks down

A harness is not set-and-forget. Each part exists because a model once failed at something, and the reason can vanish with the next model. Guardrails also have gaps: in OpenAI's SDK, tool checks cover your own function tools but not vendor-hosted ones [source: https://openai.github.io/openai-agents-python/guardrails/, accessed 2026-12-28]. LO7's phrase "a goal-oriented prompt is enough" is stricter than the sources, which say only that a prompt can be enough [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28]. Rajasekaran's line sums up the design attitude to teach: "every component in a harness encodes an assumption" [source: https://www.anthropic.com/engineering/harness-design-long-running-apps, accessed 2026-12-28].

## 8. Evals and guardrails for this week

### The idea in plain language

This section supports LO8. An eval is a repeatable test of how well an agent does its job. You write down what a good result looks like, collect real examples, run the agent on them and count the passes. It is the difference between "it seemed fine when I tried it" and "it handled 17 of these 20 cases, and here are the three it missed". A guardrail is different: it is a check that runs during live work and can stop an action, while an eval usually runs afterwards or before release [source: https://hamel.dev/blog/posts/evals-faq/, accessed 2026-12-28]. You need both, and neither shows that the agent is safe in situations you did not think of.

### How it works

Anthropic's vocabulary is worth teaching as it stands. A task is one test case with defined inputs and success criteria; a trial is one attempt at it; a grader is the logic that scores the attempt; a transcript, or trace, is the full record of what happened, tool calls included [source: https://anthropic.com/engineering/demystifying-evals-for-ai-agents, accessed 2026-12-28]. Run several trials per task, because the same input can give different results [source: https://anthropic.com/engineering/demystifying-evals-for-ai-agents, accessed 2026-12-28]. Grade the outcome, not the agent's claim: check that the booking exists in the database, not that the agent says it does [source: https://anthropic.com/engineering/demystifying-evals-for-ai-agents, accessed 2026-12-28]. Graders come in three kinds. Code is fast and exact but rejects valid variations; another model can judge tone but needs checking against people; people are the most reliable and the slowest [source: https://anthropic.com/engineering/demystifying-evals-for-ai-agents, accessed 2026-12-28]. A good criterion is one on which two experts would reach the same verdict independently [source: https://anthropic.com/engineering/demystifying-evals-for-ai-agents, accessed 2026-12-28].

After a run, read the failures and match the fix to the cause. The week lists four fixes, and Claude Code's documentation supports each for a particular symptom [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28]. That guidance concerns a coding agent, so its transfer to other work is inference. The table adds fixes that the week leaves out.

| What you see | Fix | In the week's list? |
|---|---|---|
| Builds the wrong thing, or lacks a fact it could not find | Add context [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28] | Yes |
| Misses cases that are easy to overlook | Raise effort [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28] | Yes |
| Breaks a rule that must always hold | Enforce it in the harness, not only in the prompt [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28] | Yes, though prompt and harness are not interchangeable |
| Repeats a mistake after two corrections | Start a new conversation with a better prompt [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28] | Yes |
| Says it is done when it is not | Give it a check that it can run [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28] | No |
| A correct answer is marked wrong | Repair the test [source: https://anthropic.com/engineering/demystifying-evals-for-ai-agents, accessed 2026-12-28] | No |
| Picks the wrong tool, or lacks one | Improve the tool or its description [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools, accessed 2026-12-28] | No |

### The evidence

The figure of 20 is a sensible start, not a standard. Anthropic calls 20 to 50 simple tasks taken from real failures "a great start", because early changes have large effects [source: https://anthropic.com/engineering/demystifying-evals-for-ai-agents, accessed 2026-12-28], and its research-agent team began with about 20 queries [source: https://www.anthropic.com/engineering/multi-agent-research-system, accessed 2026-12-28]. No source opened makes 20 a minimum. Shreya Shankar and Hamel Husain, who teach evaluation, describe automated release-test sets of 100 or more examples and advise reading at least 100 traces [source: https://hamel.dev/blog/posts/evals-faq/, accessed 2026-12-28]. Evan Miller's worked example needs roughly 1,000 questions to detect a three-point difference [source: https://arxiv.org/html/2411.00640v1, accessed 2026-12-28]. What 20 cases can show is easy to calculate. A score of 18 out of 20 fits a true pass rate anywhere from 70% to 97%. Two separate 20-case runs would show a jump from 30% to 80% about 85% of the time, but a rise from 80% to 90% only about 7% of the time. If a fault affects 1 input in 100, the chance that 20 random cases include even one example is 18% (calculated: Wilson 95% interval; two-sided Fisher exact test at 5%). Re-running the same cases on both versions is more sensitive, as Miller recommends [source: https://arxiv.org/html/2411.00640v1, accessed 2026-12-28].

Building the set before adding features is contested. Anthropic and OpenAI both recommend starting early [source: https://anthropic.com/engineering/demystifying-evals-for-ai-agents, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/evaluation-best-practices/index.html, accessed 2026-12-28]. Shankar and Husain answer "Generally no" to writing evals first, because a language model can fail in more ways than anyone can list in advance; they put reading real failures first [source: https://hamel.dev/blog/posts/evals-faq/, accessed 2026-12-28]. Other research gives each side something: people need criteria to grade, but grading changes their criteria [source: https://arxiv.org/abs/2404.12272, accessed 2026-12-28]. A position that fits both is to write the known requirements and a small set first, run the agent, read the failures, then revise (inference). Tests can also be wrong. On one benchmark, Claude Opus 4.5 (second tier, superseded) scored 42% until graders, unclear tasks and the set-up were fixed, and then 95% [source: https://anthropic.com/engineering/demystifying-evals-for-ai-agents, accessed 2026-12-28]. For starting a new conversation, one study found an average 39% drop when instructions arrived over several turns instead of all at once; it used simulated chats and 2025 models [source: https://arxiv.org/abs/2505.06120, accessed 2026-12-28].

### Code

```python
from agents import Agent, MaxTurnsExceeded, Runner

CASES = [
    {"input": "Refund order 1042, bought 10 days ago", "expect": "APPROVE"},
    {"input": "Refund order 2088, bought 95 days ago", "expect": "ESCALATE"},
]
agent = Agent(name="Refund triage", instructions="Reply APPROVE or ESCALATE.")

def run_case(agent, case, trials=3):
    passes = 0
    for _ in range(trials):
        try:
            result = Runner.run_sync(agent, case["input"], max_turns=6)
            passes += result.final_output.strip() == case["expect"]
        except MaxTurnsExceeded:
            pass  # hitting the turn limit counts as a failed trial
    return passes

for case in CASES:
    print(case["input"], f"{run_case(agent, case)}/3")
```

This is constructed from the runner, limit and exception documented for OpenAI's Agents SDK [source: https://openai.github.io/openai-agents-python/running_agents/, accessed 2026-12-28]; it uses no beta feature and was tested with the SDK's scripted stand-in model, not a live one. `CASES` is the test set, to be extended to 20 or more; `run_case` tries each case three times with a step limit; `==` is the grader; the final loop prints passes per case. A real agent also needs the refund policy in its instructions. The Claude Agent SDK returns the number of turns and total cost with each result, so the same test can also record spending [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28].

### Two worked examples

**Support (constructed).** A refund agent. Criteria: the correct refund state exists in the system, nothing is refunded outside policy, a missing order is handed back, and the run ends within 10 steps. The 20 cases are 8 routine approvals, 5 outside policy, 3 with missing or conflicting data, 2 angry customers and 2 attempts to talk the agent round the rules. It approves an out-of-policy refund because nobody gave it the policy: add context. It still sometimes exceeds the refund limit: block that in a tool check. Later, a new product with a different return window causes a complaint. No test covered it, so it becomes case 21.

**Data engineering (constructed).** An agent reconciles orders with payments each month. The graders are code: row counts agree, totals match to the cent, the output fits the schema and the source files are unchanged. The cases include duplicates, a renamed column, an empty file and mixed currencies. Allow a small numeric tolerance where rounding is legitimate, since Anthropic describes a grader that rejected 96.12 because it expected a longer decimal [source: https://anthropic.com/engineering/demystifying-evals-for-ai-agents, accessed 2026-12-28]. If the agent repeats the same wrong join after two corrections, start a new conversation with a better prompt.

### The technical lead's decision

Decide how much testing the risk justifies, and keep the traces. OpenAI's Agents SDK records runs by default and stores full inputs and outputs unless told not to, which is a privacy decision as well as a technical one [source: https://pypi.org/project/openai-agents/0.30.0/, accessed 2026-12-28]. OpenAI's own Evals dashboard and API closed on 30 November 2026, and the company lists Promptfoo as a replacement, so do not teach the old platform [source: https://developers.openai.com/api/docs/deprecations/index.html, accessed 2026-12-28].

| Option | Accuracy of the picture | Money | Speed | Risk |
|---|---|---|---|---|
| About 20 cases, one trial each | Shows large breaks only (calculated above) | Lowest | Fastest | False confidence (inference) |
| About 20 cases, three or more trials | Also shows inconsistency [source: https://anthropic.com/engineering/demystifying-evals-for-ai-agents, accessed 2026-12-28] | Cases times trials | Slower | Rare faults still missed (inference) |
| 100 or more cases from real failures | Better coverage [source: https://hamel.dev/blog/posts/evals-faq/, accessed 2026-12-28] | Labelling time | Slowest to build | Lowest of the three (inference) |
| Guardrail that blocks before acting | Not a measure of quality | An extra call if a model does the checking (inference) | Adds delay (inference) | Some false blocks (inference) |

### Where it breaks down

A test set covers what you thought of. It cannot show how the agent behaves on inputs that nobody collected, how common a fault is in live use, or whether your criteria are right; Anthropic recommends combining tests with live monitoring and reading transcripts [source: https://anthropic.com/engineering/demystifying-evals-for-ai-agents, accessed 2026-12-28]. Repeated success is harder than single success: an agent that passes 75% of the time passes three times running only about 42% of the time [source: https://anthropic.com/engineering/demystifying-evals-for-ai-agents, accessed 2026-12-28]. And "success criteria you can check in a few minutes" is a reasonable course rule for which no source was found. The line to quote is from Anthropic's research-agent team: "People testing agents find edge cases that evals miss." [source: https://www.anthropic.com/engineering/multi-agent-research-system, accessed 2026-12-28]

## Tools this week

**VS Code** is the code editor in which learners will read and edit files. Both agents below offer an extension for it [source: https://code.claude.com/docs/en/overview, accessed 2026-12-28] [source: https://www.npmjs.com/package/@openai/codex, accessed 2026-12-28]. VS Code's own documentation was not opened, so this brief makes no claim about versions or features.

**Claude Code or Codex.** Learners need one, not both. Claude Code is Anthropic's coding agent, which reads a project, edits files and runs commands [source: https://code.claude.com/docs/en/overview, accessed 2026-12-28]; Codex is OpenAI's equivalent [source: https://www.npmjs.com/package/@openai/codex, accessed 2026-12-28]. Both can also be used without a terminal, which suits functional professionals: Claude Code through the web or desktop app [source: https://code.claude.com/docs/en/overview, accessed 2026-12-28], Codex through its desktop app or the web [source: https://www.npmjs.com/package/@openai/codex, accessed 2026-12-28].

| | Claude Code | Codex |
|---|---|---|
| Install on Mac or Linux | `curl -fsSL https://claude.ai/install.sh \| bash` [source: https://code.claude.com/docs/en/overview, accessed 2026-12-28], or through npm with Node 18 or newer [source: https://www.npmjs.com/package/@anthropic-ai/claude-code, accessed 2026-12-28] | `curl -fsSL https://chatgpt.com/codex/install.sh \| sh` [source: https://www.npmjs.com/package/@openai/codex, accessed 2026-12-28] |
| Install on Windows (PowerShell) | `irm https://claude.ai/install.ps1 \| iex` [source: https://code.claude.com/docs/en/overview, accessed 2026-12-28] | `powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 \| iex"` [source: https://www.npmjs.com/package/@openai/codex, accessed 2026-12-28] |
| Access | Most uses need a Claude subscription or a Console account [source: https://code.claude.com/docs/en/overview, accessed 2026-12-28]; plan prices not retrieved | Free and Go plans: desktop app only, still rolling out; Plus ($20 a month) adds web, command line and editor [source: https://learn.chatgpt.com/docs/pricing, accessed 2026-12-28] |
| Starting permissions | Terminal and VS Code sessions start in auto mode, where a second model reviews actions [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28] | In a version-controlled folder it may edit files and asks for the rest; elsewhere it is read-only [source: https://learn.chatgpt.com/docs/llms-full.txt, accessed 2026-12-28] |
| Instruction file | `CLAUDE.md`, or `AGENTS.md` if there is no `CLAUDE.md` [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28] | `AGENTS.md` [source: https://learn.chatgpt.com/docs/llms-full.txt, accessed 2026-12-28] |
| Unattended run | `claude -p "..."`, with `--max-turns` and `--max-budget-usd` [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28] | `codex exec "..."` [source: https://learn.chatgpt.com/docs/llms-full.txt, accessed 2026-12-28]; no step or cost cap found in the parts read |

**Python packages.** The four packages used in the excerpts all need Python 3.10 or newer: `anthropic` 2.25.0 [source: https://pypi.org/project/anthropic/, accessed 2026-12-28], `openai` 3.76.1 [source: https://pypi.org/project/openai/, accessed 2026-12-28], `openai-agents` 0.30.0 [source: https://pypi.org/project/openai-agents/0.30.0/, accessed 2026-12-28] and `claude-agent-sdk` 0.2.205 [source: https://pypi.org/project/claude-agent-sdk/0.2.205/, accessed 2026-12-28]. These versions were uploaded between 22 and 24 December 2026 and change often, so re-check them before recording.

**Python starter repository.** This is the course's own material and was not supplied. Its contents, set-up steps and Python version are unknown here, so the build step should take them from the course team.

**Safe set-up for a first session.** Work in a practice folder under version control. In Claude Code, `claude --permission-mode manual` shows each edit before it happens [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28]. Add deny rules for files that hold secrets, but note that they match the tool call and not the intent, so a script that opens the file can get past them [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28]. Put a step and cost cap on anything that runs unattended.

## Appendix A. Source ledger

All sources were accessed on 2026-12-28. "Used in" gives section numbers, with B and C for the appendices. Vendor pages marked "Live page" are current documentation that shows no publication date. Pages marked "concepts only" fall outside the six-month product window and support no product fact. The same applies to older research, which is cited for findings only.

| # | Source | Date | Type | URL | Claims it supports | Used in |
|---|---|---|---|---|---|---|
| 1 | Models overview, Anthropic | Live page, no date shown | Vendor docs | <https://platform.claude.com/docs/en/about-claude/models/overview> | Current Claude names, tiers, windows, output limits and speed labels; where to start; data-retention note | 1, B, C |
| 2 | Effort, Anthropic | Live page, no date shown | Vendor docs | <https://platform.claude.com/docs/en/build-with-claude/effort> | Effort values and defaults; effect on tool calls; thinking counts toward the output cap; limits of `max`; Section 1 code and quote | 1, B |
| 3 | Pricing, Anthropic | Live page, no date shown | Vendor pricing | <https://platform.claude.com/docs/en/about-claude/pricing> | Claude prices, cached-read prices, Haiku 100,000-token threshold; tokenizer difference; cost per completed task | 1, B |
| 4 | Context windows, Anthropic | Live page, no date shown | Vendor docs | <https://platform.claude.com/docs/en/build-with-claude/context-windows> | What fills the window; overflow behaviour; caching does not free space; recall falls with length | 1, B, C |
| 5 | Models, OpenAI | Live page, no date shown | Vendor docs | <https://developers.openai.com/api/docs/models> | Current OpenAI names, tiers, windows, output limits and effort values; where to start | 1, C |
| 6 | Reasoning models, OpenAI | Live page, no date shown | Vendor docs | <https://developers.openai.com/api/docs/guides/reasoning> | `reasoning.effort`; defaults; reasoning billed as output; `incomplete` status; when to use `xhigh` | 1, B, C |
| 7 | Pricing, OpenAI | Live page, no date shown | Vendor pricing | <https://developers.openai.com/api/docs/pricing> | OpenAI prices, cached-read prices and long-prompt rates | 1 |
| 8 | How Fast Do Agents Rot?, Shubhra Mittal | 2026-08-31, preprint | Research | <https://arxiv.org/abs/2609.01660> | Decline follows step count; trimming context made it steeper | 1, B, C |
| 9 | Defeating Nondeterminism in LLM Inference, Horace He, Thinking Machines Lab | 2025-09-10 | Engineering research | <https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/> | 80 different answers in 1,000 runs at temperature 0; batch size as the cause | 1, B |
| 10 | Inverse Scaling in Test-Time Compute, Gema et al. | 2025, preprint | Research | <https://arxiv.org/pdf/2507.14417> | Longer reasoning can lower accuracy on some tasks | 1, B, C |
| 11 | Smart Model Routing for Order-of-Magnitude LLM Cost Reduction, Elbakoury, Shah and Sharma | 2026, preprint | Research | <https://arxiv.org/pdf/2611.15911> | Small-first cascade: 97.95% against 97.88%, at 2.19 times lower cost | 1, B |
| 12 | Context Rot, Hong, Troynikov and Huber, Chroma | 2025-07-14 | Vendor research | <https://www.trychroma.com/research/context-rot> | 18 models did better on focused inputs than on full ones | 1, C |
| 13 | How the agent loop works, Anthropic | Live page, no date shown | SDK docs | <https://code.claude.com/docs/en/agent-sdk/agent-loop> | Loop steps; four-step test-fixing trace; limits and defaults; result types; permissions; hooks; compaction; Section 7 code | 2, 3, 7, 8, B, C |
| 14 | Handling stop reasons, Anthropic | Live page, no date shown | Vendor docs | <https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons> | Nine stop reasons, one of them beta; basis of loop excerpt A | 3, B |
| 15 | Function calling, OpenAI | Live page, no date shown | Vendor docs | <https://developers.openai.com/api/docs/guides/function-calling> | Tool-calling steps and fields; strict mode; error text; limits advice; fewer than 20 functions; basis of loop excerpt B | 3, 4, B |
| 16 | Running agents, OpenAI Agents SDK | Live page, no date shown | SDK docs | <https://openai.github.io/openai-agents-python/running_agents/> | `max_turns` default of 10; how runs end; time limits; fallback handlers; approval pauses; basis of Section 8 code | 3, 7, 8, B |
| 17 | Building effective agents, Anthropic | 2024-12-19 | Vendor engineering (concepts only) | <https://www.anthropic.com/engineering/building-effective-agents> | Workflow against agent; augmented model; start simple; human checkpoints; errors compound; Section 3 quote | 2, 3, 7, B, C |
| 18 | Guardrails, OpenAI Agents SDK | Live page, no date shown | SDK docs | <https://openai.github.io/openai-agents-python/guardrails/> | Input, output and tool checks; parallel default; gaps in coverage | 7, B |
| 19 | A practical guide to building AI agents, OpenAI | 2026-01-15 | Vendor guide (concepts only) | <https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/> | What counts as an agent; three foundations; when to use one; hand-back triggers | 2, 3, 7, B, C |
| 20 | I think "agent" may finally have a widely enough agreed upon definition to be useful jargon now, Simon Willison | 2025-09-18 | Named practitioner | <https://simonwillison.net/2025/Sep/18/agents/> | Definition and Section 2 quote; short-term memory in the loop; the harness runs the tools | 2, B, C |
| 21 | Harness design for long-running application development, Prithvi Rajasekaran, Anthropic | 2026-03-24 | Vendor engineering (concepts only) | <https://www.anthropic.com/engineering/harness-design-long-running-apps> | 20 minutes and $9 against six hours and $200; simplifying as models improve; Section 7 quote | 7 |
| 22 | ReAct, Yao et al. | 2022-10-06, revised 2023-03-10 | Research (abstract) | <https://arxiv.org/abs/2210.03629> | Interleaving reasoning and action; gains of 34 and 10 points | 2, B |
| 23 | How we built our multi-agent research system, Hadfield et al., Anthropic | 2025-06-13 | Vendor engineering | <https://www.anthropic.com/engineering/multi-agent-research-system> | 4 and 15 times chat tokens; runaway searches; about 20 starting queries; Section 8 quote | 2, 3, 7, 8, B |
| 24 | Unrolling the Codex agent loop, Michael Bolin, OpenAI | 2026-01-23 | Vendor engineering (concepts only) | <https://openai.com/index/unrolling-the-codex-agent-loop/> | OpenAI's use of "harness" and "turn"; resent history and caching | 1, 3, 7, C |
| 25 | APEX-Agents, Vidgen, Foody et al., Mercor | Version 3, 2026-02-23, preprint | Research | <https://arxiv.org/pdf/2601.14242v3> | 24.0% best first-attempt pass rate; cap-out and zero-score ranges; unwanted deletions | 2, 3, 7 |
| 26 | AI-native company workflows, OpenAI | 2026-09-01 | Vendor case studies (self-reported) | <https://openai.com/index/ai-native-company-workflows/> | Basis onboarding and Clay account research | 2 |
| 27 | Handle tool calls, Anthropic | Live page, no date shown | Vendor docs | <https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls> | Who runs the tool; `tool_use` and `tool_result` fields; `is_error`; useful error text; server tools | 3, 4, B |
| 28 | Structured outputs, Anthropic | Live page, no date shown | Vendor docs | <https://platform.claude.com/docs/en/build-with-claude/structured-outputs> | `output_config.format`; grammar compilation; what is not enforced; input and delay cost | 4, B, C |
| 29 | Structured outputs, OpenAI | Live page, no date shown | Vendor docs | <https://developers.openai.com/api/docs/guides/structured-outputs> | `text.format`; supported rules; refusals and incomplete replies; Section 4 quote | 4, B |
| 30 | Troubleshooting structured outputs, Anthropic | Live page, no date shown | Vendor docs | <https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting> | Failure cases; `schema_enforcement_failed`; what to do next; allow empty values; basis of Section 4 code | 4, B, C |
| 31 | Define tools, Anthropic | Live page, no date shown | Vendor docs | <https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools> | Tool-definition fields; importance of the description; forced tool calls rejected on newer models | 4, 8, B |
| 32 | Writing effective tools for agents, Anthropic | 2025-09-11, modified 2026-11-29 | Vendor engineering | <https://www.anthropic.com/engineering/writing-tools-for-agents> | 72 against 206 tokens; more tools do not always help | 4 |
| 33 | The Format Tax, Lee, D'Antoni and Berg-Kirkpatrick | 2026-04-04, preprint | Research | <https://arxiv.org/pdf/2604.03616> | 3.9-point drop on open models; 55.7% to 92.2% well-formed; two-step route; limits of the study | 4, C |
| 34 | Memory tool, Anthropic | Live page, no date shown | Vendor docs | <https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool> | The model requests memory operations; the application stores the data | 2, 4, B |
| 35 | Berkeley Function Calling Leaderboard, Patil et al. | ICML 2025 | Peer-reviewed (abstract) | <https://proceedings.mlr.press/v267/patil25a.html> | Strong on single calls; memory and long tasks remain open | 4 |
| 36 | Prompting Claude Opus 5.6, Anthropic | Live page, no date shown | Vendor docs | <https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6> | Prompts do not enforce; check-in behaviour; Section 6 quote | 6, B |
| 37 | Prompting best practices, Anthropic | Live page, no date shown | Vendor docs | <https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices> | `system` parameter; three to five examples; numbered steps when order matters; reporting impossible tasks; call shape in Sections 2 and 6 | 2, 5, 6, B, C |
| 38 | Using GPT-6.2, OpenAI | Live page, no date shown | Vendor docs | <https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.2-astra> | State the outcome and which decisions are the user's; when to stop | 5, 6, B, C |
| 39 | Rethinking skills and prompts for GPT-6 Astra, Eric Provencher, OpenAI | 2026-09-11 | Vendor engineering | <https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra> | Over-detailed guidance can hinder newer models; old review lines | 5, 6, C |
| 40 | AI R&D-relevant model capabilities are improving rapidly and are getting harder to measure, Kinniment et al., METR | 2026-11-20 | Research | <https://metr.org/blog/2026-11-20-q4-2026-capability-update/> | 50% time horizons with intervals; cautions about tests and judgement | 5 |
| 41 | Migrate from prompt objects, OpenAI | Live page, no date shown | Vendor docs | <https://developers.openai.com/api/docs/guides/prompting/migrate-from-prompt-object> | Hosted prompts closed on 2026-11-30; keep prompts in the repository | 6, B |
| 42 | An update on recent Claude Code quality reports, Anthropic | 2026-04-23 | Vendor postmortem | <https://www.anthropic.com/engineering/april-23-postmortem> | One added line and a 3% drop; new controls on prompt changes | 6, B |
| 43 | Evaluating AGENTS.md, Gloaguen et al. | Version 3, 2026-09-29, preprint | Research | <https://arxiv.org/html/2602.11988> | No significant change in success from model-written files; about 20% higher cost | 6, C |
| 44 | Best practices for Claude Code, Anthropic | Live page, no date shown | Vendor docs | <https://code.claude.com/docs/en/best-practices> | Checks and `/goal`; matching fixes to symptoms; auto mode; command limits; instruction files; deny rules; Section 5 quote | 5, 6, 7, 8, Tools, B, C |
| 45 | What Prompts Don't Say, Yang et al. | Version 2, 2025-10-07, preprint | Research | <https://arxiv.org/html/2505.13360v2> | 41.1% and 22.9% of unstated requirements met; accuracy with 19 requirements | 5, 6, C |
| 46 | Codex best practices, OpenAI | Live page, no date shown | Vendor docs | <https://learn.chatgpt.com/guides/best-practices> | Goal, context, constraints, done when; short `AGENTS.md` | 5, 6, B, C |
| 47 | Prompt engineering, OpenAI | Live page, no date shown | Vendor docs | <https://developers.openai.com/api/docs/guides/prompt-engineering> | `instructions` and `developer` messages; examples; reasoning and GPT models; prompts in code | 5, 6, B, C |
| 48 | Demystifying evals for AI agents, Grace et al., Anthropic | 2026-01-09, modified 2026-10-18 | Vendor engineering | <https://anthropic.com/engineering/demystifying-evals-for-ai-agents> | 20 to 50 tasks; vocabulary; graders; definition of a harness; flawed tests; repeated success; live monitoring | 7, 8, B, C |
| 49 | AI Evals FAQ, Shreya Shankar and Hamel Husain | 2026-09-18, modified 2026-11-28 | Named practitioners | <https://hamel.dev/blog/posts/evals-faq/> | Against evals first; 100 traces; 100 or more release tests; guardrails against evals | 8, B, C |
| 50 | Evaluation best practices, OpenAI | Live page, no date shown | Vendor docs | <https://developers.openai.com/api/docs/guides/evaluation-best-practices/index.html> | Evaluate early; written objectives and criteria | 8, B, C |
| 51 | Deprecations, OpenAI | Live page; entry dated 2026-06-03 | Vendor docs | <https://developers.openai.com/api/docs/deprecations/index.html> | Evals dashboard and API closed on 2026-11-30; Promptfoo listed | 8 |
| 52 | Adding Error Bars to Evals, Evan Miller | 2024-11-01, preprint | Research | <https://arxiv.org/html/2411.00640v1> | About 1,000 questions to detect three points; paired comparison | 8, B, C |
| 53 | LLMs Get Lost In Multi-Turn Conversation, Laban et al. | 2025-05-09, preprint | Research (abstract) | <https://arxiv.org/abs/2505.06120> | Average 39% drop over several turns | 8, B |
| 54 | Who Validates the Validators?, Shankar et al. | 2024-04-18, preprint | Research (abstract) | <https://arxiv.org/abs/2404.12272> | Grading changes the criteria | 8, B |
| 55 | Claude Code overview, Anthropic | Live page, no date shown | Vendor docs | <https://code.claude.com/docs/en/overview> | What Claude Code is; where it runs; install commands; accounts | Tools, B |
| 56 | Codex documentation export, OpenAI | Live page, no date shown | Vendor docs | <https://learn.chatgpt.com/docs/llms-full.txt> | Starting permissions; `AGENTS.md`; `codex exec` | Tools |
| 57 | Codex pricing, OpenAI | Live page, no date shown | Vendor pricing | <https://learn.chatgpt.com/docs/pricing> | Which plans include Codex; Plus price | Tools, C |
| 58 | openai-agents 0.30.0, OpenAI | 2026-12-24 | Package registry | <https://pypi.org/project/openai-agents/0.30.0/> | Python version; tracing on by default and what it stores | 8, Tools, B |
| 59 | claude-agent-sdk 0.2.205, Anthropic | 2026-12-24 | Package registry | <https://pypi.org/project/claude-agent-sdk/0.2.205/> | Python version | Tools |
| 60 | anthropic 2.25.0, Anthropic | 2026-12-22 | Package registry | <https://pypi.org/project/anthropic/> | Python version | Tools |
| 61 | openai 3.76.1, OpenAI | 2026-12-23 | Package registry | <https://pypi.org/project/openai/> | Python version | Tools |
| 62 | @openai/codex 0.180.0, OpenAI | 2026-12-23 | Package registry | <https://www.npmjs.com/package/@openai/codex> | What Codex is; where it runs; install commands; recommended plans | Tools, B, C |
| 63 | @anthropic-ai/claude-code 2.1.358, Anthropic | 2026-12-24 | Package registry | <https://www.npmjs.com/package/@anthropic-ai/claude-code> | npm install route and Node version | Tools |

## Appendix B. The week's own claims, tested

Each claim in the learning outcomes (LO) and conceptual topics (T) is quoted or closely summarised, then marked. "Partly supported" means that the sources back part of the claim, or back it with a condition.

| # | Claim in the week's wording | Verdict | What the sources say |
|---|---|---|---|
| LO1a | LLM behaviour includes context windows, reasoning effort, non-determinism and token cost | Supported | Windows [source: https://platform.claude.com/docs/en/build-with-claude/context-windows, accessed 2026-12-28], effort [source: https://platform.claude.com/docs/en/build-with-claude/effort, accessed 2026-12-28], variation at temperature 0 [source: https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/, accessed 2026-12-28], token prices [source: https://platform.claude.com/docs/en/about-claude/pricing, accessed 2026-12-28]. Effort is a setting you choose, not an inherent behaviour |
| LO1b | These can be used to choose a model tier and effort level | Supported | Vendor guidance ties the choice to your own evaluations [source: https://platform.claude.com/docs/en/about-claude/models/overview, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/reasoning, accessed 2026-12-28] |
| LO1c | Choose on accuracy, cost and speed | Partly supported | Vendors use all three [source: https://platform.claude.com/docs/en/build-with-claude/effort, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/reasoning, accessed 2026-12-28], but also cost per completed task [source: https://platform.claude.com/docs/en/about-claude/pricing, accessed 2026-12-28], reliability over steps [source: https://arxiv.org/abs/2609.01660, accessed 2026-12-28] and data retention [source: https://platform.claude.com/docs/en/about-claude/models/overview, accessed 2026-12-28] |
| LO2a | Agents extend the core capabilities of LLMs | Supported | Tools let the model act instead of only writing text [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28] [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28] |
| LO2b | An agent is a model in a loop with tools and memory | Partly supported | Loop and tools are agreed [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28] [source: https://simonwillison.net/2025/Sep/18/agents/, accessed 2026-12-28]. Memory is not in OpenAI's three foundations [source: https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/, accessed 2026-12-28] and is shared with workflows in Anthropic's account [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28] |
| LO2c | An agent is distinct from a chat or a fixed workflow | Supported | Workflow [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28]; simple chatbot [source: https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/, accessed 2026-12-28] |
| LO3 | One run is: reason, call a tool, read the result, decide the next step, stop | Supported | [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/function-calling, accessed 2026-12-28] [source: https://arxiv.org/abs/2210.03629, accessed 2026-12-28]. In code, reasoning and deciding are one model call (inference) |
| LO4a | Tools let an agent act | Supported | The model requests; the code acts [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/function-calling, accessed 2026-12-28] |
| LO4b | Specify a tool by what it can read and do | Partly supported | Vendors ask what it does, when to use it and its limits; no field separates reading from doing [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools, accessed 2026-12-28] |
| LO4c | Specify a tool by what it can remember | Partly supported | No such field [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools, accessed 2026-12-28]. A memory tool exists, but the application stores the data [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool, accessed 2026-12-28] |
| LO4d | Specify a tool by its inputs and outputs | Partly supported | Inputs are a required schema [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/function-calling, accessed 2026-12-28]. Describing outputs is good practice, not a field found on those pages |
| LO4e | Specify how a tool fails | Partly supported | Failure is reported when it happens, in the result [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls, accessed 2026-12-28], not declared in the definition [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools, accessed 2026-12-28] |
| LO4f | A structured output that a script can check | Supported | [source: https://platform.claude.com/docs/en/build-with-claude/structured-outputs, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/structured-outputs, accessed 2026-12-28]. It usually describes the agent's final answer, not the tool, and proves shape, not truth |
| LO5a | There is a difference between a task and a goal | Partly supported | Vendors contrast outcomes with steps [source: https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.2-astra, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/prompt-engineering, accessed 2026-12-28]; none defines the two as separate classes of work |
| LO5b | Task-oriented work suits a TCR prompt | Not supported | No published source for TCR was found, and vendors ask small tasks for a done condition as well [source: https://learn.chatgpt.com/guides/best-practices, accessed 2026-12-28] [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28] |
| LO5c | Goal-oriented agentic work needs GCS | Not supported | No source tests or names GCS. Its ingredients are supported [source: https://learn.chatgpt.com/guides/best-practices, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.2-astra, accessed 2026-12-28] |
| LO6a | A good prompt has a clear goal, constraints and a definition of success | Supported | [source: https://learn.chatgpt.com/guides/best-practices, accessed 2026-12-28] [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28] |
| LO6b | It names its sources | Partly supported | OpenAI asks for relevant files and documents, as part of context [source: https://learn.chatgpt.com/guides/best-practices, accessed 2026-12-28] |
| LO6c | It has a stopping condition or hand-back trigger | Supported | [source: https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.2-astra, accessed 2026-12-28] [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, accessed 2026-12-28] [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6, accessed 2026-12-28] |
| LO6d | A GCS prompt holds all of those parts | Partly supported | GCS names three parts, so constraints, sources and stopping rules need a place within them (inference) |
| LO6e | Keep the prompt as a versioned file | Supported | [source: https://developers.openai.com/api/docs/guides/prompting/migrate-from-prompt-object, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/prompt-engineering, accessed 2026-12-28] |
| LO6f | Record why each change was made | Partly supported | Commits, review and audit are supported [source: https://developers.openai.com/api/docs/guides/prompting/migrate-from-prompt-object, accessed 2026-12-28] [source: https://www.anthropic.com/engineering/april-23-postmortem, accessed 2026-12-28]; a written reason per change is not stated |
| LO7a | A goal-oriented prompt is enough for some work | Partly supported | A prompt can be enough [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28]; no source limits that to goal-oriented prompts, and it sits awkwardly with LO5 |
| LO7b | Some work needs an agent in a simple harness | Supported | [source: https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/, accessed 2026-12-28] [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28]. A fixed workflow is a third option [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28] |
| LO7c | The harness has step limits | Supported | [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28] [source: https://openai.github.io/openai-agents-python/running_agents/, accessed 2026-12-28] |
| LO7d | The harness has time limits | Partly supported | OpenAI: per model call and per tool [source: https://openai.github.io/openai-agents-python/running_agents/, accessed 2026-12-28]. No whole-run limit was found in either SDK [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28] [source: https://openai.github.io/openai-agents-python/running_agents/, accessed 2026-12-28] |
| LO7e | The harness has cost limits | Partly supported | Built into the Claude Agent SDK [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28]; none found in OpenAI's [source: https://openai.github.io/openai-agents-python/running_agents/, accessed 2026-12-28] |
| LO7f | The harness checks inputs and outputs | Supported | [source: https://openai.github.io/openai-agents-python/guardrails/, accessed 2026-12-28] [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28] |
| LO8a | Evaluate with written success criteria | Supported | [source: https://anthropic.com/engineering/demystifying-evals-for-ai-agents, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/evaluation-best-practices/index.html, accessed 2026-12-28] |
| LO8b | Use a test set of at least 20 cases | Partly supported | 20 to 50 is a recommended start [source: https://anthropic.com/engineering/demystifying-evals-for-ai-agents, accessed 2026-12-28], not a tested minimum; other sources use 100 or more [source: https://hamel.dev/blog/posts/evals-faq/, accessed 2026-12-28] or about 1,000 [source: https://arxiv.org/html/2411.00640v1, accessed 2026-12-28] for other purposes |
| LO8c | Build the test set before adding features | Partly supported | Recommended by Anthropic and OpenAI [source: https://anthropic.com/engineering/demystifying-evals-for-ai-agents, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/evaluation-best-practices/index.html, accessed 2026-12-28]; opposed by Shankar and Husain [source: https://hamel.dev/blog/posts/evals-faq/, accessed 2026-12-28] |
| LO8d | The test set covers only part of the problem | Supported | [source: https://anthropic.com/engineering/demystifying-evals-for-ai-agents, accessed 2026-12-28] [source: https://www.anthropic.com/engineering/multi-agent-research-system, accessed 2026-12-28] |
| LO8e | Fix failures by adding context | Supported | [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28], for coding agents |
| LO8f | Fix failures by raising effort | Partly supported | Helps with overlooked cases [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28]; can add cost without gain [source: https://platform.claude.com/docs/en/build-with-claude/effort, accessed 2026-12-28] or lower accuracy [source: https://arxiv.org/pdf/2507.14417, accessed 2026-12-28] |
| LO8g | Fix failures by updating the prompt or harness | Supported | [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28]. They are not interchangeable |
| LO8h | Fix failures by starting a new conversation | Supported | [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28], with indirect research support [source: https://arxiv.org/abs/2505.06120, accessed 2026-12-28] |
| T1a | There is a trade-off of capability against cost and speed | Partly supported | Price and speed labels follow tier [source: https://platform.claude.com/docs/en/about-claude/models/overview, accessed 2026-12-28]; more effort does not always add capability [source: https://platform.claude.com/docs/en/build-with-claude/effort, accessed 2026-12-28] [source: https://arxiv.org/pdf/2507.14417, accessed 2026-12-28] |
| T1b | A smaller model is sometimes enough | Supported | [source: https://platform.claude.com/docs/en/about-claude/models/overview, accessed 2026-12-28] [source: https://arxiv.org/pdf/2611.15911, accessed 2026-12-28]. No evidence was found for whole agent runs |
| T2 | An agent is a model in a loop with tools and memory; chat against fixed workflow against agent | Partly supported | See LO2b and LO2c |
| T3a | The loop: reason, call a tool, read the result, decide, stop | Supported | See LO3 |
| T3b | There are three ways a run ends (done, give up, hand back) | Partly supported | Each exists [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28] [source: https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/, accessed 2026-12-28] [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28]. No source counts three, and limits, errors, refusals and cut-offs are missing [source: https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons, accessed 2026-12-28] [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28] |
| T4a | Tool definitions, input schemas and tool results | Supported | [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools, accessed 2026-12-28] [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/function-calling, accessed 2026-12-28] |
| T4b | What happens when a tool fails | Supported | [source: https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/function-calling, accessed 2026-12-28] |
| T4c | Schemas the next step can check | Supported | [source: https://platform.claude.com/docs/en/build-with-claude/structured-outputs, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/structured-outputs, accessed 2026-12-28] |
| T4d | Handling malformed output | Supported | Discard, retry, then log or pass to a person [source: https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting, accessed 2026-12-28] |
| T5a | One-off prompts against long-running delegated work | Partly supported | Useful for deciding on supervision [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28]; the parts of a prompt do not divide this way [source: https://learn.chatgpt.com/guides/best-practices, accessed 2026-12-28] |
| T5b | TCR for tasks and GCS for goals | Not supported | A course convention; see LO5b and LO5c |
| T5c | Label your own work as one or the other | Partly supported | A fair exercise, but goal-style work can contain fixed steps [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, accessed 2026-12-28] |
| T6a | The GCS pattern | Not supported | Not found as a published pattern; the closest is OpenAI's four parts [source: https://learn.chatgpt.com/guides/best-practices, accessed 2026-12-28] |
| T6b | System prompts, instructions and examples | Supported | [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/prompt-engineering, accessed 2026-12-28] |
| T6c | Stopping conditions and hand-back triggers | Supported | As prompt wording [source: https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.2-astra, accessed 2026-12-28] [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, accessed 2026-12-28], not as enforcement [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6, accessed 2026-12-28] |
| T6d | Prompts kept as versioned code | Supported | [source: https://developers.openai.com/api/docs/guides/prompting/migrate-from-prompt-object, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/prompt-engineering, accessed 2026-12-28] |
| T7a | A prompt alone is enough for some work | Supported | [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28] [source: https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/, accessed 2026-12-28] |
| T7b | The harness controls the tools an agent may use | Supported | [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28]. In that SDK, `allowed_tools` alone does not restrict |
| T7c | Limits on steps, time and cost | Partly supported | See LO7c to LO7e |
| T7d | Checks on inputs and outputs | Supported | [source: https://openai.github.io/openai-agents-python/guardrails/, accessed 2026-12-28] [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28] |
| T8a | Success criteria you can check in a few minutes | Not supported | No source gives a duration. Support exists for clear pass or fail criteria [source: https://anthropic.com/engineering/demystifying-evals-for-ai-agents, accessed 2026-12-28] [source: https://hamel.dev/blog/posts/evals-faq/, accessed 2026-12-28] |
| T8b | A first test set before features | Partly supported | See LO8c |
| T8c | Saved runs (traces) | Supported | [source: https://anthropic.com/engineering/demystifying-evals-for-ai-agents, accessed 2026-12-28] [source: https://pypi.org/project/openai-agents/0.30.0/, accessed 2026-12-28] |
| T8d | There are things a test set cannot tell you | Supported | [source: https://anthropic.com/engineering/demystifying-evals-for-ai-agents, accessed 2026-12-28] [source: https://arxiv.org/abs/2404.12272, accessed 2026-12-28] |
| T8e | Match the fix to the failure | Supported | As vendor practice [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28]; no study comparing the fixes was found |
| Tools | The week uses VS Code and Claude Code or Codex | Supported | Both agents have a VS Code extension [source: https://code.claude.com/docs/en/overview, accessed 2026-12-28] [source: https://www.npmjs.com/package/@openai/codex, accessed 2026-12-28]. The starter repository could not be checked |

## Appendix C. Conflicts, unsupported claims and unread sources

### Disagreements between sources

1. **Why long runs fail.** Anthropic and Chroma link decline to input length [source: https://platform.claude.com/docs/en/build-with-claude/context-windows, accessed 2026-12-28] [source: https://www.trychroma.com/research/context-rot, accessed 2026-12-28]; Mittal links it to the number of steps and found that trimming context made it worse [source: https://arxiv.org/abs/2609.01660, accessed 2026-12-28]. They tested different things, so both may hold. Teach focused context and short runs. Mittal's summary also overstates its own results table, so use it with care.
2. **Where to start.** Anthropic suggests its second tier, Claude Opus 5.6 [source: https://platform.claude.com/docs/en/about-claude/models/overview, accessed 2026-12-28]; OpenAI suggests its top tier, GPT-6.3 Astra [source: https://developers.openai.com/api/docs/models, accessed 2026-12-28].
3. **More reasoning.** OpenAI ties higher effort to gains shown in evaluations [source: https://developers.openai.com/api/docs/guides/reasoning, accessed 2026-12-28]; Gema and colleagues show tasks where longer reasoning lowers accuracy [source: https://arxiv.org/pdf/2507.14417, accessed 2026-12-28].
4. **What "agent" means.** OpenAI's headline definition stresses independence [source: https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/, accessed 2026-12-28]; Anthropic's and Willison's stress the mechanism [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28] [source: https://simonwillison.net/2025/Sep/18/agents/, accessed 2026-12-28]. Memory is treated differently in each.
5. **What "workflow" and "turn" mean.** Vendors use both words in different senses [source: https://www.anthropic.com/engineering/building-effective-agents, accessed 2026-12-28] [source: https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/, accessed 2026-12-28] [source: https://code.claude.com/docs/en/agent-sdk/agent-loop, accessed 2026-12-28] [source: https://openai.com/index/unrolling-the-codex-agent-loop/, accessed 2026-12-28].
6. **Steps or outcomes.** Provencher warns that detail can hinder newer models [source: https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra, accessed 2026-12-28]; Anthropic wants numbered steps when order matters [source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices, accessed 2026-12-28]; OpenAI's advice varies by type of model [source: https://developers.openai.com/api/docs/guides/prompt-engineering, accessed 2026-12-28].
7. **Say more or say less.** Yang and colleagues find that unstated requirements are fragile and also that stating many at once lowers accuracy [source: https://arxiv.org/html/2505.13360v2, accessed 2026-12-28].
8. **Project instruction files.** Vendors recommend them, kept short [source: https://code.claude.com/docs/en/best-practices, accessed 2026-12-28] [source: https://learn.chatgpt.com/guides/best-practices, accessed 2026-12-28]; Gloaguen and colleagues found no significant gain in success from model-written files, and higher cost [source: https://arxiv.org/html/2602.11988, accessed 2026-12-28].
9. **Tests before features.** Anthropic and OpenAI are for it [source: https://anthropic.com/engineering/demystifying-evals-for-ai-agents, accessed 2026-12-28] [source: https://developers.openai.com/api/docs/guides/evaluation-best-practices/index.html, accessed 2026-12-28]; Shankar and Husain are against it as a general rule [source: https://hamel.dev/blog/posts/evals-faq/, accessed 2026-12-28].
10. **How many cases.** 20 to 50 to start [source: https://anthropic.com/engineering/demystifying-evals-for-ai-agents, accessed 2026-12-28]; 100 or more for release checks [source: https://hamel.dev/blog/posts/evals-faq/, accessed 2026-12-28]; about 1,000 to detect small differences [source: https://arxiv.org/html/2411.00640v1, accessed 2026-12-28]. These are mostly different purposes.
11. **How firm "strict" is.** Anthropic's main page describes strict tool use as a guarantee [source: https://platform.claude.com/docs/en/build-with-claude/structured-outputs, accessed 2026-12-28]; its troubleshooting page documents rare failures [source: https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting, accessed 2026-12-28]. Teach the second.
12. **Who can use Codex.** The pricing page includes Free and Go plans [source: https://learn.chatgpt.com/docs/pricing, accessed 2026-12-28]; the package's own notes recommend paid plans [source: https://www.npmjs.com/package/@openai/codex, accessed 2026-12-28]. Follow the pricing page.
13. **OpenAI model names.** The models page lists GPT-6.3 Astra (top tier) as current [source: https://developers.openai.com/api/docs/models, accessed 2026-12-28], while the "latest model" guide still covers GPT-6.2 [source: https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.2-astra, accessed 2026-12-28]. This brief follows the models page.

### Where the week's framing conflicts with the evidence

These are the claims marked Not supported in Appendix B, with suggested wording.

1. **LO5b, "task-oriented work suits a TCR prompt"; T5b, "TCR for tasks and GCS for goals".** Suggested: "this course uses TCR for short, watched work and GCS for delegated work".
2. **LO5c, "goal-oriented agentic work needs GCS".** Suggested: "delegated work benefits from a stated goal, context and a success check".
3. **T6a, "the GCS pattern".** Present it as the course's own pattern, close to OpenAI's goal, context, constraints and done-when [source: https://learn.chatgpt.com/guides/best-practices, accessed 2026-12-28].
4. **T8a, "success criteria you can check in a few minutes".** Present it as a course rule of thumb.

Four Partly supported claims also need care in the videos. Memory is not part of every definition of an agent (LO2b). Runs end in more than three ways (T3b). Twenty cases is a start, not a minimum (LO8b). A tool does not remember; the harness stores memory (LO4c).

### Gaps, and points to check before publishing

- **Seed template not supplied.** No field names beyond the request's own expansions were used. The request also calls it the "G/T C S" template, while TCR ends in R for Result; the course team should confirm which is intended for tasks.
- **Google not covered.** Two providers are compared, which meets the brief's minimum.
- **Defaults not found.** The default effort for GPT-6.2 Sol (second tier) and GPT-6.1 Terra (third tier), a vendor statement on temperature or seed, and measured speed by tier.
- **Prices and quotes.** Prices, model names and the quoted line in each topic were checked twice against the vendor or author page. OpenAI pages and several others were read through an extraction tool, some from copies stored days earlier, so check on-screen quotes against the live page.
- **Codex facts.** Codex plan prices, permissions and command options were read once, through the same tool.
- **Research on older models.** The studies cited mostly tested models that are now superseded, and none covers the full current line-up.
- **The Format Tax.** The paper gives a second average, 1.6 points, for enforced formatting, but the baseline for it is unclear, so it was left out of the body [source: https://arxiv.org/pdf/2604.03616, accessed 2026-12-28].
- **Business deployments.** No independently measured deployment was found for finance, operations or support, so those examples are constructed.
- **Code.** No excerpt was run against a live model. Those in Sections 2, 3 and 4 ran against stand-in clients, and the one in Section 8 ran with the SDK's scripted model. Those in Sections 1, 6 and 7 were checked for syntax and option names only.
- **Partial reads.** Only the abstract was read for ReAct, the function-calling leaderboard, the multi-turn study and the criteria-drift study. Long pages from METR, Gema, Gloaguen and the Codex documentation were read in part.

### Sources left unread

Found in searches, or linked from pages that were read, and not opened because the source limit was reached.

- <https://ai.google.dev/gemini-api/docs/pricing>: Google line-up and prices; open this first
- <https://arxiv.org/abs/2408.04667>: Atil et al., accuracy variation under "deterministic" settings
- <https://arxiv.org/html/2602.07962>: LOCA-bench, language agents under growing context; would test Mittal's finding
- <https://arxiv.org/pdf/2305.05176>: FrugalGPT original, the earlier cascade study
- <https://arxiv.org/html/2603.04445>: Survey of model routing and cascading
- <https://arxiv.org/pdf/2606.02835>: Harmful overthinking in reasoning models, 2026; newer than Gema and colleagues
- <https://arxiv.org/pdf/2506.04210>: Whether more thinking always helps
- <https://arxiv.org/pdf/2509.06861>: Test-time scaling on knowledge-heavy tasks
- <https://www.splunk.com/en_us/blog/artificial-intelligence/reduce-agent-cost-by-model-routing.html>: Agent routing, vendor post
- <https://arxiv.org/abs/2408.02442>: Tam et al. 2024, "Let Me Speak Freely?"; the original claim that format limits hurt
- <https://arxiv.org/abs/2601.07525>: "Thinking Before Constraining" (2026); proposes free reasoning before constrained output
- <https://openai.com/index/introducing-structured-outputs-in-the-api/>: OpenAI launch post; may hold its own schema-adherence figures
- <https://openreview.net/forum?id=2GmDdhBdDk>: Function-calling leaderboard on OpenReview; likely route to the scores
- <https://gorilla.cs.berkeley.edu/leaderboard.html>: Live function-calling scores; needs a visible update date
- <https://platform.claude.com/docs/en/build-with-claude/structured-outputs/schema-rules>: Anthropic's full schema subset and numeric limits
- <https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use>: Strict tool detail
- <https://platform.claude.com/docs/en/agents-and-tools/tool-use/make-tool-calls-async>: `status` field for slow tools
- <https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner>: SDK loop and its error behaviour
- <https://developers.openai.com/cookbook/examples/structured_outputs_intro>: OpenAI worked examples
- <https://arxiv.org/abs/2406.12045>: Tau-bench; origin of pass^k figures
- <https://arxiv.org/abs/2505.23836>: "Large Language Models Often Know When They Are Being Evaluated"
- <https://arxiv.org/pdf/2605.05835>: "Evaluation Awareness in Language Models Has Limited Effect on Behaviour"; counter-evidence
- <https://arxiv.org/pdf/2605.12922>: "When Attention Closes"; 2026 work on multi-turn failure, possible follow-up to Laban and colleagues
- <https://iclr.cc/virtual/2026/oral/10009147>: Conference listing for Laban and colleagues
- <https://claude.com/pricing>: Claude plan names and prices
- <https://code.claude.com/docs/en/cli-reference>: Exact flag definitions
- <https://code.claude.com/docs/en/permission-modes>: Auto mode details and availability
- <https://code.claude.com/docs/en/vs-code>: Extension requirements
- <https://developers.openai.com/codex/ide>: Codex extension setup
- <https://developers.openai.com/api/docs/guides/agent-evals/index.html>: May settle the status of trace grading
- <https://www.techrepublic.com/article/news-openai-evals-shutdown-promptfoo-migration/>: Journalism on the Evals shutdown
- <https://www.anthropic.com/research/statistical-approach-to-model-evals>: Plain-language version of Miller
- <https://metr.org/time-horizons/>: METR's live page on task length; most current long-task evidence, for Sections 5 and 7
- <https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf>: PDF of OpenAI's practical guide; use to check the original date and full wording
- <https://anthropic.com/engineering/effective-harnesses-for-long-running-agents>: Earlier Anthropic harness post; may define the term
- <https://claude.com/resources/articles/harnessing-claudes-intelligence>: Anthropic on harness design patterns
- <https://simonwillison.net/guides/agentic-engineering-patterns/how-coding-agents-work/>: Named practitioner on coding agents; may define harness
- <https://simonwillison.net/2025/Sep/30/designing-agentic-loops/>: Practitioner guidance on loop design
- <https://openai.com/signals/enterprise-data/>: OpenAI enterprise usage data
- <https://venturebeat.com/orchestration/openais-ai-data-agent-built-by-two-engineers-now-serves-4-000-employees-and>: Journalism on OpenAI's data agent; would fill the data-deployment gap
- <https://aclanthology.org/2026.acl-long.337.pdf>: Came up for agent benchmarks; subject not checked
- <https://llamaindex.ai/blog/introducing-backofficebench>: Back-office benchmark, vendor-authored
- <https://code.claude.com/docs/en/agent-sdk/permissions.md>: Order in which permission rules are applied (linked from the agent-loop page)
- <https://arxiv.org/html/2602.10525v1>: "LHAW: Controllable Underspecification for Long-Horizon Tasks"; by its title, the closest match to unclear goals in long agent work
- <https://arxiv.org/html/2502.13069v3>: Ambig-SWE; likely evidence on agents asking for clarification
- <https://code.claude.com/docs/en/goal>: Reference page for `/goal`, linked from the Claude Code best-practices page
- <https://developers.openai.com/blog/run-long-horizon-tasks-with-codex>: OpenAI on long Codex runs
- <https://claude.com/resources/articles/getting-started-with-loops>: Anthropic on loop engineering
- <https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2>: Prompting guide for Claude Fable 5.2 (top tier); a matching guide exists for Claude Sonnet 5.6 (middle tier)
- <https://metr.org/notes/2026-03-20-impact-of-modelling-assumptions-on-time-horizon-results/>: Why the intervals are so wide
- <https://www.technologyreview.com/2026/11/20/1149399/the-most-misunderstood-graph-in-AI-just-got-a-major-update/>: Journalism on misreading METR's chart
- <https://developers.openai.com/api/docs/guides/prompting>: OpenAI's prompting overview

Known by name only, with no address retrieved: "Lost in the Middle" (Liu and colleagues), the original RouteLLM paper, TheAgentCompany benchmark, Anthropic's guides on choosing a model and on balancing cost with intelligence, and Anthropic's post on context engineering.