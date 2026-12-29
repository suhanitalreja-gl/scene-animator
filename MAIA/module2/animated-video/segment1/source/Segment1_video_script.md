# Video script: Segment 1

The four characteristics of LLMs that set inference cost and reliability, then how to use them to choose a model tier and an effort level.

Voice notes for TTS:
- Conversational pace, an expert teaching working professionals. Clear sentences, no rush.
- LLM is said as letters, "L L M". GCS is said as letters, "G C S".
- "Claude Haiku 5.5" is read "Claude Haiku five point five". "Claude Fable 5.2" is read "Claude Fable five point two". Haiku and Fable are plain English words.
- "GPT-6 Luna" is read "G P T six Luna". "GPT-6.3 Astra" is read "G P T six point three Astra".
- Money and years in spoken form, "a dollar thirty", "twenty twenty-six". Claim 231 is read "claim two thirty-one".

Pronunciation map (applied to the spoken text only):
- LLM -> L L M
- GCS -> G C S
- Claude Haiku 5.5 -> Claude Haiku five point five
- Claude Fable 5.2 -> Claude Fable five point two
- GPT-6 Luna -> G P T six Luna
- GPT-6.3 Astra -> G P T six point three Astra

---

## Segment 1: How Models Behave
*Source: `Segment1_video.html`*

### Intro (the speaker, on camera)

Hi everyone. Every AI project reaches a model choice, and the vendor's line-up won't make that choice for you. Go for too large a model, and inference cost cuts into the margin every month. Go too small, and wrong outputs reach the people relying on them. Four aspects explain most of that decision: the context window, the reasoning effort, non-determinism and the token cost. We'll define each of these, then use all four to choose a model for a representative example, a finance team's expense claims.

### Scene 1: How Models Behave

*One prompt, two confident answers*

Let’s start with a vendor demo where an AI product answers a question well, and then someone in the room asks the same question again. The second answer is different, and it sounds just as certain as the first. For the large language models behind chat assistants, that’s ordinary behavior, however unwelcome. It’s one of four characteristics that shape every product built on these models. The context window caps how much a model can take in per request. Reasoning effort trades speed for depth. Output varies from run to run. And usage is priced by the token, the unit of text a model processes. Between them, they set the reliability and the unit economics of whatever we build on top. So what does each one do to cost, how far can we rely on an output, and which model belongs on which workload?

### Scene 2: What this video covers

*Define the terms, trace the cost, then choose a tier*

Those four characteristics have precise definitions, and the cost argument depends on them, so we’ll start there. We’ll define a large language model, a token, a context window, reasoning effort and non-determinism. Then we’ll test whether temperature zero, the setting that should remove randomness, makes output repeatable. From there we’ll trace inference cost, the price of running a model, and why it compounds over a conversation. With the cost structure clear, we’ll compare model tiers on capability, price and latency, which is response time. And last, we’ll decide when a smaller model is enough for production.

### Scene 3: What you will be able to do

*Six capabilities, starting with model selection*

Model selection is the first of six things you’ll be able to do by the end of this module. You’ll also distinguish an agent, a model in a loop with tools and memory that chooses its own next step, from a chat or a fixed workflow. You’ll trace one run of the agent loop. You’ll specify tools, with structured output that a script can validate. You’ll write and version a GCS prompt, short for Goal, Context, Success. And you’ll set limits on an agent and evaluate it against a test set. All six rest on how the underlying model behaves.

### Scene 4: Tokens and the context window

*Window size is capacity, and accuracy is separate*

That underlying model is a large language model, or LLM, a deep neural network trained to generate text by predicting what comes next. Inference means running it to get an output. It processes text as tokens, units of about three quarters of an English word, and vendors price by the token too. The context window is the maximum one request can hold: instructions, conversation history, documents and the output being generated. Current models from Anthropic and OpenAI list about a million tokens. Does a bigger window mean better answers? Capacity and accuracy are separate, because irrelevant text dilutes the model’s attention, a decline known as context rot or context degradation. Researchers at Chroma tested eighteen models in July twenty twenty-five, and accuracy was clearly better on focused inputs of about three hundred tokens than on full inputs of about a hundred and thirteen thousand. That’s the case for context engineering, which means deciding what goes into the window. So when a product advertises its window size, ask how accuracy holds up as the window fills.

### Scene 5: Reasoning effort

*More reasoning tokens, more cost, more latency*

Context is the first lever we control, and reasoning effort is the second. Before it answers, a model can generate reasoning tokens, intermediate steps where it plans, tests an approach and corrects itself, mostly hidden from the user. Reasoning effort is the parameter that sets how much of that it does. Higher effort adds capability on multi-step problems, such as debugging or analysing a financial statement. But it also comes with two costs. The first is financial cost, because vendors bill reasoning tokens as output tokens too, so a one-line answer can carry far more hidden output tokens than visible ones. The second is latency, because the user has to wait while the model generates reasoning tokens: the model has to complete its reasoning before the first actual output token is visible to the user. So is higher effort always better? A twenty twenty-five study says no, because its authors built tasks where longer reasoning lowered accuracy. Classification and extraction usually need very little reasoning. What’s recommended is raising effort only when the model skips steps. When it lacks a fact, fix the context first, because more reasoning can’t supply facts, and may produce a hallucination, a confident invention. At production volume, effort is a margin decision, so we set it per workload.

### Scene 6: Why outputs vary

*One sampled token can redirect the whole output*

Neither of those levers guarantees a repeatable answer though, because LLMs are non-deterministic, meaning the same input can produce different outputs. The cause is sampling. For each token, the model computes a probability distribution over the candidates, then draws one of them. A high-probability token usually wins, and occasionally a less likely one does. Why does a single token matter? Because generation is sequential and each token becomes input to the next, so an early divergence carries through to the rest of the output. Take an answer that begins with “this expense is”. The likeliest next token might be “allowed”, and a less likely “excluded” reverses the decision. Both versions read fluently, so a confident tone carries no information about reliability. That makes one good demo weak evidence, and the question to ask is how often the product gets the same case right across repeated runs. We can narrow the variation with temperature, the main parameter that controls the spread of that distribution. Lower values favor the likeliest token, and the lowest value the temperature parameter can take, is zero.

### Scene 7: Temperature zero still varies

*One prompt, sent a thousand times*

At temperature zero, the model should select the highest-probability token every time, so identical requests should ideally return identical outputs. However, Horace He and colleagues at Thinking Machines Lab tested that in September twenty twenty-five. They sent one open model the same prompt a thousand times at that setting, and they still got eighty different outputs. So sampling is only one source of non-determinism. The other source is the serving infrastructure. Providers use batching, which processes many users’ requests together to raise throughput, the volume a system can handle. Batch size shifts with load, which introduces small numerical differences, and a small difference can select a different token. When the team rebuilt the serving code to remove that effect, all thousand outputs matched. But on a hosted API, that fix belongs to the provider. So repeatability depends on the whole serving stack, and temperature alone can’t promise it. When a vendor claims deterministic output, ask how they serve the model. And in production, we need to validate an output before a downstream system relies on it.

### Scene 8: Where inference cost compounds

*Every call resends the full conversation history*

Each of those LLM outputs has an inference cost, and it splits into input tokens and output tokens. Input covers everything in the context window. Output covers everything the model generates, reasoning tokens included, and over the last year, Anthropic and OpenAI models have generally priced output tokens at five times the input rate. The less obvious driver of cost is the conversation history. The model is stateless, meaning it keeps nothing between different calls, so the application has to resend the full history each time. By the tenth turn we’re paying for the previous nine turns again, and input cost compounds. Prompt Caching is the feature provided to soften this problem: vendors provide discounts on text they’ve recently processed, but cached tokens still occupy the context window. Picture a finance team that runs two thousand expense claims a month through a model, classifying each one against policy. In a single long conversation, every new claim resends all the earlier ones. With a separate call per claim, input is the policy plus that claim, and the cost per claim stays flat. So application design shapes unit economics. When a product’s cost per user climbs with session length, look at the resent history first.

### Scene 9: Small tier and frontier tier

*The same workload at two very different rates*

Token volume is of course, only one half of inference cost. The other half is the rate, which depends on the model tier. A tier is a vendor’s grade of model, priced by capability. Frontier models, the top tier, handle the hardest reasoning and long-running work. Smaller models suit high-throughput workloads, and they usually respond with lower response quality but also with lower latency, so that’s the model tier tradeoff. The price gap between these model tiers is quite wide at scale. Take our example of two thousand claims, and assume four thousand input tokens and five hundred output tokens for each. At December twenty twenty-six list prices, a small model such as Claude Haiku 5.5 or GPT-6 Luna processes the month for a dollar thirty. A frontier model such as Claude Fable 5.2 or GPT-6.3 Astra costs a hundred and four dollars, eighty times as much. These token prices are subject to change, so remember the ratio more than the figures. But a low rate can still produce an expensive result, because somebody has to rerun or correct a wrong output. So the metric to compare is cost per successful task, the total spend divided by the results that pass.

### Scene 10: When a smaller model is enough

*Set a baseline, then step down while the check passes*

Cost per successful task tells us when a smaller model is enough, which is when its outputs pass the same quality check as the larger model’s. First, set a baseline on a strong model, because it shows what good output looks like. Next, write that standard down as a check you can run. Then step down, one tier or one effort level at a time, and stop at the last configuration that passes. Model routing goes further and sends each request to the model that suits it. In one form, the cascade, the small model goes first and only outputs that fail validation escalate to a larger one. Does quality hold? On a twenty twenty-six benchmark of school maths questions, a cascade matched the larger model’s accuracy at less than half the cost. That’s one benchmark, so it’s a hint. Now picture the small model approving claim two thirty-one, a sixty-dollar taxi ride with no receipt. Policy requires a receipt above twenty-five dollars, so validation fails and the claim escalates. The saving is only as good as the check, so ask any team running small models how they detect a wrong output.

### Scene 11: Four characteristics, one decision

*What each one means for cost and reliability*

So where does that leave a model decision? The context window is finite, so we engineer what goes into it. Reasoning effort adds capability, and we pay for it in output tokens and latency. Outputs vary, even at temperature zero, so we validate them. The model is stateless, so resent history compounds input cost, and separate jobs get separate conversations. And on model tier, we start strong, then step down while the check still passes. This week, take one workload with a check you can run in a minute, and test it one tier below the model you use now. All of this assumes a vanilla Large Language Model that only generates text. Once it can call tools and choose its own next step, the cost and the risk both change, which is where the next video starts.

### Outro: Key principles

- Engineer the context: Models are more accurate on focused input than on a full window.
- Match effort to the workload: Reasoning tokens add capability, along with cost and latency.
- Validate the output: Outputs vary between runs, even at temperature zero.
- Start strong, step down: Move to a smaller tier while the quality check still passes.

Known: Expense claims. Unknown: Any checkable workload.

A model performs best on a focused context window, with reasoning effort matched to the workload. Its outputs vary between runs, even at temperature zero, so we validate them before anything downstream relies on them. For model selection, we set a baseline on a strong tier, then step down while the quality check still passes. We applied that to a finance team's expense claims, and it holds for any workload with a check we can run. Now we can defend a model choice on cost, latency and reliability.

---
