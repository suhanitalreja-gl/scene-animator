# Video script: Segment 1

The four characteristics of LLMs that set inference cost and reliability, then how to use them to choose a model tier and an effort level.

Voice notes for TTS:
- Measured pace, a practitioner briefing peers. Direct and formal.
- LLM is said as letters, "L L M". GCS is said as letters, "G C S".
- "Claude Haiku 5.5" is read "Claude Haiku five point five". "Claude Fable 5.2" is read "Claude Fable five point two". Haiku and Fable are plain English words.
- "GPT-6 Luna" is read "G P T six Luna". "GPT-6.3 Astra" is read "G P T six point three Astra".
- Money and years in spoken form, "a dollar thirty", "twenty twenty-six". Listing 417 is read "listing four seventeen".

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

Hi everyone. Every AI project reaches a model choice, and a vendor's lineup does not settle it. Too large a model lets inference cost erode the margin every month. Too small a model sends wrong outputs to the people who rely on them. Four characteristics explain most of that decision: the context window, reasoning effort, non-determinism and token cost. We define each one, then use all four to choose a model for an online marketplace's product listings.

### Scene 1: How Models Behave

*One prompt, two confident answers*

In a vendor demo, an AI product answers a question well, and the same question asked a second time returns a different answer that sounds equally certain. For the large language models behind chat assistants, that behavior is ordinary. It is one of four characteristics that shape every product built on these models. The context window caps how much a model can take in per request. Reasoning effort trades speed for depth. Output varies from run to run. Vendors price usage by the token, the unit of text a model processes. Together, these four set the reliability and the unit economics of any system we build on a model. What does each one do to cost and reliability, and which model belongs on which workload?

### Scene 2: What this video covers

*Define the terms, trace the cost, then choose a tier*

Those four characteristics have precise definitions, and the cost argument depends on them, so the definitions come first. We define a large language model, a token, a context window, reasoning effort and non-determinism. We then test whether temperature zero, the setting that should remove randomness, makes output repeatable. From there, we trace inference cost and the reason it compounds over a conversation. With the cost structure established, we compare model tiers on capability, price and latency. Finally, we decide when a smaller model is sufficient for production.

### Scene 3: What you will be able to do

*Six capabilities, starting with model selection*

Model selection is the first of six capabilities you will have by the end of this module. You will also distinguish an agent, a model in a loop with tools and memory that chooses its own next step, from a chat or a fixed workflow. You will trace one run of the agent loop, and specify tools with structured output that a script can validate. You will write and version a GCS prompt, which stands for Goal, Context, Success. You will also set limits on an agent and evaluate it against a test set. All six capabilities rest on how the underlying model behaves.

### Scene 4: Tokens and the context window

*Window size is capacity, and accuracy is separate*

The underlying model is a large language model, or LLM, a deep neural network trained to generate text by predicting what comes next. Inference means running it to produce an output. The model processes text as tokens, units of about three quarters of an English word, and vendors price by the token as well. The context window is the maximum number of tokens one request can hold: instructions, conversation history, documents and the output being generated. Current models from Anthropic and OpenAI list about a million tokens. Window size measures capacity, and accuracy is a separate property. Irrelevant text dilutes the model’s attention, so accuracy declines as the window fills, an effect known as context rot or context degradation. Researchers at Chroma measured it across eighteen models in July twenty twenty-five. Accuracy was clearly better on focused inputs of about three hundred tokens than on full inputs of about a hundred and thirteen thousand. We therefore practice context engineering, which means deciding what goes into the window. When a product advertises its window size, ask how its accuracy holds up as the window fills.

### Scene 5: Reasoning effort

*More reasoning tokens, more cost, more latency*

Context is the first lever we control, and reasoning effort is the second. Before it answers, a model can generate reasoning tokens, intermediate steps in which it plans, tests an approach and corrects itself, mostly hidden from the user. Reasoning effort is the parameter that sets how much of that work the model does. Higher effort adds capability on multi-step problems, such as debugging or analyzing a financial statement, and it carries two costs. The first is financial. Vendors bill reasoning tokens as output tokens, so a one-line answer can carry far more hidden output tokens than visible ones. The second is latency, because the model has to complete its reasoning before the user sees the first token of the answer. Higher effort can also reduce accuracy: a twenty twenty-five study built tasks on which longer reasoning made the answers worse. Classification and extraction usually need very little reasoning, so we raise effort only when the model skips steps. When the model lacks a fact, we fix the context first. More reasoning cannot supply a missing fact, and it may produce a hallucination, a fabricated answer stated with confidence. At production volume, effort is a margin decision, so we set it for each workload.

### Scene 6: Why outputs vary

*One sampled token can redirect the whole output*

Neither of those levers guarantees a repeatable answer, because LLMs are non-deterministic, meaning the same input can produce different outputs. The cause is sampling. For each token, the model computes a probability distribution over the candidates, then draws one of them. A high-probability token usually wins, and occasionally a less likely one does. A single token matters because generation is sequential. Each token becomes input to the next, so an early divergence carries through to the rest of the output. Consider a model that screens product listings, whose answer begins with “this listing is”. The likeliest next token might be “allowed”, and a less likely “prohibited” reverses the decision. Both versions read fluently, so a confident tone carries no information about reliability. One good demo is therefore weak evidence, and the useful measure is how often the product gets the same case right across repeated runs. We can narrow the variation with temperature, the main parameter that controls the spread of that distribution. Lower values favor the likeliest token, and the lowest value the parameter can take is zero.

### Scene 7: Temperature zero still varies

*One prompt, sent a thousand times*

At temperature zero, the model should select the highest-probability token every time, so identical requests should ideally return identical outputs. Horace He and colleagues at Thinking Machines Lab tested that assumption in September twenty twenty-five. They sent one open model the same prompt a thousand times at that setting, and they still received eighty different outputs. Sampling is therefore only one source of non-determinism, and the serving infrastructure is the other. Providers use batching, which processes many users’ requests together to raise throughput. Batch size shifts with load and introduces small numerical differences, and a small difference can select a different token. When the team rebuilt the serving code to remove that effect, all thousand outputs matched. On a hosted API, however, only the provider can make that change. Repeatability depends on the whole serving stack, and temperature alone cannot guarantee it. When a vendor claims deterministic output, ask how they serve the model. In production, we validate each output before a downstream system relies on it.

### Scene 8: Where inference cost compounds

*Every call resends the full conversation history*

Each LLM output has an inference cost, which divides into input tokens and output tokens. Input covers the instructions, documents and history we send, and output covers everything the model generates, reasoning tokens included. Over the last year, Anthropic and OpenAI models have generally priced output tokens at five times the input rate. The less obvious driver of cost is the conversation history. The model is stateless: it keeps nothing between calls, so the application has to resend the full history each time. By the tenth turn we pay for the previous nine turns again, and input cost compounds. Prompt caching reduces this cost, because vendors discount text they have recently processed, although cached tokens still occupy the context window. Consider an online marketplace that runs two thousand product listings a month through a model, classifying each one against its listing policy. In a single long conversation, every new listing resends all the earlier ones. With a separate call per listing, the input is the policy plus that listing, and the cost per listing stays flat. Application design therefore shapes unit economics. When a product’s cost per user climbs with session length, examine the resent history first.

### Scene 9: Small tier and frontier tier

*The same workload at two very different rates*

Token volume is only one half of inference cost, and the other half is the rate, which depends on the model tier. A tier is a vendor’s grade of model, priced by capability. Frontier models, the top tier, handle the hardest reasoning and long-running work. Smaller models suit high-throughput workloads: they usually respond with lower latency and lower response quality, and that is the tradeoff between tiers. The price gap between tiers is wide at scale. Take the same two thousand listings, and assume four thousand input tokens and five hundred output tokens for each. At December twenty twenty-six list prices, a small model such as Claude Haiku 5.5 or GPT-6 Luna processes the month for a dollar thirty. A frontier model such as Claude Fable 5.2 or GPT-6.3 Astra costs a hundred and four dollars, eighty times as much. Token prices change, so the ratio is more durable than the figures. A low rate can still produce an expensive result, because someone has to rerun or correct a wrong output. The metric to compare is cost per successful task, the total spend divided by the number of results that pass.

### Scene 10: When a smaller model is enough

*Set a baseline, then step down while the check passes*

Cost per successful task tells us when a smaller model is sufficient, which is when its outputs pass the same quality check as the larger model’s. We establish that in three steps. First, we set a baseline on a strong model, because it shows what good output looks like. Next, we write that standard down as a check we can run. Then we step down, one tier or one effort level at a time, and stop at the last configuration that passes. Model routing goes further and sends each request to the model that suits it. In one form, the cascade, the small model goes first and only outputs that fail validation escalate to a larger one. On a twenty twenty-six benchmark of school math questions, a cascade matched the larger model’s accuracy at less than half the cost. That is a single benchmark, so treat it as an indication. Suppose the small model approves listing four seventeen, a phone charger with no safety certificate. Policy requires a certificate for any electrical product, so validation fails and the listing escalates. The saving is only as reliable as the check, so ask any team running small models how they detect a wrong output.

### Scene 11: Four characteristics, one decision

*What each one means for cost and reliability*

A model decision therefore rests on four characteristics, and each one has a practical consequence. The context window is finite, so we engineer what goes into it. Reasoning effort adds capability, and we pay for it in output tokens and latency. Outputs vary, even at temperature zero, so we validate them. The model is stateless, so resent history compounds input cost, and separate jobs get separate conversations. On model tier, we start strong, then step down while the check still passes. This week, take one workload with a check you can run in a minute, and test it one tier below the model you use now. All of this assumes a large language model on its own, which only generates text. Once it can call tools and choose its own next step, the cost and the risk both change, which is where the next video starts.

### Outro: Key principles

- Engineer the context: Models are more accurate on focused input than on a full window.
- Match effort to the workload: Reasoning tokens add capability, along with cost and latency.
- Validate the output: Outputs vary between runs, even at temperature zero.
- Start strong, step down: Move to a smaller tier while the quality check still passes.

Known: Product listings. Unknown: Any checkable workload.

A model performs best on a focused context window, with reasoning effort matched to the workload. Its outputs vary between runs, even at temperature zero, so we validate them before anything downstream relies on them. For model selection, we set a baseline on a strong tier, then step down while the quality check still passes. We applied that to a marketplace's product listings, and it holds for any workload with a check we can run. Now we can defend a model choice on cost, latency and reliability.

---
